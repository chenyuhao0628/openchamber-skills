import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { beginTranslations, readTranslations, writeTranslations } from '../src/core/translations.ts';
import { scanSkills } from '../src/core/skills.ts';
import type { TranslationCache } from '../src/shared/types.ts';

const fixture = async () => {
  const home = await fs.mkdtemp(path.join(os.tmpdir(), 'skills-translations-'));
  const root = path.join(home, '.config/opencode/skills');
  await fs.mkdir(root, { recursive: true });
  for (const id of ['alpha', 'beta']) await fs.writeFile(path.join(root, `${id}.md`), `---\nname: ${id}\ndescription: Synthetic ${id}\n---\nbody`);
  const scan = await scanSkills(home);
  const items = scan.skills.map((skill) => ({ id: skill.id, hash: skill.contentHash }));
  return { home, root, items, file: path.join(home, '.config/openchamber/skills-manager/translations.json') };
};

const result = (cache: TranslationCache, id: string, nameZh: string) => ({ version: 1, locale: 'zh-CN', entries: {
  [id]: { hash: cache.requests![id].hash, requestToken: cache.requests![id].token, nameZh, descriptionZh: '合成译文', updatedAt: 1 },
} });

test('per-item translation tickets merge windows and reject older requests', async (t) => {
  const f = await fixture();
  t.after(() => fs.rm(f.home, { recursive: true, force: true }));
  const old = await beginTranslations(f.home, [f.items[0]]);
  const beta = await beginTranslations(f.home, [f.items[1]]);
  const recent = await beginTranslations(f.home, [f.items[0]]);
  await writeTranslations(f.home, result(old, 'alpha', '旧结果'));
  assert.equal((await readTranslations(f.home)).entries.alpha, undefined);
  await writeTranslations(f.home, result(recent, 'alpha', '新结果'));
  await writeTranslations(f.home, result(beta, 'beta', '另一个窗口'));
  await writeTranslations(f.home, result(old, 'alpha', '迟到旧结果'));
  await writeTranslations(f.home, result(recent, 'alpha', '同票据重复投递'));
  const saved = await readTranslations(f.home);
  assert.equal(saved.entries.alpha.nameZh, '新结果');
  assert.equal(saved.entries.beta.nameZh, '另一个窗口');
  assert.equal((await fs.stat(f.file)).mode & 0o777, 0o600);
});

test('translation commits validate current source hash and original request membership', async (t) => {
  const f = await fixture();
  t.after(() => fs.rm(f.home, { recursive: true, force: true }));
  const request = await beginTranslations(f.home, [f.items[0]]);
  const payload = result(request, 'alpha', '结果');
  const wrong = { ...payload, entries: { beta: payload.entries.alpha } };
  await writeTranslations(f.home, wrong);
  assert.equal((await readTranslations(f.home)).entries.beta, undefined);
  await fs.writeFile(path.join(f.root, 'alpha.md'), '---\nname: changed\ndescription: new source\n---');
  await writeTranslations(f.home, payload);
  assert.equal((await readTranslations(f.home)).entries.alpha, undefined);
  await assert.rejects(beginTranslations(f.home, [f.items[0]]), { code: 'conflict' });
});

test('corrupt translation cache cannot be overwritten by an earlier result', async (t) => {
  const f = await fixture();
  t.after(() => fs.rm(f.home, { recursive: true, force: true }));
  const request = await beginTranslations(f.home, [f.items[0]]);
  await fs.writeFile(f.file, '{external damage');
  await assert.rejects(writeTranslations(f.home, result(request, 'alpha', '结果')), { code: 'invalid-cache' });
  await assert.rejects(beginTranslations(f.home, [f.items[1]]), { code: 'invalid-cache' });
  assert.equal(await fs.readFile(f.file, 'utf8'), '{external damage');
});

test('translation save detects external mutation during temporary file preparation', async (t) => {
  const f = await fixture();
  t.after(() => fs.rm(f.home, { recursive: true, force: true }));
  const request = await beginTranslations(f.home, [f.items[0]]);
  const write = fs.writeFile;
  t.mock.method(fs, 'writeFile', async (file, ...args) => {
    await write(file, ...args);
    if (String(file).endsWith('.tmp')) await write(f.file, '{changed during save');
  });
  await assert.rejects(writeTranslations(f.home, result(request, 'alpha', '结果')), { code: 'conflict' });
  assert.equal(await fs.readFile(f.file, 'utf8'), '{changed during save');
});

test('legacy caches remain readable but malformed entries are not silently discarded', async (t) => {
  const f = await fixture();
  t.after(() => fs.rm(f.home, { recursive: true, force: true }));
  await fs.mkdir(path.dirname(f.file), { recursive: true });
  await fs.writeFile(f.file, JSON.stringify({ version: 1, locale: 'zh-CN', entries: { alpha: {
    hash: f.items[0].hash, nameZh: '旧缓存', descriptionZh: '合成数据', updatedAt: 1,
  } } }));
  assert.equal((await readTranslations(f.home)).entries.alpha.nameZh, '旧缓存');
  const broken = JSON.stringify({ version: 1, locale: 'zh-CN', entries: { alpha: { hash: 'missing fields' } } });
  await fs.writeFile(f.file, broken);
  await assert.rejects(readTranslations(f.home), { code: 'invalid-cache' });
  assert.equal(await fs.readFile(f.file, 'utf8'), broken);
});

test('translation cache prunes deleted orphan requests and entries instead of locking up at 300', async (t) => {
  const f = await fixture();
  t.after(() => fs.rm(f.home, { recursive: true, force: true }));
  await fs.mkdir(path.dirname(f.file), { recursive: true });
  const entries: Record<string, { hash: string; nameZh: string; descriptionZh: string; updatedAt: number }> = {};
  const requests: Record<string, { hash: string; token: string }> = {};
  for (let i = 0; i < 300; i += 1) {
    entries[`orphan-${i}`] = { hash: `h-${i}`, nameZh: `旧项${i}`, descriptionZh: '已删除', updatedAt: i + 1 };
    requests[`orphan-${i}`] = { hash: `h-${i}`, token: `tok-${i}` };
  }
  await fs.writeFile(f.file, JSON.stringify({ version: 1, locale: 'zh-CN', entries, requests }));
  const begun = await beginTranslations(f.home, [{ id: 'alpha', hash: f.items[0].hash }]);
  assert.ok(begun.requests?.alpha?.token);
  assert.equal(begun.requests?.['orphan-0'], undefined);
  const saved = await writeTranslations(f.home, {
    version: 1,
    locale: 'zh-CN',
    entries: {
      alpha: {
        hash: f.items[0].hash,
        requestToken: begun.requests!.alpha.token,
        nameZh: '新译文',
        descriptionZh: '描述',
        updatedAt: Date.now(),
      },
    },
  });
  assert.equal(saved.entries.alpha?.nameZh, '新译文');
  assert.ok(Object.keys(saved.entries).length <= 300);
});
