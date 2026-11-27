import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { connectHost, GUEST_GENERATE_TIMEOUT_MS, GUEST_REQUEST_TIMEOUT_MS } from '@openchamber/sdk';

test('one default SDK client keeps ordinary deadlines without shortening generation', async (t) => {
  const source = await readFile(new URL('../src/panel/main.ts', import.meta.url), 'utf8');
  assert.match(source, /const host = connectHost\(\);/);
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const sent: { type: string; id: string }[] = [];
  const target = Object.assign(new EventTarget(), { parent: { postMessage: (message: { type: string; id: string }) => sent.push(message) } });
  const host = connectHost({ target: target as unknown as Window, acceptSource: () => true });
  t.after(() => host.dispose());
  const ordinary = assert.rejects(host.serviceRequest({ method: 'GET', path: '/skills' }), { code: 'HOST_TIMEOUT' });
  let settled = false;
  const generated = host.generate({ prompt: 'synthetic test only' }).then((value) => { settled = true; return value; });
  assert.ok(GUEST_GENERATE_TIMEOUT_MS > 30_000);
  t.mock.timers.tick(Math.max(GUEST_REQUEST_TIMEOUT_MS + 1, 30_001));
  await ordinary;
  assert.equal(settled, false);
  const request = sent.find((message) => message.type === 'generate')!;
  target.dispatchEvent(new MessageEvent('message', { data: { channel: 'openchamber.sdk', v: 1, type: 'result', id: request.id, ok: true, payload: { text: 'synthetic result' } } }));
  assert.deepEqual(await generated, { text: 'synthetic result' });
});
