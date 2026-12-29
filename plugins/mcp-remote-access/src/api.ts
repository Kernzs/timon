/**
 * The one address an outside MCP client is given, and the apps a person
 * approved. The daemon decides everything
 * (`orchestrator/src/remote-mcp/oauth-routes.ts`); this file only types its
 * answers. The consent page's calls stay with the app, in
 * `app/src/lib/mcp-remote-access.ts`.
 */

const BASE = '/api/ui/remote-access';

export type RemoteAccessAddress = {
  /** The address to paste, `null` when nothing reaches this machine from outside. */
  url: string | null;
  source: 'tailnet' | 'public' | null;
  /** The daemon on this machine, for an app running here. */
  localUrl: string;
  /** Whether this person may publish the machine on the tailnet (`devices/reachable`). */
  canPublish: boolean;
};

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
  const source = body.source === 'tailnet' || body.source === 'public' ? body.source : null;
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