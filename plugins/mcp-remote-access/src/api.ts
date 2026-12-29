/**
 * The one address an outside MCP client is given, and the apps a person
 * approved. The daemon decides everything
 * (`orchestrator/src/remote-mcp/oauth-routes.ts`); this file only types its
 * answers. The consent page's calls stay with the app, in
 * `app/src/lib/mcp-remote-access.ts`.
 */

import { apiErrorMessage } from '@timon/ui';
import { refusalText } from '@timon/system';

const BASE = '/api/ui/remote-access';

export type RemoteAccessAddress = {
  /** The address to paste, `null` when nothing reaches this machine from outside. */
  url: string | null;
  /** `internet`: the tailnet address, open to the internet too, so Claude's and ChatGPT's servers reach it. */
  source: 'internet' | 'tailnet' | 'public' | null;
  /** The daemon on this machine, for an app running here. */
  localUrl: string;
  /** Whether this person may publish the machine (the administrator). */
  canPublish: boolean;
};

/** Why publishing failed, as the daemon classified it (`orchestrator/src/remote-mcp/funnel.ts`). */
export type PublishFailure = {
  reason: string;
  /** A command to run by hand, when Timon may not run it itself. */
  command: string | null;
  /** The Tailscale console page that turns Funnel on for the tailnet. */
  enableUrl: string | null;
};

export type PublishResult = { ok: true; url: string | null } | ({ ok: false } & PublishFailure);

export type ConnectedApp = {
  id: string;
  clientName: string;
  redirectHost: string | null;
  createdAt: number;
  lastUsedAt: number | null;
};

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

export function readAddress(body: unknown): RemoteAccessAddress | null {
  if (!isRecord(body) || typeof body.localUrl !== 'string') return null;
  const source = body.source === 'internet' || body.source === 'tailnet' || body.source === 'public' ? body.source : null;
  return {
    url: typeof body.url === 'string' && body.url ? body.url : null,
    source: typeof body.url === 'string' && body.url ? source : null,
    localUrl: body.localUrl,
    canPublish: body.canPublish === true,
  };
}

export function readConnectedApps(body: unknown): ConnectedApp[] {
  if (!isRecord(body) || !Array.isArray(body.clients)) return [];
  return body.clients.flatMap((row): ConnectedApp[] => {
    if (!isRecord(row) || typeof row.id !== 'string' || typeof row.clientName !== 'string' || typeof row.createdAt !== 'number') return [];
    return [{
      id: row.id,
      clientName: row.clientName,
      redirectHost: typeof row.redirectHost === 'string' ? row.redirectHost : null,
      createdAt: row.createdAt,
      lastUsedAt: typeof row.lastUsedAt === 'number' ? row.lastUsedAt : null,
    }];
  });
}

export async function fetchRemoteAccess(): Promise<RemoteAccessAddress | null> {
  try {
    const r = await fetch(BASE, { cache: 'no-store' });
    return r.ok ? readAddress(await r.json()) : null;
  } catch { return null; }
}

export async function fetchConnectedApps(): Promise<ConnectedApp[] | null> {
  try {
    const r = await fetch(`${BASE}/clients`, { cache: 'no-store' });
    return r.ok ? readConnectedApps(await r.json()) : null;
  } catch { return null; }
}

export async function revokeConnectedApp(id: string): Promise<boolean> {
  try {
    const r = await fetch(`${BASE}/clients/${encodeURIComponent(id)}`, { method: 'DELETE' });
    return r.ok;
  } catch { return false; }
}

function nullableString(v: unknown): string | null {
  return typeof v === 'string' && v ? v : null;
}

export function readPublishResult(body: unknown): PublishResult {
  if (isRecord(body) && body.ok === true) return { ok: true, url: nullableString(body.url) };
  if (isRecord(body) && typeof body.reason === 'string') {
    return { ok: false, reason: body.reason, command: nullableString(body.command), enableUrl: nullableString(body.enableUrl) };
  }
  if (isRecord(body) && typeof body.code === 'string') return { ok: false, reason: body.code, command: null, enableUrl: null };
  return { ok: false, reason: 'failed', command: null, enableUrl: null };
}

/** Open (`true`) or close the internet address of the MCP endpoint. */
export async function setPublicAccess(open: boolean): Promise<PublishResult> {
  try {
    const r = await fetch(`${BASE}/public`, { method: open ? 'POST' : 'DELETE', cache: 'no-store' });
    return readPublishResult(await r.json().catch(() => null));
  } catch {
    return { ok: false, reason: 'failed', command: null, enableUrl: null };
  }
}

/** Why the daemon refused, worded for a person: the same text the Connectors space shows. */
async function failureText(response: Response): Promise<string> {
  const body = (await response.json().catch(() => ({}))) as { reason?: string; error?: string };
  return (refusalText(body) ?? apiErrorMessage({ ...body, error: body.reason || body.error }, response.statusText || { status: response.status })).slice(0, 160);
}

/**
 * Writes a setting of the daemon (`TIMON_REMOTE_MCP`, the switch of this very
 * feature). The caller re-reads the capabilities afterwards: the environment
 * or the config file wins over what a person sets, and the switch says so.
 */
export async function setSettingValue(key: string, value: string): Promise<void> {
  const response = await fetch('/api/ui/settings', {
    method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ key, value }), cache: 'no-store',
  });
  if (!response.ok) throw new Error(await failureText(response));
}