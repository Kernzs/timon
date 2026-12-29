/**
 * "Timon in your other tools": the section at the head of the MCP tab, the one
 * address an outside AI app is given to drive Timon with its tools.
 *
 * The daemon serves the transport itself (`orchestrator/src/remote-mcp/`), so
 * this half only paints what it answers: the address, the apps a person
 * approved, and the button that publishes this machine when nothing reaches it.
 *
 * It registers only while the daemon says `remoteMcp` is on (`TIMON_REMOTE_MCP`,
 * off by default): off, the slot stays free for another occupant, and the
 * section comes back the moment the capabilities say it may.
 */
import { createElement, lazy, Suspense, type ReactElement } from 'react';
import { installPackageStyles, onCapabilities, scopedToPackage, type ClientContext } from '@timon/system';
import css from 'timon:styles';

const PLUGIN = 'mcp-remote-access';
/** The slot of the sections at the head of the MCP tab, declared at boot by the layout. */
const FEATURED_SLOT = 'mcp.featured';

// The Connectors space pays for the section, not the root layout
// (docs/BUNDLE-SIZE.md): the package's build gives it a file of its own.
const LazySection = lazy(() => import('./section').then((m) => ({ default: m.RemoteAccessSection })));

function Section(): ReactElement {
  return <Suspense fallback={null}><LazySection /></Suspense>;
}

export function apply(ctx: ClientContext): void {
  ctx.effect(() => installPackageStyles(PLUGIN, css));
  let leave: (() => void) | null = null;
  ctx.effect(() => onCapabilities((caps) => {
    if (caps?.remoteMcp === true) {
      if (!leave) leave = ctx.slots.register({ slot: FEATURED_SLOT, order: 30 }, scopedToPackage(PLUGIN, Section));
      return;
    }
    leave?.();
    leave = null;
  }));
  // The section leaves with the package, not with the next capability read.
  ctx.effect(() => () => { leave?.(); leave = null; });
}
