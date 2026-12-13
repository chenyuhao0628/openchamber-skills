import test from 'node:test';
import assert from 'node:assert/strict';
import { GUEST_GENERATE_PROMPT_MAX } from '@openchamber/sdk';
import { buildTranslationPrompt, collectTranslationEntries, parseTranslationResponse, translationBatches } from '../src/panel/translate.ts';
import type { SkillView } from '../src/shared/types.ts';

test('translation prompt keeps IDs and technical fields', () => {
  const prompt = buildTranslationPrompt([{ id: 'kuna-decompiler', name: 'Kuna Decompiler', description: 'Use `kuna` on native binaries.' }]);
  assert.match(prompt, /kuna-decompiler/);
  assert.match(prompt, /Kuna Decompiler/);
});

test('translation response accepts fenced JSON and rejects malformed items', () => {
  const parsed = parseTranslationResponse('```json\n{"items":[{"id":"alpha","nameZh":"阿尔法","descriptionZh":"中文说明"},{"id":"bad","nameZh":"","descriptionZh":"x"}]}\n```');
  assert.deepEqual(parsed, [{ id: 'alpha', nameZh: '阿尔法', descriptionZh: '中文说明' }]);
  assert.deepEqual(parseTranslationResponse('not json'), []);
  assert.deepEqual(parseTranslationResponse('{"items":[]}'), []);
  assert.deepEqual(
    parseTranslationResponse('[{"id":"a","nameZh":"甲","descriptionZh":"一"},{"id":"b","nameZh":"乙","descriptionZh":"二"}]'),
    [
      { id: 'a', nameZh: '甲', descriptionZh: '一' },
      { id: 'b', nameZh: '乙', descriptionZh: '二' },
    ],
  );
  assert.deepEqual(parseTranslationResponse(JSON.stringify({ items: [{ id: 'x'.repeat(129), nameZh: '不截断 ID', descriptionZh: '' }] })), []);
});

test('normal and late responses require exact request IDs and unchanged source', () => {
  const skill = { id: 'alpha', name: 'Alpha', description: 'Synthetic', contentHash: 'hash' } as SkillView;
  const prompt = buildTranslationPrompt([{ id: skill.id, name: skill.name, description: skill.description, hash: skill.contentHash, requestToken: 'ticket' }]);
  const response = JSON.stringify({ items: [{ id: 'alpha', nameZh: '阿尔法', descriptionZh: '合成' }, { id: 'beta', nameZh: '无关', descriptionZh: '不接受' }] });
  const entries = collectTranslationEntries(prompt, response, [skill, { ...skill, id: 'beta' }]);
  assert.deepEqual(Object.keys(entries), ['alpha']);
  assert.equal(entries.alpha.requestToken, 'ticket');
  assert.deepEqual(collectTranslationEntries('invalid prompt', response, [skill]), {});
  assert.deepEqual(collectTranslationEntries('[]', response, [skill]), {});
  assert.deepEqual(collectTranslationEntries(prompt, response, [{ ...skill, contentHash: 'new hash' }]), {});
  assert.deepEqual(collectTranslationEntries(prompt, response, [{ ...skill, description: 'new description' }]), {});
  assert.deepEqual(collectTranslationEntries(prompt, '{"items":[{"id":"beta","nameZh":"错配","descriptionZh":""}]}', [skill]), {});
});

test('translation batching uses encoded input length and blocks an oversized individual item', () => {
  const items = Array.from({ length: 5 }, (_, index) => ({ id: `item-${index}`, name: 'Synthetic', description: '"'.repeat(20_000), hash: 'a'.repeat(64), requestToken: 'b'.repeat(36) }));
  const batches = translationBatches(items);
  assert.equal(batches.length, 5);
  for (const batch of batches) assert.ok(buildTranslationPrompt(batch).length <= GUEST_GENERATE_PROMPT_MAX);
  assert.throws(() => translationBatches([{ id: 'huge', name: 'Huge', description: 'x'.repeat(GUEST_GENERATE_PROMPT_MAX) }]), /超过/);
  assert.deepEqual(translationBatches([]), []);
  assert.equal(translationBatches(items.map((item) => ({ ...item, description: 'short' }))).length, 2);
});
