/**
 * The address section of the MCP page follows the daemon's switch
 * (`TIMON_REMOTE_MCP`, off by default): off, absent from an older daemon's
 * capabilities, or not loaded yet, the package registers nothing at all.
 *
 * Loaded the way the platform loads a browser half: from the `lib/client.js`
 * it ships, with the platform's modules bound to the app's own.
 */
import assert from 'node:assert/strict';
import test from 'node:test';

/** What the package registers for one answer of `/api/capabilities`. */
async function registered(remoteMcp: boolean | undefined): Promise<string[]> {
  const { JSDOM } = await import('jsdom');
  const dom = new JSDOM('<div id="root"></div>', { url: 'http://localhost/', pretendToBeVisual: true });
  const install = (key: string, value: unknown) => {
    Object.defineProperty(globalThis, key, { value, configurable: true, writable: true });
  };
  for (const key of ['window', 'document', 'navigator', 'HTMLElement', 'Element', 'Node', 'Event'] as const) {
    install(key, (dom.window as unknown as Record<string, unknown>)[key]);
  }
  install('fetch', async () => Response.json({ modules: [], ui: { hidden: [] }, remoteMcp }));

  const { packageClient } = await import('./package-client-test-dom');
  const { fetchCapabilities } = await import('./capabilities');
  const { register, resetSlotsForTests } = await import('./plugin-host/slots');
  resetSlotsForTests();
  const slots: string[] = [];
  const client = await packageClient('mcp-remote-access');
  client.apply({
    id: 'mcp-remote-access',
    realtime: {},
    zoneVisible: () => true,
    options: {},
    register: (options: { slot: string }) => { slots.push(options.slot); return () => {}; },
    onDispose: () => {},
  } as never);
  // `onCapabilities` reads the cache first and fetches after: the answer it
  // waits for is the one this test set above.
  await fetchCapabilities(true);
  return slots;
}

test('switched off, absent or not loaded: no section is registered', async () => {
  assert.deepEqual(await registered(false), []);
  assert.deepEqual(await registered(undefined), []);
});

test('switched on: the section takes its place on the MCP page', async () => {
  assert.deepEqual(await registered(true), ['mcp.featured']);
});
