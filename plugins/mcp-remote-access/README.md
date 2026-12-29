# Remote access

Official Timon package: the **Timon in your other tools** section at the head of
the MCP tab — the one address an outside AI app (Claude, ChatGPT, Cursor) is
given to drive Timon with its tools, the apps a person approved, each revocable,
and the button that publishes this machine when nothing reaches it.

It ships with Timon and can be removed like any plugin. It has a browser half
only: the transport itself belongs to the daemon's core
(`orchestrator/src/remote-mcp/`), which keeps answering whether the section is
there or not.

- `src/client.tsx`: the registration, gated on the daemon's `remoteMcp`
  capability (`TIMON_REMOTE_MCP`, off by default).
- `src/section.tsx`: the address, the approved apps and the ways to connect.
- `src/api.ts`: what the section reads of `/api/ui/remote-access`. The consent
  page's calls stay with the app, in `app/src/lib/mcp-remote-access.ts`.

It uses the platform surfaces (`@timon/ui`, `@timon/system`), which only
packages signed by Timon receive: do not start a plugin of yours from them, see
`examples/`. Its strings are the app's (`remoteAccess.*` in
`app/src/locales/<lang>/remoteAccess.json`), read through `@timon/ui`.

`npm run build` writes `lib/`, which is committed. `npm run typecheck` checks
it. Its test lives with the app's, in `app/src/lib/remote-access-section.test.ts`.
