/**
 * The consent page's calls: what an outside app asks for and the answer a
 * person gives (`orchestrator/src/remote-mcp/oauth-routes.ts`). The address
 * it is given and the apps already approved live with the package, in
 * `plugins/mcp-remote-access/src/api.ts`.
 */

const BASE = '/api/ui/remote-access';

export type ConsentPreview = {
  client: { name: string; redirectHost: string | null };
  account: { name: string; email: string };
};

/** A refused authorization: shown, or sent back to the app when `redirect` is set. */
export type ConsentRefusal = { kind: 'refused'; code: string; redirect: string | null } | { kind: 'signed_out' } | { kind: 'failed' };

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}
export function consentParams(search: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of new URLSearchParams(search)) out[key] = value;
  return out;
}

async function readRefusal(r: Response): Promise<ConsentRefusal> {
  if (r.status === 401) return { kind: 'signed_out' };
  const body: unknown = await r.json().catch(() => null);
  if (r.status === 400 && isRecord(body)) {
    return {
      kind: 'refused',
      code: typeof body.oauth_error === 'string' ? body.oauth_error : '',
      redirect: typeof body.redirect === 'string' ? body.redirect : null,
    };
  }
  return { kind: 'failed' };
}

export async function previewConsent(params: Record<string, string>): Promise<{ ok: true; value: ConsentPreview } | { ok: false; refusal: ConsentRefusal }> {
  try {
    const r = await fetch(`${BASE}/authorize/preview`, {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(params), cache: 'no-store',
    });
    if (!r.ok) return { ok: false, refusal: await readRefusal(r) };
    const body: unknown = await r.json();
    if (!isRecord(body) || !isRecord(body.client) || !isRecord(body.account) || typeof body.client.name !== 'string') {
      return { ok: false, refusal: { kind: 'failed' } };
    }
    return {
      ok: true,
      value: {
        client: { name: body.client.name, redirectHost: typeof body.client.redirectHost === 'string' ? body.client.redirectHost : null },
        account: { name: String(body.account.name ?? ''), email: String(body.account.email ?? '') },
      },
    };
  } catch {
    return { ok: false, refusal: { kind: 'failed' } };
  }
}

/** Where the browser goes next: the app's address, with a code or a refusal. */
export async function decideConsent(params: Record<string, string>, approve: boolean): Promise<{ ok: true; redirect: string } | { ok: false; refusal: ConsentRefusal }> {
  try {
    const r = await fetch(`${BASE}/authorize`, {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...params, approve }), cache: 'no-store',
    });
    if (!r.ok) return { ok: false, refusal: await readRefusal(r) };
    const body: unknown = await r.json();
    if (!isRecord(body) || typeof body.redirect !== 'string') return { ok: false, refusal: { kind: 'failed' } };
    return { ok: true, redirect: body.redirect };
  } catch {
    return { ok: false, refusal: { kind: 'failed' } };
  }
}