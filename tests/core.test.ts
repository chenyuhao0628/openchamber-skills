import test from 'node:test';
import assert from 'node:assert/strict';
import fs, { mkdtemp, mkdir, readFile, rm, stat, symlink, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {
  SkillsError,
  batchSetEnabled,
  bulkSetEnabled,
  parseFrontmatter,
  resolveBoth,
  scanSkills,
  setSkillEnabled,
} from '../src/core/skills.ts';

const skillText = (name: string, description: string, extra = ''): string =>
  `---\nname: ${name}\ndescription: ${description}\n${extra}---\n\nBody for ${name}.\n`;

const home = async (): Promise<string> => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'skills-core-'));
  await mkdir(path.join(directory, '.config/opencode/skills'), { recursive: true });
  return directory;
};

const rootPath = (directory: string): string => path.join(directory, '.config/opencode/skills');

const put = async (directory: string, id: string, text: string): Promise<string> => {
  const directoryPath = path.join(rootPath(directory), id);
  await mkdir(directoryPath, { recursive: true });
  const file = path.join(directoryPath, 'SKILL.md');
  await writeFile(file, text);
  return file;
};

const exists = async (file: string): Promise<boolean> => {
  try {
    await stat(file);
    return true;
  } catch {
    return false;
  }
};

test('frontmatter reads names, descriptions, autoinvoke and malformed blocks', () => {
  const plain = parseFrontmatter(skillText('Alpha', 'Alpha skill'), 'alpha');
  assert.equal(plain.name, 'Alpha');
  assert.equal(plain.description, 'Alpha skill');
  assert.equal(plain.valid, true);
  assert.equal(plain.autoInvokeOff, false);

  const folded = parseFrontmatter(
    '---\nname: "Folded"\ndescription: >\n  line one\n  line two\nmetadata:\n  opencode/autoinvoke: false\n---\nbody',
    'folded',
  );
  assert.equal(folded.name, 'Folded');
  assert.equal(folded.description, 'line one line two');
  assert.equal(folded.autoInvokeOff, true);

  const manual = parseFrontmatter(skillText('Manual', 'Manual skill', 'disable-model-invocation: true\n'), 'manual');
  assert.equal(manual.autoInvokeOff, true);

  const metadataWins = parseFrontmatter(
    '---\nname: Meta\ndescription: Meta skill\ndisable-model-invocation: true\nmetadata:\n  opencode/autoinvoke: true\n---\n',
    'meta',
  );
  assert.equal(metadataWins.autoInvokeOff, false);

  const broken = parseFrontmatter('---\nname: Broken\ndescription: nope\n', 'broken');
  assert.equal(broken.valid, false);
  assert.equal(broken.name, 'broken');

  const empty = parseFrontmatter('   \n', 'empty');
  assert.equal(empty.empty, true);
  assert.equal(empty.name, 'empty');

  const noFrontmatter = parseFrontmatter('Just a body\n', 'plain');
  assert.equal(noFrontmatter.hasFrontmatter, false);
  assert.equal(noFrontmatter.valid, true);
  assert.equal(noFrontmatter.description, '');
});

test('scan reads only the OpenCode directory and reports entry conflicts', async (t) => {
  const directory = await home();
  t.after(() => rm(directory, { recursive: true, force: true }));

  await put(directory, 'alpha', skillText('Alpha', 'Alpha skill'));
  await put(directory, 'manual', skillText('Manual', 'Manual skill', 'disable-model-invocation: true\n'));
  await put(directory, 'nodesc', '---\nname: No description\n---\nbody\n');
  await put(directory, 'nested/team', skillText('Team', 'Nested skill'));
  await writeFile(path.join(rootPath(directory), 'beta.md'), skillText('Beta', 'Flat skill'));

  await put(directory, 'dupe', skillText('Dupe nested', 'Nested duplicate'));
  await writeFile(path.join(rootPath(directory), 'dupe.md'), skillText('Dupe flat', 'Flat duplicate'));
  const both = await put(directory, 'both', skillText('Both', 'Conflict skill'));
  await writeFile(path.join(path.dirname(both), 'SKILL.md.disabled'), skillText('Both old', 'Old copy'));
  await mkdir(path.join(rootPath(directory), 'manual-off'), { recursive: true });
  await writeFile(
    path.join(rootPath(directory), 'manual-off/SKILL.md.disabled'),
    skillText('Manual off', 'Disabled manual skill', 'disable-model-invocation: true\n'),
  );
  await mkdir(path.join(rootPath(directory), 'nodesc-off'), { recursive: true });
  await writeFile(path.join(rootPath(directory), 'nodesc-off/SKILL.md.disabled'), '---\nname: No desc off\n---\nbody\n');

  await mkdir(path.join(directory, '.claude/skills/other'), { recursive: true });
  await writeFile(path.join(directory, '.claude/skills/other/SKILL.md'), skillText('Other', 'Other agent skill'));

  const scan = await scanSkills(directory);
  const byId = new Map(scan.skills.map((skill) => [skill.id, skill]));
  assert.equal(byId.get('alpha')?.advertised, true);
  assert.equal(byId.get('alpha')?.contentHash.length, 64);
  assert.equal(byId.get('beta')?.advertised, true);
  assert.equal(byId.get('team')?.advertised, true);
  assert.equal(byId.get('manual')?.advertised, false);
  assert.ok(byId.get('manual')?.conflicts.some((conflict) => conflict.kind === 'manual'));
  assert.equal(byId.get('nodesc')?.advertised, false);
  assert.ok(byId.get('nodesc')?.conflicts.some((conflict) => conflict.kind === 'no-description'));
  assert.equal(byId.get('dupe')?.activePaths.length, 2);
  assert.ok(byId.get('dupe')?.conflicts.some((conflict) => conflict.kind === 'duplicate'));
  assert.equal(byId.get('both')?.state, 'conflict');
  assert.ok(byId.get('both')?.conflicts.some((conflict) => conflict.kind === 'both'));
  assert.equal(byId.get('manual-off')?.state, 'disabled');
  assert.equal(byId.get('manual-off')?.conflicts.some((conflict) => conflict.kind === 'manual'), false);
  assert.equal(byId.get('nodesc-off')?.state, 'disabled');
  assert.equal(byId.get('nodesc-off')?.conflicts.some((conflict) => conflict.kind === 'no-description'), false);
  assert.equal(byId.has('other'), false);
  assert.equal(scan.root.path, rootPath(directory));
  assert.equal(scan.root.exists, true);
  assert.equal(scan.root.error, null);
  assert.ok(scan.summary.blockingConflicts >= 1);
});

test('toggles entry documents, all duplicate copies, and restores them', async (t) => {
  const directory = await home();
  t.after(() => rm(directory, { recursive: true, force: true }));

  const alpha = await put(directory, 'alpha', skillText('Alpha', 'Alpha skill'));
  const beta = path.join(rootPath(directory), 'beta.md');
  await writeFile(beta, skillText('Beta', 'Flat skill'));
  const dupeNested = await put(directory, 'dupe', skillText('Dupe nested', 'Nested duplicate'));
  const dupeFlat = path.join(rootPath(directory), 'dupe.md');
  await writeFile(dupeFlat, skillText('Dupe flat', 'Flat duplicate'));

  let scan = await scanSkills(directory);
  await setSkillEnabled(directory, 'alpha', false);
  scan = await scanSkills(directory);
  assert.equal(scan.skills.find((skill) => skill.id === 'alpha')?.state, 'disabled');
  assert.equal(await exists(`${alpha}.disabled`), true);
  await setSkillEnabled(directory, 'alpha', true);
  assert.equal(await exists(alpha), true);

  await setSkillEnabled(directory, 'beta', false);
  assert.equal(await exists(`${beta}.disabled`), true);
  assert.equal(await exists(beta), false);
  await setSkillEnabled(directory, 'beta', true);
  assert.equal(await exists(beta), true);

  await setSkillEnabled(directory, 'dupe', false);
  assert.equal(await exists(`${dupeNested}.disabled`), true);
  assert.equal(await exists(`${dupeFlat}.disabled`), true);
  scan = await scanSkills(directory);
  assert.equal(scan.skills.find((skill) => skill.id === 'dupe')?.state, 'disabled');
  await setSkillEnabled(directory, 'dupe', true);
  assert.equal(await exists(dupeNested), true);
  assert.equal(await exists(dupeFlat), true);
});

test('resolves active/disabled conflicts without losing either document', async (t) => {
  const directory = await home();
  t.after(() => rm(directory, { recursive: true, force: true }));

  const delta = await put(directory, 'delta', skillText('Delta', 'Delta skill'));
  const deltaDisabled = path.join(path.dirname(delta), 'SKILL.md.disabled');
  await writeFile(deltaDisabled, skillText('Delta old', 'Old disabled copy'));

  let scan = await scanSkills(directory);
  assert.equal(scan.skills.find((skill) => skill.id === 'delta')?.state, 'conflict');
  await setSkillEnabled(directory, 'delta', false).then(
    () => assert.fail('conflict should block the switch'),
    (error: unknown) => assert.equal(error instanceof SkillsError && error.code, 'conflict'),
  );

  const keepEnabled = await resolveBoth(directory, delta, 'enabled');
  assert.match(keepEnabled.backupPath, /\.disabled\.conflict-/);
  assert.equal(await exists(delta), true);
  assert.equal(await exists(deltaDisabled), false);
  assert.equal(await exists(keepEnabled.backupPath), true);
  scan = await scanSkills(directory);
  assert.equal(scan.skills.find((skill) => skill.id === 'delta')?.state, 'enabled');

  const epsilon = await put(directory, 'epsilon', skillText('Epsilon', 'Epsilon skill'));
  const epsilonDisabled = path.join(path.dirname(epsilon), 'SKILL.md.disabled');
  await writeFile(epsilonDisabled, skillText('Epsilon old', 'Old disabled copy'));
  const keepDisabled = await resolveBoth(directory, epsilon, 'disabled');
  assert.match(keepDisabled.backupPath, /\.disabled\.conflict-/);
  assert.equal(await exists(epsilon), false);
  assert.equal(await exists(epsilonDisabled), true);
  assert.equal(await exists(keepDisabled.backupPath), true);
  scan = await scanSkills(directory);
  assert.equal(scan.skills.find((skill) => skill.id === 'epsilon')?.state, 'disabled');
});

test('an unreadable root blocks every rename path', async (t) => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'skills-root-error-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  await mkdir(path.join(directory, '.config/opencode'), { recursive: true });
  await writeFile(path.join(directory, '.config/opencode/skills'), 'not a directory');

  const scan = await scanSkills(directory);
  assert.equal(scan.root.exists, false);
  assert.equal(scan.root.error, '不是目录');
  await setSkillEnabled(directory, 'alpha', false).then(
    () => assert.fail('a read error must block a single toggle'),
    (error: unknown) => assert.equal(error instanceof SkillsError && error.code, 'read-error'),
  );
  await bulkSetEnabled(directory, false).then(
    () => assert.fail('a read error must block a bulk toggle'),
    (error: unknown) => assert.equal(error instanceof SkillsError && error.code, 'read-error'),
  );
  await resolveBoth(directory, path.join(rootPath(directory), 'x/SKILL.md'), 'enabled').then(
    () => assert.fail('a read error must block conflict resolution'),
    (error: unknown) => assert.equal(error instanceof SkillsError && error.code === 'read-error', true),
  );
});

test('bulk operations cover the OpenCode directory', async (t) => {
  const directory = await home();
  t.after(() => rm(directory, { recursive: true, force: true }));

  const alpha = await put(directory, 'alpha', skillText('Alpha', 'Alpha skill'));
  const beta = path.join(rootPath(directory), 'beta.md');
  await writeFile(beta, skillText('Beta', 'Flat skill'));

  const off = await bulkSetEnabled(directory, false);
  assert.ok(off.changed.includes('alpha'));
  assert.ok(off.changed.includes('beta'));
  assert.equal(await exists(`${alpha}.disabled`), true);
  assert.equal(await exists(`${beta}.disabled`), true);
  let scan = await scanSkills(directory);
  assert.equal(scan.skills.find((skill) => skill.id === 'alpha')?.state, 'disabled');
  assert.equal(scan.skills.find((skill) => skill.id === 'beta')?.state, 'disabled');

  const on = await bulkSetEnabled(directory, true);
  assert.ok(on.changed.includes('alpha'));
  assert.equal(await exists(alpha), true);
  assert.equal(await exists(beta), true);
  scan = await scanSkills(directory);
  assert.equal(scan.skills.find((skill) => skill.id === 'alpha')?.state, 'enabled');
  assert.equal(scan.summary.disabled, 0);

  const groupOff = await batchSetEnabled(directory, [], ['alpha', 'beta']);
  assert.deepEqual(groupOff.changed.sort(), ['alpha', 'beta']);
  assert.equal(await exists(`${alpha}.disabled`), true);
  assert.equal(await exists(`${beta}.disabled`), true);
  const groupOn = await batchSetEnabled(directory, ['alpha', 'beta'], []);
  assert.deepEqual(groupOn.changed.sort(), ['alpha', 'beta']);
  assert.equal(await exists(alpha), true);
  assert.equal(await exists(beta), true);
});

test('linked entries are listed read-only while resource links do not block writes', async (t) => {
  const directory = await home();
  t.after(() => rm(directory, { recursive: true, force: true }));
  const outside = path.join(directory, 'outside');
  await mkdir(path.join(outside, 'skill'), { recursive: true });
  const external = path.join(outside, 'skill', 'SKILL.md');
  await writeFile(external, skillText('Outside', 'Linked skill'));
  const alpha = await put(directory, 'alpha', skillText('Alpha', 'Allowed'));

  await mkdir(path.join(rootPath(directory), 'linked'));
  await symlink(external, path.join(rootPath(directory), 'linked', 'SKILL.md'));
  await symlink(path.join(outside, 'skill'), path.join(rootPath(directory), 'alpha', 'references'));
  await symlink(outside, path.join(rootPath(directory), 'external'));
  await symlink(external, path.join(rootPath(directory), 'flat.md'));

  const scan = await scanSkills(directory);
  assert.equal(scan.root.error, null);
  assert.deepEqual(scan.skills.map((skill) => skill.id), ['alpha', 'flat', 'linked']);
  const linked = scan.skills.find((skill) => skill.id === 'linked');
  assert.equal(linked?.external, true);
  assert.equal(linked?.name, 'Outside');
  assert.equal(linked?.state, 'enabled');
  assert.equal(linked?.advertised, true);
  assert.equal(scan.skills.find((skill) => skill.id === 'flat')?.external, true);
  assert.equal(scan.skills.some((skill) => skill.id === 'skill'), false);

  await setSkillEnabled(directory, 'alpha', false);
  assert.equal(await exists(`${alpha}.disabled`), true);

  await assert.rejects(setSkillEnabled(directory, 'linked', false), { code: 'read-only' });
  await assert.rejects(setSkillEnabled(directory, 'flat', false), { code: 'read-only' });
  await assert.rejects(batchSetEnabled(directory, [], ['linked']), { code: 'read-only' });
  assert.equal(await exists(external), true);
  assert.equal(await readFile(external, 'utf8'), skillText('Outside', 'Linked skill'));
  assert.equal(await exists(`${external}.disabled`), false);
  assert.equal(await exists(path.join(rootPath(directory), 'linked', 'SKILL.md.disabled')), false);

  const on = await bulkSetEnabled(directory, true);
  assert.deepEqual(on.changed, ['alpha']);
  assert.equal(await exists(alpha), true);
  assert.equal(await exists(external), true);

  const off = await bulkSetEnabled(directory, false);
  assert.deepEqual(off.changed, ['alpha']);
  assert.equal(await exists(path.join(rootPath(directory), 'linked', 'SKILL.md')), true);
  assert.equal(await exists(external), true);
});

test('symlinked roots are rejected even when the target is inside the synthetic home', async (t) => {
  const directory = await home();
  t.after(() => rm(directory, { recursive: true, force: true }));
  const canonicalRoot = rootPath(directory);
  const moved = path.join(directory, 'moved');
  await fs.rename(canonicalRoot, moved);
  await symlink(moved, canonicalRoot);
  const scan = await scanSkills(directory);
  assert.equal(scan.skills.length, 0);
  assert.match(scan.root.error!, /符号链接/);
  await assert.rejects(bulkSetEnabled(directory, false), { code: 'read-error' });
});

test('nested entries remain inventoried and bulk disable satisfies the postcondition', async (t) => {
  const directory = await home();
  t.after(() => rm(directory, { recursive: true, force: true }));
  const parent = await put(directory, 'parent', skillText('Parent', 'Parent'));
  const child = await put(directory, 'parent/child', skillText('Child', 'Child'));
  let scan = await scanSkills(directory);
  assert.equal(scan.skills.length, 2);
  assert.equal(scan.skills.find((skill) => skill.id === 'child')?.advertised, false);
  scan = await bulkSetEnabled(directory, false);
  assert.equal(scan.summary.disabled, 2);
  assert.equal(scan.summary.advertised, 0);
  assert.equal(await exists(`${child}.disabled`), true);
  assert.equal(await exists(`${parent}.disabled`), true);
  scan = await bulkSetEnabled(directory, true);
  assert.equal(scan.skills.every((skill) => skill.state === 'enabled'), true);
  assert.equal(scan.skills.find((skill) => skill.id === 'child')?.advertised, false);
});

test('missing batch members prevent all partial group changes', async (t) => {
  const directory = await home();
  t.after(() => rm(directory, { recursive: true, force: true }));
  const alpha = await put(directory, 'alpha', skillText('Alpha', 'Allowed'));
  await assert.rejects(batchSetEnabled(directory, [], ['alpha', 'missing']), { code: 'not-found' });
  assert.equal(await exists(alpha), true);
  assert.equal(await exists(`${alpha}.disabled`), false);
});

test('no-clobber move preserves a target created after preflight', async (t) => {
  const directory = await home();
  t.after(() => rm(directory, { recursive: true, force: true }));
  const alpha = await put(directory, 'alpha', skillText('Alpha', 'Allowed'));
  const link = fs.link;
  t.mock.method(fs, 'link', async (from, to) => {
    if (from === alpha) await writeFile(String(to), 'external target', { flag: 'wx' });
    return link(from, to);
  });
  await assert.rejects(setSkillEnabled(directory, 'alpha', false), { code: 'move-failed' });
  assert.equal(await readFile(`${alpha}.disabled`, 'utf8'), 'external target');
  assert.equal(await readFile(alpha, 'utf8'), skillText('Alpha', 'Allowed'));
});

test('partial link/unlink failure rolls back without deleting the original', async (t) => {
  const directory = await home();
  t.after(() => rm(directory, { recursive: true, force: true }));
  const alpha = await put(directory, 'alpha', skillText('Alpha', 'Allowed'));
  const unlink = fs.unlink;
  t.mock.method(fs, 'unlink', async (file) => {
    if (file === alpha) throw Object.assign(new Error('synthetic unlink failure'), { code: 'EACCES' });
    return unlink(file);
  });
  await assert.rejects(setSkillEnabled(directory, 'alpha', false), (error: SkillsError) => {
    assert.equal(error.code, 'move-failed');
    assert.equal(error.recovery?.[0]?.sourceExists, true);
    assert.equal(error.recovery?.[0]?.targetExists, false);
    return true;
  });
  assert.equal(await exists(alpha), true);
  assert.equal(await exists(`${alpha}.disabled`), false);
});

test('batch rollback failure reports residual paths and preserves both documents', async (t) => {
  const directory = await home();
  t.after(() => rm(directory, { recursive: true, force: true }));
  const alpha = await put(directory, 'alpha', skillText('Alpha', 'Allowed'));
  const beta = await put(directory, 'beta', skillText('Beta', 'Allowed'));
  const link = fs.link;
  t.mock.method(fs, 'link', async (from, to) => {
    if (from === beta) {
      await writeFile(alpha, 'external replacement', { flag: 'wx' });
      throw new Error('synthetic second move failure');
    }
    return link(from, to);
  });
  await assert.rejects(bulkSetEnabled(directory, false), (error: SkillsError) => {
    assert.equal(error.code, 'rollback-incomplete');
    assert.match(error.message, /回滚不完整/);
    assert.equal(error.recovery?.[0]?.sourceExists, true);
    assert.equal(error.recovery?.[0]?.targetExists, true);
    assert.ok(error.recovery?.[0]?.error);
    return true;
  });
  assert.equal(await readFile(alpha, 'utf8'), 'external replacement');
  assert.equal(await readFile(`${alpha}.disabled`, 'utf8'), skillText('Alpha', 'Allowed'));
  assert.equal(await exists(beta), true);
});

test('conflict resolution backup restoration also uses no-clobber and reports failure', async (t) => {
  const directory = await home();
  t.after(() => rm(directory, { recursive: true, force: true }));
  const alpha = await put(directory, 'alpha', skillText('Alpha', 'Current'));
  const disabled = `${alpha}.disabled`;
  await writeFile(disabled, 'old disabled content');
  const link = fs.link;
  t.mock.method(fs, 'link', async (from, to) => {
    if (from === alpha) await writeFile(disabled, 'external replacement', { flag: 'wx' });
    return link(from, to);
  });
  let backup = '';
  await assert.rejects(resolveBoth(directory, alpha, 'disabled'), (error: SkillsError) => {
    assert.equal(error.code, 'rollback-incomplete');
    backup = error.recovery?.[0]?.to ?? '';
    assert.match(backup, /\.conflict-/);
    return true;
  });
  assert.equal(await readFile(disabled, 'utf8'), 'external replacement');
  assert.equal(await readFile(backup, 'utf8'), 'old disabled content');
  assert.equal(await exists(alpha), true);
});

test('a directory replaced with a symlink after scanning is rejected before moving', async (t) => {
  const directory = await home();
  t.after(() => rm(directory, { recursive: true, force: true }));
  const alpha = await put(directory, 'alpha', skillText('Alpha', 'Internal'));
  const outside = path.join(directory, 'outside');
  await mkdir(outside);
  const external = path.join(outside, 'SKILL.md');
  await writeFile(external, skillText('External', 'Do not read or move'));
  const open = fs.open;
  t.mock.method(fs, 'open', async (file, ...args) => {
    const handle = await open(file, ...args);
    if (file === alpha) {
      const read = handle.readFile.bind(handle);
      t.mock.method(handle, 'readFile', async (...options) => {
        const content = await read(...options);
        await fs.rename(path.dirname(alpha), path.join(directory, 'saved-alpha'));
        await symlink(outside, path.dirname(alpha));
        return content;
      });
    }
    return handle;
  });
  await assert.rejects(setSkillEnabled(directory, 'alpha', false), { code: 'unsafe-path' });
  assert.equal(await readFile(external, 'utf8'), skillText('External', 'Do not read or move'));
  assert.equal(await exists(`${external}.disabled`), false);
});

test('a failed second batch step restores the completed first step', async (t) => {
  const directory = await home();
  t.after(() => rm(directory, { recursive: true, force: true }));
  const alpha = await put(directory, 'alpha', skillText('Alpha', 'Internal'));
  const beta = await put(directory, 'beta', skillText('Beta', 'Internal'));
  const link = fs.link;
  t.mock.method(fs, 'link', async (from, to) => {
    if (from === beta) throw new Error('synthetic second move failure');
    return link(from, to);
  });
  await assert.rejects(bulkSetEnabled(directory, false), (error: SkillsError) => {
    assert.equal(error.code, 'move-failed');
    assert.equal(error.recovery?.[0]?.targetExists, false);
    return true;
  });
  assert.equal(await exists(alpha), true);
  assert.equal(await exists(beta), true);
  assert.equal(await exists(`${alpha}.disabled`), false);
});

test('bulk postcondition rejects an enabled entry created during the move', async (t) => {
  const directory = await home();
  t.after(() => rm(directory, { recursive: true, force: true }));
  const alpha = await put(directory, 'alpha', skillText('Alpha', 'Internal'));
  const unlink = fs.unlink;
  t.mock.method(fs, 'unlink', async (file) => {
    await unlink(file);
    if (file === alpha) await writeFile(path.join(rootPath(directory), 'new.md'), skillText('New', 'External addition'));
  });
  await assert.rejects(bulkSetEnabled(directory, false), { code: 'postcondition' });
  assert.equal(await exists(`${alpha}.disabled`), true);
  assert.equal(await exists(path.join(rootPath(directory), 'new.md')), true);
});
