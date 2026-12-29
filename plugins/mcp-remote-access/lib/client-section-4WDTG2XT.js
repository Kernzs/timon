// src/section.tsx
import { createElement as createElement3, useCallback, useEffect, useRef, useState } from "react";

// ../../app/node_modules/lucide-react/dist/esm/createLucideIcon.js
import { forwardRef as forwardRef2, createElement as createElement2 } from "react";

// ../../app/node_modules/lucide-react/dist/esm/shared/src/utils.js
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
  return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();

// ../../app/node_modules/lucide-react/dist/esm/Icon.js
import { forwardRef, createElement } from "react";

// ../../app/node_modules/lucide-react/dist/esm/defaultAttributes.js
var defaultAttributes = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};

// ../../app/node_modules/lucide-react/dist/esm/Icon.js
var Icon = forwardRef(
  ({
    color = "currentColor",
    size = 24,
    strokeWidth = 2,
    absoluteStrokeWidth,
    className = "",
    children,
    iconNode,
    ...rest
  }, ref) => {
    return createElement(
      "svg",
      {
        ref,
        ...defaultAttributes,
        width: size,
        height: size,
        stroke: color,
        strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
        className: mergeClasses("lucide", className),
        ...rest
      },
      [
        ...iconNode.map(([tag, attrs]) => createElement(tag, attrs)),
        ...Array.isArray(children) ? children : [children]
      ]
    );
  }
);

// ../../app/node_modules/lucide-react/dist/esm/createLucideIcon.js
var createLucideIcon = (iconName, iconNode) => {
  const Component = forwardRef2(
    ({ className, ...props }, ref) => createElement2(Icon, {
      ref,
      iconNode,
      className: mergeClasses(`lucide-${toKebabCase(iconName)}`, className),
      ...props
    })
  );
  Component.displayName = `${iconName}`;
  return Component;
};

// ../../app/node_modules/lucide-react/dist/esm/icons/arrow-up-right.js
var ArrowUpRight = createLucideIcon("ArrowUpRight", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }]
]);

// ../../app/node_modules/lucide-react/dist/esm/icons/check.js
var Check = createLucideIcon("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);

// ../../app/node_modules/lucide-react/dist/esm/icons/copy.js
var Copy = createLucideIcon("Copy", [
  ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
  ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
]);

// ../../app/node_modules/lucide-react/dist/esm/icons/ellipsis.js
var Ellipsis = createLucideIcon("Ellipsis", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
]);

// ../../app/node_modules/lucide-react/dist/esm/icons/globe.js
var Globe = createLucideIcon("Globe", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }]
]);

// ../../app/node_modules/lucide-react/dist/esm/icons/loader-circle.js
var LoaderCircle = createLucideIcon("LoaderCircle", [
  ["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]
]);

// ../../app/node_modules/lucide-react/dist/esm/icons/x.js
var X = createLucideIcon("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);

// src/section.tsx
import {
  Button,
  confirmAction,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  formatRelativeTime,
  t
} from "@timon/ui";
import {
  BRAND,
  copyToClipboard,
  fetchCapabilities,
  MakeReachable,
  toast,
  useCapabilities,
  useMe
} from "@timon/system";

// src/api.ts
import { apiErrorMessage } from "@timon/ui";
import { refusalText } from "@timon/system";
var BASE = "/api/ui/remote-access";
function isRecord(v) {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}
function readAddress(body) {
  if (!isRecord(body) || typeof body.localUrl !== "string") return null;
  const source = body.source === "internet" || body.source === "tailnet" || body.source === "public" ? body.source : null;
  return {
    url: typeof body.url === "string" && body.url ? body.url : null,
    source: typeof body.url === "string" && body.url ? source : null,
    localUrl: body.localUrl,
    canPublish: body.canPublish === true
  };
}
function readConnectedApps(body) {
  if (!isRecord(body) || !Array.isArray(body.clients)) return [];
  return body.clients.flatMap((row) => {
    if (!isRecord(row) || typeof row.id !== "string" || typeof row.clientName !== "string" || typeof row.createdAt !== "number") return [];
    return [{
      id: row.id,
      clientName: row.clientName,
      redirectHost: typeof row.redirectHost === "string" ? row.redirectHost : null,
      createdAt: row.createdAt,
      lastUsedAt: typeof row.lastUsedAt === "number" ? row.lastUsedAt : null
    }];
  });
}
async function fetchRemoteAccess() {
  try {
    const r = await fetch(BASE, { cache: "no-store" });
    return r.ok ? readAddress(await r.json()) : null;
  } catch {
    return null;
  }
}
async function fetchConnectedApps() {
  try {
    const r = await fetch(`${BASE}/clients`, { cache: "no-store" });
    return r.ok ? readConnectedApps(await r.json()) : null;
  } catch {
    return null;
  }
}
async function revokeConnectedApp(id) {
  try {
    const r = await fetch(`${BASE}/clients/${encodeURIComponent(id)}`, { method: "DELETE" });
    return r.ok;
  } catch {
    return false;
  }
}
function nullableString(v) {
  return typeof v === "string" && v ? v : null;
}
function readPublishResult(body) {
  if (isRecord(body) && body.ok === true) return { ok: true, url: nullableString(body.url) };
  if (isRecord(body) && typeof body.reason === "string") {
    return { ok: false, reason: body.reason, command: nullableString(body.command), enableUrl: nullableString(body.enableUrl) };
  }
  if (isRecord(body) && typeof body.code === "string") return { ok: false, reason: body.code, command: null, enableUrl: null };
  return { ok: false, reason: "failed", command: null, enableUrl: null };
}
async function setPublicAccess(open) {
  try {
    const r = await fetch(`${BASE}/public`, { method: open ? "POST" : "DELETE", cache: "no-store" });
    return readPublishResult(await r.json().catch(() => null));
  } catch {
    return { ok: false, reason: "failed", command: null, enableUrl: null };
  }
}
async function failureText(response) {
  const body = await response.json().catch(() => ({}));
  return (refusalText(body) ?? apiErrorMessage({ ...body, error: body.reason || body.error }, response.statusText || { status: response.status })).slice(0, 160);
}
async function setSettingValue(key, value) {
  const response = await fetch("/api/ui/settings", {
    method: "PUT",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ key, value }),
    cache: "no-store"
  });
  if (!response.ok) throw new Error(await failureText(response));
}

// src/section.tsx
var REMOTE_ACCESS_DOCS_URL = `https://docs.${BRAND.domain}/usage/connect-ai-tools`;
var COPIED_FOR_MS = 1500;
function useCopy(text) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);
  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);
  const copy = useCallback(async () => {
    if (!await copyToClipboard(text)) {
      toast.error(t("remoteAccess.copyFailed"));
      return;
    }
    toast.success(t("remoteAccess.copied"));
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), COPIED_FOR_MS);
  }, [text]);
  return [copied, copy];
}
function AddressField({ url }) {
  const [copied, copy] = useCopy(url);
  const Picto = copied ? Check : Copy;
  return (
    // The focus ring sits on the whole field, picto and copy button included, never on the text alone.
    /* @__PURE__ */ createElement3("div", { className: "relative flex h-10 min-w-0 shrink-0 items-center rounded-lg bg-background/70 has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-ring sm:flex-1" }, /* @__PURE__ */ createElement3(
      "input",
      {
        readOnly: true,
        value: url,
        "aria-label": t("remoteAccess.addressLabel"),
        onFocus: (event) => event.currentTarget.select(),
        onClick: (event) => {
          event.currentTarget.select();
          void copy();
        },
        className: "h-full min-w-0 flex-1 truncate bg-transparent pl-3 pr-11 font-mono text-[13.5px] outline-none [@media_(pointer:coarse)]:text-[16px]"
      }
    ), /* @__PURE__ */ createElement3(
      Button,
      {
        type: "button",
        variant: "ghost",
        size: "icon",
        "aria-label": copied ? t("remoteAccess.copied") : t("remoteAccess.copy"),
        title: copied ? t("remoteAccess.copied") : t("remoteAccess.copy"),
        onClick: () => void copy(),
        className: "absolute right-1 top-1/2 size-8 -translate-y-1/2 rounded-md text-muted-foreground hover:bg-foreground/10 hover:text-foreground"
      },
      /* @__PURE__ */ createElement3(Picto, { "aria-hidden": true, className: copied ? "text-primary" : void 0 })
    ))
  );
}
function reachOf(address) {
  if (!address.url) return "local";
  return address.source ?? "public";
}
function ReachBadge({ reach }) {
  const quiet = reach === "local" || reach === "off";
  const dot = reach === "off" ? "bg-muted-foreground" : quiet ? "bg-warning" : "bg-success";
  return /* @__PURE__ */ createElement3("span", { className: "inline-flex items-center gap-2 rounded-full bg-background/55 px-2.5 py-0.5 text-[12px] font-medium text-foreground/85" }, /* @__PURE__ */ createElement3("span", { className: "relative flex size-2" }, quiet ? null : /* @__PURE__ */ createElement3("span", { className: `absolute inline-flex size-full animate-ping rounded-full opacity-60 motion-reduce:hidden ${dot}` }), /* @__PURE__ */ createElement3("span", { className: `relative inline-flex size-2 rounded-full ${dot}` })), t(`remoteAccess.badge.${reach}`));
}
var PUBLISH_FAILURES = /* @__PURE__ */ new Set([
  "not_installed",
  "not_connected",
  "tailscale_too_old",
  "interface_not_published",
  "port_not_ours",
  "not_answering",
  "not_filtered",
  "funnel_disabled",
  "permission",
  "unreadable",
  "superadmin_required"
]);
function CommandLine({ command }) {
  const [copied, copy] = useCopy(command);
  const Picto = copied ? Check : Copy;
  return /* @__PURE__ */ createElement3("div", { className: "relative mt-2 flex h-9 min-w-0 items-center rounded-lg bg-background/70 has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-ring" }, /* @__PURE__ */ createElement3(
    "input",
    {
      readOnly: true,
      value: command,
      "aria-label": t("remoteAccess.internet.commandLabel"),
      onFocus: (event) => event.currentTarget.select(),
      className: "h-full min-w-0 flex-1 truncate bg-transparent pl-3 pr-10 font-mono text-[12.5px] outline-none [@media_(pointer:coarse)]:text-[16px]"
    }
  ), /* @__PURE__ */ createElement3(
    Button,
    {
      type: "button",
      variant: "ghost",
      size: "icon",
      "aria-label": t("remoteAccess.copy"),
      title: t("remoteAccess.copy"),
      onClick: () => void copy(),
      className: "absolute right-1 top-1/2 size-7 -translate-y-1/2 rounded-md text-muted-foreground hover:bg-foreground/10 hover:text-foreground"
    },
    /* @__PURE__ */ createElement3(Picto, { "aria-hidden": true, className: "size-3.5" })
  ));
}
function PublishError({ failure }) {
  const reason = PUBLISH_FAILURES.has(failure.reason) ? failure.reason : "failed";
  return /* @__PURE__ */ createElement3("div", { role: "alert", className: "mt-3 rounded-xl bg-background/55 p-3 text-[12.5px] leading-relaxed" }, /* @__PURE__ */ createElement3("p", { className: "m-0 text-foreground/90" }, t(`remoteAccess.internet.errors.${reason}`)), failure.enableUrl ? /* @__PURE__ */ createElement3(
    "a",
    {
      href: failure.enableUrl,
      target: "_blank",
      rel: "noopener noreferrer",
      className: "mt-1.5 inline-flex items-center gap-0.5 font-medium text-primary underline-offset-4 hover:underline"
    },
    t("remoteAccess.internet.enableFunnel"),
    /* @__PURE__ */ createElement3(ArrowUpRight, { "aria-hidden": true, className: "size-3.5" })
  ) : null, failure.command ? /* @__PURE__ */ createElement3(CommandLine, { command: failure.command }) : null);
}
var TOUCH = "[@media_(pointer:coarse)]:min-h-10";
function CardMenu({ steps, onTurnOff, busy }) {
  const inset = steps !== void 0;
  return (
    // Not modal: turning off opens a dialog, which a modal menu would leave unclickable while it closes.
    /* @__PURE__ */ createElement3(DropdownMenu, { modal: false }, /* @__PURE__ */ createElement3(DropdownMenuTrigger, { asChild: true }, /* @__PURE__ */ createElement3(
      Button,
      {
        type: "button",
        size: "icon",
        variant: "ghost",
        "aria-label": t("remoteAccess.more"),
        title: t("remoteAccess.more"),
        className: "-my-1.5 -mr-2 size-8 shrink-0 rounded-md text-muted-foreground hover:bg-foreground/10 hover:text-foreground [@media_(pointer:coarse)]:-my-2.5 [@media_(pointer:coarse)]:size-10"
      },
      /* @__PURE__ */ createElement3(Ellipsis, { "aria-hidden": true })
    )), /* @__PURE__ */ createElement3(DropdownMenuContent, { align: "end", className: "min-w-48" }, steps ? /* @__PURE__ */ createElement3(DropdownMenuCheckboxItem, { className: TOUCH, checked: steps.open, onCheckedChange: steps.onToggle }, t("remoteAccess.steps.title")) : null, /* @__PURE__ */ createElement3(DropdownMenuItem, { asChild: true, inset, className: TOUCH }, /* @__PURE__ */ createElement3("a", { href: REMOTE_ACCESS_DOCS_URL, target: "_blank", rel: "noopener noreferrer" }, t("remoteAccess.guide"), /* @__PURE__ */ createElement3(ArrowUpRight, { "aria-hidden": true, className: "ml-auto" }))), onTurnOff ? /* @__PURE__ */ createElement3(DropdownMenuItem, { inset, className: TOUCH, disabled: busy, onSelect: onTurnOff }, t("remoteAccess.switch.off")) : null))
  );
}
function Head({ reach, busy, menu }) {
  return /* @__PURE__ */ createElement3("div", { className: "flex min-w-0 items-start gap-x-2.5" }, /* @__PURE__ */ createElement3("div", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-x-2.5 gap-y-1" }, /* @__PURE__ */ createElement3(
    "h2",
    {
      id: "mcp-remote-access",
      "data-toc": t("remoteAccess.title"),
      className: "m-0 text-[16px] font-semibold leading-snug -tracking-[0.01em]"
    },
    t("remoteAccess.title")
  ), reach ? /* @__PURE__ */ createElement3(ReachBadge, { reach }) : null, busy ? /* @__PURE__ */ createElement3(LoaderCircle, { "aria-hidden": true, className: "size-4 animate-spin text-muted-foreground" }) : null), menu);
}
async function switchAccess(on) {
  try {
    await setSettingValue("TIMON_REMOTE_MCP", String(on));
  } catch (err) {
    toast.error(err instanceof Error ? err.message : String(err));
    return false;
  }
  const caps = await fetchCapabilities(true);
  if (caps && caps.remoteMcp === true !== on) {
    toast.error(t("remoteAccess.switch.locked"));
    return false;
  }
  return true;
}
function AccessOff({ canTurnOn }) {
  const [busy, setBusy] = useState(false);
  const turnOn = async () => {
    setBusy(true);
    await switchAccess(true);
    setBusy(false);
  };
  return /* @__PURE__ */ createElement3("div", { className: "flex flex-wrap items-center justify-between gap-x-5 gap-y-2.5" }, /* @__PURE__ */ createElement3("div", { className: "min-w-0 flex-1 basis-56" }, /* @__PURE__ */ createElement3(Head, { reach: "off", menu: canTurnOn ? void 0 : /* @__PURE__ */ createElement3(CardMenu, null) }), /* @__PURE__ */ createElement3("p", { className: "m-0 mt-0.5 text-[13px] leading-relaxed text-muted-foreground" }, t(canTurnOn ? "remoteAccess.note.off" : "remoteAccess.note.offMember"))), canTurnOn ? /* @__PURE__ */ createElement3(Button, { type: "button", size: "sm", disabled: busy, onClick: () => void turnOn() }, t("remoteAccess.switch.on")) : null);
}
var MAIN_ACTION = "shrink-0 max-sm:self-end";
function Address({ address, onChanged }) {
  const [publishing, setPublishing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failure, setFailure] = useState(null);
  const [stepsOpen, setStepsOpen] = useState(false);
  const reach = reachOf(address);
  const url = address.url ?? address.localUrl;
  const canPublish = reach === "local" && address.canPublish;
  const canOpen = reach === "tailnet" && address.canPublish;
  const isOpen = reach === "internet";
  const setInternet = useCallback(async (open) => {
    setFailure(null);
    const result = await setPublicAccess(open);
    if (!result.ok) setFailure(result);
    return result.ok;
  }, []);
  const change = async (open) => {
    const ok = await confirmAction(open ? {
      title: t("remoteAccess.internet.openTitle"),
      description: t("remoteAccess.internet.openDetail", { address: url }),
      confirmLabel: t("remoteAccess.internet.open")
    } : {
      title: t("remoteAccess.internet.closeTitle"),
      description: t("remoteAccess.internet.closeDetail"),
      confirmLabel: t("remoteAccess.internet.close"),
      destructive: true
    });
    if (!ok) return;
    setBusy(true);
    if (await setInternet(open)) {
      toast.success(t(open ? "remoteAccess.internet.opened" : "remoteAccess.internet.closed"));
      onChanged();
    }
    setBusy(false);
  };
  const turnOff = async () => {
    const ok = await confirmAction({
      title: t("remoteAccess.switch.offTitle"),
      description: t("remoteAccess.switch.offDetail"),
      confirmLabel: t("remoteAccess.switch.off"),
      destructive: true
    });
    if (!ok) return;
    setBusy(true);
    if (!isOpen || await setInternet(false)) await switchAccess(false);
    setBusy(false);
  };
  const note = reach === "tailnet" && !address.canPublish ? "tailnetMember" : reach;
  return /* @__PURE__ */ createElement3("div", { className: "min-w-0" }, /* @__PURE__ */ createElement3(
    Head,
    {
      reach,
      menu: /* @__PURE__ */ createElement3(
        CardMenu,
        {
          steps: { open: stepsOpen, onToggle: setStepsOpen },
          onTurnOff: address.canPublish ? () => void turnOff() : void 0,
          busy
        }
      )
    }
  ), /* @__PURE__ */ createElement3("div", { className: "mt-2.5 flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center" }, /* @__PURE__ */ createElement3(AddressField, { url }), canOpen ? /* @__PURE__ */ createElement3(Button, { type: "button", size: "sm", className: MAIN_ACTION, disabled: busy, onClick: () => void change(true) }, busy ? /* @__PURE__ */ createElement3(LoaderCircle, { "aria-hidden": true, className: "animate-spin" }) : /* @__PURE__ */ createElement3(Globe, { "aria-hidden": true }), t("remoteAccess.internet.open")) : null, isOpen && address.canPublish ? /* @__PURE__ */ createElement3(
    Button,
    {
      type: "button",
      variant: "ghost",
      size: "sm",
      className: `${MAIN_ACTION} text-muted-foreground hover:bg-destructive/10 hover:text-destructive`,
      disabled: busy,
      onClick: () => void change(false)
    },
    busy ? /* @__PURE__ */ createElement3(LoaderCircle, { "aria-hidden": true, className: "animate-spin" }) : null,
    t("remoteAccess.internet.close")
  ) : null, canPublish && !publishing ? /* @__PURE__ */ createElement3(Button, { type: "button", size: "sm", className: MAIN_ACTION, onClick: () => setPublishing(true) }, t("remoteAccess.publish")) : null), /* @__PURE__ */ createElement3("p", { className: "m-0 mt-2 text-[12px] leading-relaxed text-muted-foreground" }, t(`remoteAccess.note.${note}`)), /* @__PURE__ */ createElement3(Steps, { open: stepsOpen }), failure ? /* @__PURE__ */ createElement3(PublishError, { failure }) : null, canPublish && publishing ? /* @__PURE__ */ createElement3("div", { className: "mt-3" }, /* @__PURE__ */ createElement3(MakeReachable, { onAddress: onChanged })) : null);
}
var STEPS = ["copy", "add", "allow"];
function Steps({ open }) {
  return /* @__PURE__ */ createElement3(
    "ol",
    {
      "aria-label": t("remoteAccess.steps.title"),
      hidden: !open,
      className: open ? "m-0 mt-2.5 grid list-none gap-3 rounded-xl bg-background/40 p-3 sm:grid-cols-3" : "hidden"
    },
    STEPS.map((step, index) => /* @__PURE__ */ createElement3("li", { key: step, className: "flex gap-2.5" }, /* @__PURE__ */ createElement3("span", { className: "grid size-5 shrink-0 place-items-center rounded-full bg-primary text-[11px] font-semibold tabular-nums text-primary-foreground" }, index + 1), /* @__PURE__ */ createElement3("div", { className: "min-w-0" }, /* @__PURE__ */ createElement3("p", { className: "m-0 text-[13px] font-medium leading-5" }, t(`remoteAccess.steps.${step}.title`)), /* @__PURE__ */ createElement3("p", { className: "m-0 text-[12px] leading-snug text-muted-foreground" }, t(`remoteAccess.steps.${step}.detail`)))))
  );
}
function appStatus(app) {
  const when = formatRelativeTime(app.lastUsedAt ?? app.createdAt);
  return app.lastUsedAt === null ? t("remoteAccess.apps.approved", { when }) : t("remoteAccess.apps.lastUsed", { when });
}
function ConnectedApps({ apps, onRevoke }) {
  if (apps.length === 0) return null;
  return /* @__PURE__ */ createElement3("div", { className: "mt-3" }, /* @__PURE__ */ createElement3("h3", { className: "m-0 mb-2 text-[12.5px] font-medium text-muted-foreground" }, t("remoteAccess.apps.title"), " ", /* @__PURE__ */ createElement3("span", { className: "tabular-nums text-foreground/70" }, apps.length)), /* @__PURE__ */ createElement3("ul", { className: "m-0 flex list-none flex-wrap gap-2 p-0" }, apps.map((app) => {
    const label = t("remoteAccess.apps.revokeNamed", { name: app.clientName });
    return /* @__PURE__ */ createElement3("li", { key: app.id, className: "flex min-w-0 max-w-full items-center gap-2.5 rounded-xl bg-background/55 py-1.5 pl-1.5 pr-1", title: app.redirectHost ?? void 0 }, /* @__PURE__ */ createElement3("span", { "aria-hidden": true, className: "grid size-8 shrink-0 place-items-center rounded-lg bg-primary/15 text-[13px] font-semibold uppercase text-primary" }, app.clientName.trim().charAt(0) || "?"), /* @__PURE__ */ createElement3("div", { className: "min-w-0 pr-1" }, /* @__PURE__ */ createElement3("p", { className: "m-0 truncate text-[13px] font-medium leading-tight" }, app.clientName), /* @__PURE__ */ createElement3("p", { className: "m-0 truncate text-[11.5px] leading-tight text-muted-foreground" }, appStatus(app))), /* @__PURE__ */ createElement3(
      Button,
      {
        type: "button",
        variant: "ghost",
        size: "icon",
        "aria-label": label,
        title: label,
        onClick: () => onRevoke(app),
        className: "size-7 shrink-0 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
      },
      /* @__PURE__ */ createElement3(X, { "aria-hidden": true, className: "size-[15px]" })
    ));
  })));
}
function RemoteAccessSection() {
  const on = useCapabilities()?.remoteMcp === true;
  const me = useMe();
  const [address, setAddress] = useState(void 0);
  const [apps, setApps] = useState([]);
  const load = useCallback(async () => {
    const [next, list] = await Promise.all([fetchRemoteAccess(), fetchConnectedApps()]);
    setAddress(next);
    if (list) setApps(list);
  }, []);
  useEffect(() => {
    if (on) void load();
  }, [on, load]);
  const revoke = useCallback(async (app) => {
    const ok = await confirmAction({
      title: t("remoteAccess.apps.confirmTitle", { name: app.clientName }),
      description: t("remoteAccess.apps.confirmDetail"),
      confirmLabel: t("remoteAccess.apps.revoke"),
      destructive: true
    });
    if (!ok) return;
    if (await revokeConnectedApp(app.id)) {
      setApps((rows) => rows.filter((row) => row.id !== app.id));
      toast.success(t("remoteAccess.apps.revoked", { name: app.clientName }));
    } else {
      toast.error(t("remoteAccess.apps.revokeFailed"));
    }
  }, []);
  if (!me || me.acting) return null;
  const card = "timon-glow-card timon-glow-border overflow-hidden rounded-2xl px-5";
  if (!on) {
    return /* @__PURE__ */ createElement3("section", { "aria-labelledby": "mcp-remote-access", className: `${card} py-3.5` }, /* @__PURE__ */ createElement3(AccessOff, { canTurnOn: me.user?.is_superadmin === true }));
  }
  if (address === null) return null;
  if (!address) {
    return /* @__PURE__ */ createElement3("section", { "aria-labelledby": "mcp-remote-access", "aria-busy": true, className: `${card} py-3.5` }, /* @__PURE__ */ createElement3(Head, { busy: true }));
  }
  return /* @__PURE__ */ createElement3("section", { "aria-labelledby": "mcp-remote-access", className: `${card} py-3.5` }, /* @__PURE__ */ createElement3(Address, { address, onChanged: () => void load() }), /* @__PURE__ */ createElement3(ConnectedApps, { apps, onRevoke: (app) => void revoke(app) }));
}
export {
  REMOTE_ACCESS_DOCS_URL,
  RemoteAccessSection
};
