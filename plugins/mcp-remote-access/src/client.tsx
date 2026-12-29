/**
 * "Timon in your other tools": the card at the top of the Connectors space's
 * Discover page, the one address an outside AI app (Claude, ChatGPT, Cursor,
 * another agent) is given to drive Timon with its tools.
 *
 * The daemon serves the transport itself (`orchestrator/src/remote-mcp/`), so
 * this half only paints what it answers: off, the button that turns it on; on,
 * the address, the apps a person approved, and the way to open it wider.
 *
 * A daemon that says nothing of `remoteMcp` is too old to have the feature:
 * nothing registers then, and the slot stays free for another occupant.
 */
import { createElement, lazy, Suspense, type ReactElement } from 'react';
import { installPackageStyles, onCapabilities, scopedToPackage, type ClientContext } from '@timon/system';
import css from 'timon:styles';

const PLUGIN = 'mcp-remote-access';
/** The slot of the card at the head of the Discover page, declared at boot by the layout. */
const FEATURED_SLOT = 'mcp.lead';

// The Connectors space pays for the card, not the root layout
// (docs/BUNDLE-SIZE.md): the package's build gives it a file of its own.
const LazySection = lazy(() => import('./section').then((m) => ({ default: m.RemoteAccessSection })));

function Section(): ReactElement {
  return <Suspense fallback={null}><LazySection /></Suspense>;
}

export function apply(ctx: ClientContext): void {
  ctx.effect(() => installPackageStyles(PLUGIN, css));
  let leave: (() => void) | null = null;
  // Off (the default), the card is the button that turns it on; a daemon that
  // says nothing of it is too old to have the feature.
  ctx.effect(() => onCapabilities((caps) => {
    if (typeof caps?.remoteMcp !== 'boolean') {
      // Too old to have the feature: nothing on screen, and nothing left behind.
      leave?.();
      leave = null;
      return;
    }
    if (!leave) leave = ctx.slots.register({ slot: FEATURED_SLOT, order: 10 }, scopedToPackage(PLUGIN, Section));
  }));
  // The card leaves with the package, not with the next capability read.
  ctx.effect(() => () => { leave?.(); leave = null; });
}
