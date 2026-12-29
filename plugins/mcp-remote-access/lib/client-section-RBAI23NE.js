// src/section.tsx
import { createElement as createElement3, useCallback, useEffect, useState } from "react";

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

// ../../app/node_modules/lucide-react/dist/esm/icons/book-open.js
var BookOpen = createLucideIcon("BookOpen", [
  ["path", { d: "M12 7v14", key: "1akyts" }],
  [
    "path",
    {
      d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
      key: "ruj8y"
    }
  ]
]);

// ../../app/node_modules/lucide-react/dist/esm/icons/chevron-down.js
var ChevronDown = createLucideIcon("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);

// ../../app/node_modules/lucide-react/dist/esm/icons/chevron-right.js
var ChevronRight = createLucideIcon("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);

// ../../app/node_modules/lucide-react/dist/esm/icons/laptop.js
var Laptop = createLucideIcon("Laptop", [
  [
    "path",
    {
      d: "M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16",
      key: "tarvll"
    }
  ]
]);

// ../../app/node_modules/lucide-react/dist/esm/icons/trash-2.js
var Trash2 = createLucideIcon("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);

// src/section.tsx
import { Button, confirmAction, formatRelativeTime, t, useMcpTab } from "@timon/ui";
import { BRAND, CopyField, copyToClipboard, MakeReachable, Tabs, TabsContent, TabsList, TabsTrigger, toast } from "@timon/system";

// src/api.ts
var BASE = "/api/ui/remote-access";
function isRecord(v) {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}
function readAddress(body) {
  if (!isRecord(body) || typeof body.localUrl !== "string") return null;
  const source = body.source === "tailnet" || body.source === "public" ? body.source : null;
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

// src/section.tsx
var REMOTE_ACCESS_DOCS_URL = `https://docs.${BRAND.domain}/usage/connect-ai-tools`;
var HOW_TO_TABS = ["customConnector", "developerMode", "other"];
async function copy(text) {
  if (await copyToClipboard(text)) toast.success(t("remoteAccess.copied"));
  else toast.error(t("remoteAccess.copyFailed"));
}
function Ways({ address }) {
  const link = "h-7 gap-1.5 px-2 text-[12.5px] text-muted-foreground";
  return /* @__PURE__ */ createElement3("div", { className: "flex flex-wrap items-center gap-1" }, /* @__PURE__ */ createElement3(Button, { type: "button", variant: "ghost", size: "sm", className: link, onClick: () => void copy(address.localUrl) }, /* @__PURE__ */ createElement3(Laptop, { "aria-hidden": true, className: "size-3.5" }), t("remoteAccess.copyLocal")), /* @__PURE__ */ createElement3(Button, { asChild: true, variant: "ghost", size: "sm", className: link }, /* @__PURE__ */ createElement3("a", { href: REMOTE_ACCESS_DOCS_URL, target: "_blank", rel: "noopener noreferrer" }, /* @__PURE__ */ createElement3(BookOpen, { "aria-hidden": true, className: "size-3.5" }), t("remoteAccess.guide"))));
}
function statusLine(address) {
  return address.source === "tailnet" ? t("remoteAccess.status.tailnet") : t("remoteAccess.status.public");
}
function NotReachable({ address, onPublished }) {
  const [publishing, setPublishing] = useState(false);
  return /* @__PURE__ */ createElement3("div", { className: "flex flex-col gap-3" }, /* @__PURE__ */ createElement3("div", { className: "flex flex-wrap items-center gap-3" }, /* @__PURE__ */ createElement3("div", { className: "min-w-0 flex-1 basis-56" }, /* @__PURE__ */ createElement3("p", { className: "m-0 text-[13.5px] font-medium" }, t("remoteAccess.notReachable.title")), /* @__PURE__ */ createElement3("p", { className: "m-0 mt-0.5 text-[12.5px] text-muted-foreground" }, t("remoteAccess.notReachable.status"))), address.canPublish && !publishing && /* @__PURE__ */ createElement3(Button, { type: "button", size: "sm", onClick: () => setPublishing(true) }, t("remoteAccess.notReachable.publish"))), publishing && /* @__PURE__ */ createElement3(MakeReachable, { onAddress: onPublished }));
}
function HowTo() {
  const [open, setOpen] = useState(false);
  const Chevron = open ? ChevronDown : ChevronRight;
  return /* @__PURE__ */ createElement3("div", null, /* @__PURE__ */ createElement3(Button, { type: "button", variant: "ghost", size: "sm", className: "h-7 gap-1 px-2 text-[12.5px] text-muted-foreground", "aria-expanded": open, onClick: () => setOpen((v) => !v) }, /* @__PURE__ */ createElement3(Chevron, { "aria-hidden": true, className: "size-3.5" }), t("remoteAccess.howTo.toggle")), open ? /* @__PURE__ */ createElement3(Tabs, { defaultValue: HOW_TO_TABS[0], className: "mt-1" }, /* @__PURE__ */ createElement3(TabsList, { className: "h-auto max-w-full flex-wrap" }, HOW_TO_TABS.map((tab) => /* @__PURE__ */ createElement3(TabsTrigger, { key: tab, value: tab }, t(`remoteAccess.howTo.tabs.${tab}`)))), HOW_TO_TABS.map((tab) => /* @__PURE__ */ createElement3(TabsContent, { key: tab, value: tab, className: "mt-2" }, /* @__PURE__ */ createElement3("p", { className: "m-0 max-w-[760px] text-[13px] text-muted-foreground" }, t(`remoteAccess.howTo.steps.${tab}`))))) : null);
}
function appStatus(app) {
  const when = formatRelativeTime(app.lastUsedAt ?? app.createdAt);
  const used = app.lastUsedAt === null ? t("remoteAccess.apps.approved", { when }) : t("remoteAccess.apps.lastUsed", { when });
  return app.redirectHost ? `${app.redirectHost} · ${used}` : used;
}
function ConnectedApps({ apps, onRevoke }) {
  if (apps.length === 0) return null;
  return /* @__PURE__ */ createElement3("section", { "aria-label": t("remoteAccess.apps.title") }, /* @__PURE__ */ createElement3("h3", { className: "m-0 mb-1 text-[13px] font-medium text-muted-foreground" }, t("remoteAccess.apps.title")), /* @__PURE__ */ createElement3("ul", { className: "m-0 flex list-none flex-col gap-0.5 p-0" }, apps.map((app) => /* @__PURE__ */ createElement3("li", { key: app.id, className: "flex min-w-0 items-center gap-3 rounded-xl py-1.5" }, /* @__PURE__ */ createElement3("div", { className: "min-w-0 flex-1" }, /* @__PURE__ */ createElement3("span", { className: "block truncate text-[13.5px] font-medium" }, app.clientName), /* @__PURE__ */ createElement3("span", { className: "block truncate text-[12.5px] text-muted-foreground" }, appStatus(app))), /* @__PURE__ */ createElement3(
    Button,
    {
      type: "button",
      size: "icon",
      variant: "ghost",
      className: "h-8 w-8 shrink-0",
      title: t("remoteAccess.apps.revoke"),
      "aria-label": t("remoteAccess.apps.revokeNamed", { name: app.clientName }),
      onClick: () => onRevoke(app)
    },
    /* @__PURE__ */ createElement3(Trash2, { "aria-hidden": true, className: "size-4" })
  )))));
}
function RemoteAccessSection() {
  const tab = useMcpTab();
  const [address, setAddress] = useState(void 0);
  const [apps, setApps] = useState([]);
  const load = useCallback(async () => {
    const [next, list] = await Promise.all([fetchRemoteAccess(), fetchConnectedApps()]);
    setAddress(next);
    if (list) setApps(list);
  }, []);
  useEffect(() => {
    void load();
  }, [load]);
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
  if (!address || tab?.category || tab?.connectedOnly || tab?.query) return null;
  return /* @__PURE__ */ createElement3("section", { "aria-labelledby": "mcp-remote-access", className: "mb-8" }, /* @__PURE__ */ createElement3(
    "h2",
    {
      id: "mcp-remote-access",
      "data-toc": t("remoteAccess.title"),
      className: "m-0 mb-3 text-[18px] font-semibold -tracking-[0.01em]"
    },
    t("remoteAccess.title")
  ), /* @__PURE__ */ createElement3("div", { className: "flex flex-col gap-3 rounded-[20px] bg-card p-4" }, address.url ? /* @__PURE__ */ createElement3("div", null, /* @__PURE__ */ createElement3(CopyField, { value: address.url, label: t("remoteAccess.addressLabel"), code: true }), /* @__PURE__ */ createElement3("p", { className: "m-0 mt-1.5 text-[12.5px] text-muted-foreground" }, statusLine(address))) : /* @__PURE__ */ createElement3(NotReachable, { address, onPublished: () => void load() }), /* @__PURE__ */ createElement3("div", { className: "-ml-2 flex flex-wrap items-center justify-between gap-2" }, /* @__PURE__ */ createElement3(HowTo, null), /* @__PURE__ */ createElement3(Ways, { address })), /* @__PURE__ */ createElement3(ConnectedApps, { apps, onRevoke: (app) => void revoke(app) })));
}
export {
  REMOTE_ACCESS_DOCS_URL,
  RemoteAccessSection
};
