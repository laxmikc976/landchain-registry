import { c as createLucideIcon, u as useNavigate, f as useAuth, A as Activity, j as jsxRuntimeExports, g as ArrowRightLeft, B as Button, S as Skeleton, C as ChevronRight } from "./index-FN5oqlMM.js";
import { B as Badge } from "./badge-BDIAaNUU.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-HiKE-CGO.js";
import { a as useGetAllLands, u as useGetBlockchainStatus, b as useGetBlocks, c as useGetTransactionHistory, d as useGetUserRole, U as UserRole } from "./useBackend-vuGcK0AH.js";
import { B as Building2 } from "./building-2-DuEq2bRT.js";
import { L as Layers } from "./layers-DJcEWi0T.js";
import { m as motion } from "./proxy-BcM1UM88.js";
import { S as Search } from "./search-B144sLy0.js";
import { S as Shield } from "./shield-HMspRbUz.js";
import { R as RefreshCw } from "./refresh-cw-CxUYYLt8.js";
import { H as Hash } from "./hash-DbEONlHS.js";
import { C as CircleCheck } from "./circle-check-CXe7uJfR.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode);
function truncatePrincipal(p) {
  if (p.length <= 20) return p;
  return `${p.slice(0, 10)}…${p.slice(-6)}`;
}
function roleBadgeVariant(role) {
  if (role === "Admin") return "destructive";
  return "secondary";
}
function timeSince(ts) {
  const seconds = Math.floor((Date.now() - Number(ts) / 1e6) / 1e3);
  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}
const FEATURES = [
  {
    label: "Register Land",
    description: "Add a new land parcel to the blockchain registry",
    path: "/lands/register",
    icon: Building2,
    accent: "from-primary/20 to-primary/5 border-primary/20",
    iconClass: "bg-primary/15 text-primary"
  },
  {
    label: "Transfer Ownership",
    description: "Securely transfer land titles to new owners",
    path: "/transfer",
    icon: ArrowRightLeft,
    accent: "from-accent/20 to-accent/5 border-accent/20",
    iconClass: "bg-accent/15 text-accent"
  },
  {
    label: "Search Lands",
    description: "Find and verify land records by ID or owner",
    path: "/lands",
    icon: Search,
    accent: "from-secondary/20 to-secondary/5 border-secondary/20",
    iconClass: "bg-secondary/15 text-secondary"
  },
  {
    label: "Block Viewer",
    description: "Inspect individual blockchain blocks and data",
    path: "/blocks",
    icon: Layers,
    accent: "from-primary/15 to-primary/5 border-primary/15",
    iconClass: "bg-primary/10 text-primary"
  },
  {
    label: "Chain Status",
    description: "Monitor blockchain health and network metrics",
    path: "/status",
    icon: Activity,
    accent: "from-emerald-500/15 to-emerald-500/5 border-emerald-500/20",
    iconClass: "bg-emerald-100 text-emerald-600"
  },
  {
    label: "Permissions",
    description: "Grant or revoke access to land records",
    path: "/permissions",
    icon: Shield,
    accent: "from-accent/15 to-accent/5 border-accent/15",
    iconClass: "bg-accent/10 text-accent"
  }
];
function StatCard({
  label,
  value,
  icon: Icon,
  colorClass,
  isLoading,
  index
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 18 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.07, duration: 0.35 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Card,
        {
          className: "card-elevated hover:shadow-md transition-smooth",
          "data-ocid": `dashboard.stat.${index + 1}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wide", children: label }),
              isLoading || value === null ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-16" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-bold text-foreground font-display leading-none", children: typeof value === "number" ? value.toLocaleString() : value })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${colorClass}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5" })
              }
            )
          ] }) })
        }
      )
    }
  );
}
function FeatureCard({
  feature,
  index,
  onClick
}) {
  const Icon = feature.icon;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.94 },
      animate: { opacity: 1, scale: 1 },
      transition: { delay: index * 0.06, duration: 0.3 },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick,
          className: `w-full text-left rounded-xl border bg-gradient-to-br p-4 ${feature.accent} hover:shadow-md hover:scale-[1.02] transition-smooth group`,
          "data-ocid": `dashboard.feature.${index + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: `h-10 w-10 rounded-lg flex items-center justify-center mb-3 ${feature.iconClass}`,
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm mb-1", children: feature.label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2 leading-relaxed", children: feature.description }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-smooth", children: [
              "Open ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-3 w-3" })
            ] })
          ]
        }
      )
    }
  );
}
function DashboardPage() {
  const navigate = useNavigate();
  const { principal } = useAuth();
  const {
    data: lands,
    isLoading: landsLoading,
    refetch: refetchLands
  } = useGetAllLands();
  const { data: chainStatus, isLoading: chainLoading } = useGetBlockchainStatus();
  const { data: blocks, isLoading: blocksLoading } = useGetBlocks();
  const {
    data: transactions,
    isLoading: txLoading,
    refetch: refetchTx
  } = useGetTransactionHistory();
  const principalId = principal ? { toString: () => principal } : void 0;
  const { data: userRole } = useGetUserRole(
    principalId
  );
  const roleLabel = userRole === UserRole.Admin ? "Admin" : userRole === UserRole.User ? "User" : "User";
  const networkStatus = (chainStatus == null ? void 0 : chainStatus.isValid) ? "Online" : "Degraded";
  const STATS = [
    {
      label: "Total Lands",
      value: landsLoading ? null : (lands == null ? void 0 : lands.length) ?? 0,
      icon: Building2,
      colorClass: "bg-primary/10 text-primary"
    },
    {
      label: "Blockchain Blocks",
      value: blocksLoading ? null : (blocks == null ? void 0 : blocks.length) ?? Number((chainStatus == null ? void 0 : chainStatus.totalBlocks) ?? 0),
      icon: Layers,
      colorClass: "bg-accent/10 text-accent"
    },
    {
      label: "Transactions",
      value: txLoading ? null : (transactions == null ? void 0 : transactions.length) ?? 0,
      icon: TrendingUp,
      colorClass: "bg-secondary/10 text-secondary"
    },
    {
      label: "Network Status",
      value: chainLoading ? null : networkStatus,
      icon: Activity,
      colorClass: (chainStatus == null ? void 0 : chainStatus.isValid) ? "bg-emerald-100 text-emerald-600" : "bg-destructive/10 text-destructive"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-6 space-y-8", "data-ocid": "dashboard.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        className: "flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3",
        initial: { opacity: 0, y: -10 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl lg:text-3xl text-foreground", children: "Dashboard" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Overview of your land registry blockchain" })
          ] }),
          principal && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 flex-wrap",
              "data-ocid": "dashboard.user_info",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: roleBadgeVariant(roleLabel), className: "text-xs", children: roleLabel }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "code",
                  {
                    className: "text-xs bg-muted/60 border border-border rounded-md px-2.5 py-1 font-mono text-muted-foreground truncate max-w-[180px] sm:max-w-none",
                    title: principal,
                    children: truncatePrincipal(principal)
                  }
                )
              ]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "dashboard.stats.section", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: STATS.map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      StatCard,
      {
        ...stat,
        isLoading: chainLoading && landsLoading,
        index: i
      },
      stat.label
    )) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "dashboard.features.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-lg", children: "Features" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3", children: FEATURES.map((feature, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        FeatureCard,
        {
          feature,
          index: i,
          onClick: () => navigate({ to: feature.path })
        },
        feature.path
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "dashboard.activity.section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-lg", children: "Recent Activity" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "sm",
              onClick: () => {
                refetchTx();
                refetchLands();
              },
              className: "h-8 w-8 p-0",
              "aria-label": "Refresh activity",
              "data-ocid": "dashboard.refresh_button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { className: "h-3.5 w-3.5" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => navigate({ to: "/blocks" }),
              "data-ocid": "dashboard.view_blocks_button",
              children: "View Blocks"
            }
          )
        ] })
      ] }),
      txLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "space-y-2.5",
          "data-ocid": "dashboard.activity.loading_state",
          children: [1, 2, 3, 4, 5].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full rounded-xl" }, n))
        }
      ) : transactions && transactions.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2.5", children: transactions.slice(0, 5).map((tx, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          className: "card-elevated rounded-xl px-4 py-3 flex items-center gap-3 hover:border-primary/20 transition-smooth",
          initial: { opacity: 0, x: -12 },
          animate: { opacity: 1, x: 0 },
          transition: { delay: i * 0.06 },
          "data-ocid": `dashboard.transaction.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { className: "h-4 w-4 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground truncate", children: [
                "Land #",
                tx.landId.slice(0, 14)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-mono", children: [
                "Block #",
                tx.blockIndex.toString(),
                " ·",
                " ",
                tx.blockHash.slice(0, 12),
                "…"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1 shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-xs px-2 py-0.5 rounded-full font-medium ${tx.status === "Confirmed" ? "bg-emerald-100 text-emerald-700" : tx.status === "Pending" ? "bg-amber-100 text-amber-700" : "bg-destructive/10 text-destructive"}`,
                  children: tx.status
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: timeSince(tx.transactionDate) })
            ] })
          ]
        },
        tx.id
      )) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "card-elevated rounded-xl py-14 flex flex-col items-center justify-center text-center",
          "data-ocid": "dashboard.activity.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-full bg-muted/60 flex items-center justify-center mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRightLeft, { className: "h-5 w-5 text-muted-foreground/60" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground text-sm", children: "No transactions yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-1", children: "Register a land parcel to get started" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                size: "sm",
                className: "mt-4",
                onClick: () => navigate({ to: "/lands/register" }),
                "data-ocid": "dashboard.activity.register_land_button",
                children: "Register Land"
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { "data-ocid": "dashboard.chain_summary.section", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", "data-ocid": "dashboard.chain_status.card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-2 pt-4 px-5", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2 text-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { className: "h-4 w-4 text-accent" }),
        "Blockchain Health",
        chainStatus && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: `ml-auto flex items-center gap-1.5 text-xs font-medium ${chainStatus.isValid ? "text-emerald-600" : "text-destructive"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `h-2 w-2 rounded-full ${chainStatus.isValid ? "bg-emerald-500 animate-pulse" : "bg-destructive"}`
                }
              ),
              chainStatus.isValid ? "Healthy" : "Error"
            ]
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "px-5 pb-5", children: chainLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: [1, 2, 3, 4].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10" }, n)) }) : chainStatus ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "Total Blocks" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-lg", children: Number(chainStatus.totalBlocks) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "Pending Txns" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-lg", children: Number(chainStatus.pendingTransactions) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "Chain Valid" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: `font-bold text-lg flex items-center gap-1.5 ${chainStatus.isValid ? "text-emerald-600" : "text-destructive"}`,
              children: chainStatus.isValid ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" }),
                " Valid"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: "✗ Invalid" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs", children: "Last Block Hash" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-mono text-foreground text-xs truncate", children: chainStatus.lastBlockHash ? `${chainStatus.lastBlockHash.slice(0, 20)}…` : "—" })
        ] })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-muted-foreground text-sm",
          "data-ocid": "dashboard.chain_status.error_state",
          children: "Unable to load chain status"
        }
      ) })
    ] }) })
  ] });
}
export {
  DashboardPage as default
};
