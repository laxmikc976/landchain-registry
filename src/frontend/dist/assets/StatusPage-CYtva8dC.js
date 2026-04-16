import { A as Activity, j as jsxRuntimeExports, B as Button, S as Skeleton } from "./index-FN5oqlMM.js";
import { B as Badge } from "./badge-BDIAaNUU.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-HiKE-CGO.js";
import { u as useGetBlockchainStatus } from "./useBackend-vuGcK0AH.js";
import { L as Layers } from "./layers-DJcEWi0T.js";
import { C as Clock } from "./clock-Bx18s3Og.js";
import { C as CircleCheck } from "./circle-check-CXe7uJfR.js";
import { C as CircleX } from "./circle-x-BI0mhq3Q.js";
import { m as motion } from "./proxy-BcM1UM88.js";
import { R as RefreshCw } from "./refresh-cw-CxUYYLt8.js";
import { T as TriangleAlert } from "./triangle-alert-D52bFW43.js";
import { H as Hash } from "./hash-DbEONlHS.js";
import { S as Shield } from "./shield-HMspRbUz.js";
function StatusPage() {
  const {
    data: status,
    isLoading,
    dataUpdatedAt,
    refetch,
    isRefetching
  } = useGetBlockchainStatus();
  const lastUpdated = dataUpdatedAt ? new Date(dataUpdatedAt).toLocaleTimeString() : "—";
  const isValid = (status == null ? void 0 : status.isValid) ?? false;
  const totalBlocks = status ? Number(status.totalBlocks) : 0;
  const pendingTx = status ? Number(status.pendingTransactions) : 0;
  const METRICS = status ? [
    {
      label: "Total Blocks",
      value: totalBlocks.toLocaleString(),
      subtext: "blocks in chain",
      icon: Layers,
      colorClass: "bg-primary/10 text-primary",
      bgClass: "from-primary/8 to-primary/3 border-primary/15"
    },
    {
      label: "Pending Transactions",
      value: pendingTx.toLocaleString(),
      subtext: pendingTx === 1 ? "awaiting confirmation" : "awaiting confirmations",
      icon: Clock,
      colorClass: pendingTx > 0 ? "bg-amber-100 text-amber-600" : "bg-emerald-100 text-emerald-600",
      bgClass: pendingTx > 0 ? "from-amber-500/10 to-amber-500/3 border-amber-500/15" : "from-emerald-500/10 to-emerald-500/3 border-emerald-500/15"
    },
    {
      label: "Chain Integrity",
      value: isValid ? "Valid" : "Invalid",
      subtext: isValid ? "all blocks verified" : "integrity error",
      icon: isValid ? CircleCheck : CircleX,
      colorClass: isValid ? "bg-emerald-100 text-emerald-600" : "bg-destructive/10 text-destructive",
      bgClass: isValid ? "from-emerald-500/10 to-emerald-500/3 border-emerald-500/15" : "from-destructive/10 to-destructive/3 border-destructive/15"
    },
    {
      label: "Network Status",
      value: isValid ? "Online" : "Degraded",
      subtext: isValid ? "fully operational" : "requires attention",
      icon: Activity,
      colorClass: isValid ? "bg-emerald-100 text-emerald-600" : "bg-amber-100 text-amber-600",
      bgClass: isValid ? "from-emerald-500/8 to-emerald-500/3 border-emerald-500/15" : "from-amber-500/10 to-amber-500/3 border-amber-500/15"
    }
  ] : [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-6 space-y-8", "data-ocid": "status.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        className: "flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4",
        initial: { opacity: 0, y: -10 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl lg:text-3xl text-foreground", children: "Blockchain Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Real-time health monitoring of the land registry chain" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
            !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium ${isValid ? "bg-emerald-100 border-emerald-300 text-emerald-700" : "bg-destructive/10 border-destructive/30 text-destructive"}`,
                "data-ocid": "status.network_indicator",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `h-2 w-2 rounded-full ${isValid ? "bg-emerald-500 animate-pulse" : "bg-destructive"}`
                    }
                  ),
                  isValid ? "Network Online" : "Network Degraded"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                variant: "outline",
                size: "sm",
                onClick: () => refetch(),
                disabled: isRefetching,
                "data-ocid": "status.refresh_button",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    RefreshCw,
                    {
                      className: `h-3.5 w-3.5 mr-1.5 ${isRefetching ? "animate-spin" : ""}`
                    }
                  ),
                  "Refresh"
                ]
              }
            )
          ] })
        ]
      }
    ),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
        "data-ocid": "status.loading_state",
        children: [1, 2, 3, 4].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-36 rounded-xl" }, n))
      }
    ) : status ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4", children: METRICS.map((metric, i) => {
      const Icon = metric.icon;
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: i * 0.09, duration: 0.35 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `rounded-xl border bg-gradient-to-br p-5 ${metric.bgClass}`,
              "data-ocid": `status.stat.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wide", children: metric.label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${metric.colorClass}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4.5 w-4.5" })
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-3xl text-foreground leading-none", children: metric.value }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1.5", children: metric.subtext })
              ]
            }
          )
        },
        metric.label
      );
    }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "card-elevated rounded-xl py-14 flex flex-col items-center text-center",
        "data-ocid": "status.error_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-full bg-destructive/10 flex items-center justify-center mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-5 w-5 text-destructive" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: "Unable to load blockchain status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Check your connection and try again" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "mt-4",
              onClick: () => refetch(),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3.5 w-3.5 mr-1.5" }),
                " Retry"
              ]
            }
          )
        ]
      }
    ),
    status && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.38, duration: 0.35 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "status.last_block.card", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3 pt-5 px-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2 text-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { className: "h-4 w-4 text-primary" }),
              "Last Block Hash",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "ml-auto text-xs font-normal",
                  children: "SHA-256"
                }
              )
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "px-5 pb-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "font-mono text-sm text-foreground break-all bg-muted/50 border border-border rounded-lg px-4 py-3 block leading-relaxed", children: status.lastBlockHash || "No blocks in chain yet" }),
              status.lastBlockHash && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-2", children: [
                status.lastBlockHash.length,
                " characters · Hex-encoded"
              ] })
            ] })
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.46, duration: 0.35 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "status.validation.card", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3 pt-5 px-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2 text-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-4 w-4 text-accent" }),
              "Chain Validation"
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "px-5 pb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `flex items-center gap-4 rounded-xl p-4 border ${isValid ? "bg-emerald-50 border-emerald-200" : "bg-destructive/5 border-destructive/20"}`,
                "data-ocid": "status.validation_result",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `h-12 w-12 rounded-full flex items-center justify-center shrink-0 ${isValid ? "bg-emerald-100" : "bg-destructive/10"}`,
                      children: isValid ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-6 w-6 text-emerald-600" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-6 w-6 text-destructive" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: `font-bold text-base ${isValid ? "text-emerald-700" : "text-destructive"}`,
                        children: isValid ? "Chain is Valid" : "Chain Integrity Error"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: isValid ? "All blocks have been verified. The hash chain is intact and no tampering has been detected." : "One or more blocks failed hash verification. Manual inspection required." })
                  ] })
                ]
              }
            ) })
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { delay: 0.54, duration: 0.35 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "status.network.card", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3 pt-5 px-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2 text-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "h-4 w-4 text-accent" }),
              "Network Overview",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs font-normal text-muted-foreground", children: [
                "Last updated ",
                lastUpdated
              ] })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "px-5 pb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-5", children: [
              { label: "Consensus", value: "Proof of Authority" },
              { label: "Storage", value: "Internet Computer" },
              { label: "Hashing Algorithm", value: "SHA-256" },
              { label: "Immutability", value: "Guaranteed" }
            ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: item.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: item.value })
            ] }, item.label)) }) })
          ] })
        }
      )
    ] })
  ] });
}
export {
  StatusPage as default
};
