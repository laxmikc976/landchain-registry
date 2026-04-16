const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-CpuhGDDf.js","assets/index-FN5oqlMM.js","assets/index-DtRfEUx9.css"])))=>i.map(i=>d[i]);
import { c as createLucideIcon, f as useAuth, i as useSearch, r as reactExports, j as jsxRuntimeExports, g as ArrowRightLeft, U as User, B as Button, h as ue, _ as __vitePreload, S as Skeleton, u as useNavigate } from "./index-FN5oqlMM.js";
import { B as Badge } from "./badge-BDIAaNUU.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-HiKE-CGO.js";
import { I as Input } from "./input-DD1QBaLr.js";
import { L as Label } from "./label-BCbYaSAb.js";
import { u as useForm } from "./index.esm-t8LyVL3e.js";
import { f as useTransferOwnership, a as useGetAllLands, g as useGetLandById, c as useGetTransactionHistory, T as TransactionStatus } from "./useBackend-vuGcK0AH.js";
import { M as MapPin } from "./map-pin-BSwNQxSH.js";
import { A as ArrowRight } from "./index-CpuhGDDf.js";
import { C as CircleCheck } from "./circle-check-CXe7uJfR.js";
import { H as Hash } from "./hash-DbEONlHS.js";
import { F as FileText } from "./file-text-Ct-LCR94.js";
import { E as Eye } from "./eye-BuDpp0x8.js";
import { C as Clock } from "./clock-Bx18s3Og.js";
import { C as ChevronDown } from "./chevron-down-Cf0bFwuu.js";
import { C as CircleX } from "./circle-x-BI0mhq3Q.js";
import "./index-B2j1HHSn.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }]
];
const CircleDot = createLucideIcon("circle-dot", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 20v2", key: "1lh1kg" }],
  ["path", { d: "M12 2v2", key: "tus03m" }],
  ["path", { d: "M17 20v2", key: "1rnc9c" }],
  ["path", { d: "M17 2v2", key: "11trls" }],
  ["path", { d: "M2 12h2", key: "1t8f8n" }],
  ["path", { d: "M2 17h2", key: "7oei6x" }],
  ["path", { d: "M2 7h2", key: "asdhe0" }],
  ["path", { d: "M20 12h2", key: "1q8mjw" }],
  ["path", { d: "M20 17h2", key: "1fpfkl" }],
  ["path", { d: "M20 7h2", key: "1o8tra" }],
  ["path", { d: "M7 20v2", key: "4gnj0m" }],
  ["path", { d: "M7 2v2", key: "1i4yhu" }],
  ["rect", { x: "4", y: "4", width: "16", height: "16", rx: "2", key: "1vbyd7" }],
  ["rect", { x: "8", y: "8", width: "8", height: "8", rx: "1", key: "z9xiuo" }]
];
const Cpu = createLucideIcon("cpu", __iconNode);
function formatDate(ts) {
  const ms = Number(ts / 1000000n);
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short"
  }).format(new Date(ms));
}
function truncate(str, n = 14) {
  if (str.length <= n) return str;
  return `${str.slice(0, 6)}…${str.slice(-6)}`;
}
function StatusBadge({ status }) {
  if (status === TransactionStatus.Confirmed) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-emerald-100 text-emerald-700 border-emerald-200 gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3" }),
      "Confirmed"
    ] });
  }
  if (status === TransactionStatus.Pending) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-amber-100 text-amber-700 border-amber-200 gap-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3 w-3" }),
      "Pending"
    ] });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-destructive/10 text-destructive border-destructive/20 gap-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3 w-3" }),
    "Rejected"
  ] });
}
function LandDetailsPanel({ landId }) {
  const { data: land, isLoading } = useGetLandById(landId);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 p-3 rounded-lg bg-muted/40", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-48" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" })
    ] });
  }
  if (!land) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "mt-3 p-3 rounded-lg bg-primary/5 border border-primary/20 space-y-2",
      "data-ocid": "transfer.land_details_panel",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleDot, { className: "h-3.5 w-3.5" }),
          "Land Details"
        ] }),
        land.imageUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: land.imageUrl,
            alt: land.id,
            className: "w-full h-28 object-cover rounded-md border border-border"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-x-4 gap-y-1 text-xs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Location" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium truncate", children: land.location }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Owner" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground font-medium truncate", children: land.ownerName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Area" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-medium", children: [
            land.area.toLocaleString(),
            " m²"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Price" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-foreground font-medium", children: [
            "$",
            land.price.toLocaleString()
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            land.latitude.toFixed(4),
            ", ",
            land.longitude.toFixed(4)
          ] })
        ] })
      ]
    }
  );
}
function ConfirmStep({
  values,
  land,
  onConfirm,
  onBack,
  isPending
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "transfer.confirm_dialog", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-amber-200 bg-amber-50 p-4 dark:bg-amber-950/30 dark:border-amber-800", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2", children: "⚠️ Confirm Ownership Transfer" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-amber-700 dark:text-amber-400 mt-1", children: "This action is permanent and will be recorded on the blockchain. Review the details carefully." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Land ID" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-foreground", children: values.landId })
      ] }),
      land && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Location" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground truncate max-w-[55%] text-right", children: land.location })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border pt-3 space-y-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 p-2 rounded bg-muted/50", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-muted-foreground uppercase tracking-wide mb-1", children: "Current Owner" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-foreground", children: (land == null ? void 0 : land.ownerName) ?? "—" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4 mt-3 text-primary shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 p-2 rounded bg-primary/10 border border-primary/20", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] text-primary uppercase tracking-wide mb-1", children: "New Owner" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium text-foreground", children: values.newOwnerName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] font-mono text-muted-foreground truncate mt-0.5", children: truncate(values.newOwnerPrincipal, 18) })
        ] })
      ] }) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "outline",
          className: "flex-1",
          onClick: onBack,
          disabled: isPending,
          "data-ocid": "transfer.cancel_button",
          children: "Back"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          className: "flex-1 bg-primary text-primary-foreground",
          onClick: onConfirm,
          disabled: isPending,
          "data-ocid": "transfer.confirm_button",
          children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 rounded-full border-2 border-primary-foreground/60 border-t-primary-foreground animate-spin" }),
            "Processing…"
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRightLeft, { className: "h-4 w-4" }),
            "Confirm Transfer"
          ] })
        }
      )
    ] })
  ] });
}
function SuccessBanner({
  data,
  onReset
}) {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "transfer.success_state", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center dark:bg-emerald-950/30 dark:border-emerald-800", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-10 w-10 text-emerald-500 mx-auto mb-2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-lg text-foreground", children: "Transfer Recorded on Blockchain" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
        "Ownership of",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: data.landId }),
        " ",
        "has been successfully transferred to",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: data.toOwnerName }),
        "."
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-block", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Cpu, { className: "h-3.5 w-3.5" }),
        "Blockchain Confirmation"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground flex items-center gap-1 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { className: "h-3.5 w-3.5" }),
            "Block #"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-primary", children: data.blockIndex.toString() })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground flex items-center gap-1 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-3.5 w-3.5" }),
            "Block Hash"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "font-mono text-xs text-foreground break-all text-right max-w-[65%]",
              title: data.blockHash,
              children: data.blockHash
            }
          )
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "outline",
          className: "flex-1",
          onClick: onReset,
          "data-ocid": "transfer.new_transfer_button",
          children: "New Transfer"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          className: "flex-1",
          onClick: () => navigate({ to: "/blocks" }),
          "data-ocid": "transfer.view_block_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { className: "h-4 w-4 mr-1.5" }),
            "View in Block Viewer"
          ]
        }
      )
    ] })
  ] });
}
function TransactionHistorySection() {
  const { data: transactions, isLoading } = useGetTransactionHistory();
  const [showAll, setShowAll] = reactExports.useState(false);
  const displayed = showAll ? transactions ?? [] : (transactions ?? []).slice(0, 8);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": "transfer.history_section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-base text-foreground flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-primary" }),
        "Transaction History"
      ] }),
      transactions && transactions.length > 8 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          className: "text-xs text-primary hover:underline flex items-center gap-1",
          onClick: () => setShowAll((v) => !v),
          "data-ocid": "transfer.history_toggle",
          children: [
            showAll ? "Show less" : `Show all (${transactions.length})`,
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ChevronDown,
              {
                className: `h-3.5 w-3.5 transition-transform ${showAll ? "rotate-180" : ""}`
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-elevated overflow-hidden", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-4 space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }, i)) }) : !transactions || transactions.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "p-8 text-center text-muted-foreground text-sm",
        "data-ocid": "transfer.history.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-8 w-8 mx-auto mb-2 opacity-30" }),
          "No transactions recorded yet."
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:block overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/40", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Land ID" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "From" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "To" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Block #" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wide", children: "Status" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: displayed.map((tx, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "hover:bg-muted/30 transition-colors",
            "data-ocid": `transfer.history.item.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-primary font-semibold", children: tx.landId }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground font-mono", children: truncate(tx.fromOwner.toString()) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground font-mono", children: truncate(tx.toOwner.toString()) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground whitespace-nowrap", children: formatDate(tx.transactionDate) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono text-xs font-semibold text-foreground", children: tx.blockIndex.toString() }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: tx.status }) })
            ]
          },
          tx.id
        )) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden divide-y divide-border", children: displayed.map((tx, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "p-3 space-y-1.5",
          "data-ocid": `transfer.history.item.${i + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs font-semibold text-primary", children: tx.landId }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: tx.status })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: truncate(tx.fromOwner.toString()) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: truncate(tx.toOwner.toString()) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatDate(tx.transactionDate) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-mono", children: [
                "Block #",
                tx.blockIndex.toString()
              ] })
            ] })
          ]
        },
        tx.id
      )) })
    ] }) })
  ] });
}
function TransferPage() {
  const { mutateAsync, isPending } = useTransferOwnership();
  const { data: lands } = useGetAllLands();
  const { identity } = useAuth();
  const search = useSearch({ strict: false });
  const prefilledLandId = (search == null ? void 0 : search.landId) ?? "";
  const [step, setStep] = reactExports.useState("form");
  const [pendingValues, setPendingValues] = reactExports.useState(null);
  const [successData, setSuccessData] = reactExports.useState(null);
  const [selectedLandId, setSelectedLandId] = reactExports.useState(
    prefilledLandId || void 0
  );
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors }
  } = useForm({
    defaultValues: { landId: prefilledLandId }
  });
  const watchedLandId = watch("landId");
  reactExports.useEffect(() => {
    setSelectedLandId(watchedLandId || void 0);
  }, [watchedLandId]);
  reactExports.useEffect(() => {
    if (prefilledLandId) {
      setValue("landId", prefilledLandId);
      setSelectedLandId(prefilledLandId);
    }
  }, [prefilledLandId, setValue]);
  const selectedLandRecord = lands == null ? void 0 : lands.find((l) => l.id === selectedLandId);
  const onFormSubmit = (values) => {
    setPendingValues(values);
    setStep("confirm");
  };
  const onConfirm = async () => {
    if (!pendingValues || !identity) {
      ue.error("You must be connected to transfer ownership");
      return;
    }
    let newOwnerId;
    try {
      const { Principal } = await __vitePreload(async () => {
        const { Principal: Principal2 } = await import("./index-CpuhGDDf.js").then((n) => n.i);
        return { Principal: Principal2 };
      }, true ? __vite__mapDeps([0,1,2]) : void 0);
      newOwnerId = Principal.fromText(
        pendingValues.newOwnerPrincipal
      );
    } catch {
      ue.error("Invalid Principal ID format");
      setStep("form");
      return;
    }
    try {
      const result = await mutateAsync({
        landId: pendingValues.landId,
        newOwnerId,
        newOwnerName: pendingValues.newOwnerName
      });
      if (result.__kind__ === "ok") {
        const tx = result.ok;
        setSuccessData({
          blockHash: tx.blockHash,
          blockIndex: tx.blockIndex,
          landId: tx.landId,
          toOwnerName: pendingValues.newOwnerName
        });
        setStep("success");
        ue.success("Ownership transfer recorded on blockchain!");
      } else {
        const err = result.err;
        const msg = err.__kind__ === "NotFound" ? "Land not found" : err.__kind__ === "Unauthorized" ? "You are not authorized to transfer this land" : err.__kind__ === "InvalidInput" ? err.InvalidInput : err.__kind__ === "BlockchainError" ? `Blockchain error: ${err.BlockchainError}` : "Transfer failed";
        ue.error(msg);
        setStep("form");
      }
    } catch {
      ue.error("An unexpected error occurred");
      setStep("form");
    }
  };
  const handleReset = () => {
    reset({ landId: "" });
    setPendingValues(null);
    setSuccessData(null);
    setSelectedLandId(void 0);
    setStep("form");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 lg:p-6", "data-ocid": "transfer.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display font-bold text-2xl text-foreground flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRightLeft, { className: "h-6 w-6 text-primary" }),
        "Transfer Ownership"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Transfer a land parcel to a new owner — permanently recorded on the blockchain" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        step === "form" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "form",
          {
            onSubmit: handleSubmit(onFormSubmit),
            className: "space-y-5",
            "data-ocid": "transfer.form",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-primary" }),
                  "Land Selection"
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "landId", children: "Land ID *" }),
                  lands && lands.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "select",
                    {
                      id: "landId",
                      className: "mt-1 w-full input-ring bg-background text-foreground text-sm px-3 py-2 rounded-md",
                      ...register("landId", {
                        required: "Please select a land parcel"
                      }),
                      "data-ocid": "transfer.land_select",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select a land parcel…" }),
                        lands.filter((l) => l.status === "Active").map((land) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: land.id, children: [
                          land.id,
                          " — ",
                          land.location
                        ] }, land.id))
                      ]
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "landId",
                      placeholder: "e.g. LAND-2024-001",
                      className: "mt-1 input-ring",
                      ...register("landId", {
                        required: "Land ID is required"
                      }),
                      "data-ocid": "transfer.land_id_input"
                    }
                  ),
                  errors.landId && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-destructive text-xs mt-1",
                      "data-ocid": "transfer.land_id.field_error",
                      children: errors.landId.message
                    }
                  ),
                  selectedLandId && /* @__PURE__ */ jsxRuntimeExports.jsx(LandDetailsPanel, { landId: selectedLandId })
                ] }) })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-4 w-4 text-accent" }),
                  "New Owner Details"
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "newOwnerName", children: "New Owner Full Name *" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "newOwnerName",
                        placeholder: "Full legal name",
                        className: "mt-1 input-ring",
                        ...register("newOwnerName", {
                          required: "Owner name is required",
                          minLength: {
                            value: 2,
                            message: "Name must be at least 2 characters"
                          }
                        }),
                        "data-ocid": "transfer.owner_name_input"
                      }
                    ),
                    errors.newOwnerName && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-destructive text-xs mt-1",
                        "data-ocid": "transfer.owner_name.field_error",
                        children: errors.newOwnerName.message
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "newOwnerPrincipal", children: "New Owner Principal ID *" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "newOwnerPrincipal",
                        placeholder: "aaaaa-aa (Internet Identity Principal)",
                        className: "mt-1 input-ring font-mono text-sm",
                        ...register("newOwnerPrincipal", {
                          required: "Principal ID is required",
                          validate: (v) => {
                            if (!v.includes("-"))
                              return "Enter a valid Principal ID (e.g. aaaaa-aa)";
                            return true;
                          }
                        }),
                        "data-ocid": "transfer.owner_principal_input"
                      }
                    ),
                    errors.newOwnerPrincipal && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-destructive text-xs mt-1",
                        "data-ocid": "transfer.owner_principal.field_error",
                        children: errors.newOwnerPrincipal.message
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1.5", children: "The receiver's Internet Identity principal ID" })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-lg bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-800 dark:bg-amber-950/30 dark:border-amber-800 dark:text-amber-300", children: "⚠️ This action is irreversible. Ownership transfer will be permanently recorded on the blockchain." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  type: "submit",
                  className: "w-full",
                  "data-ocid": "transfer.submit_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRightLeft, { className: "h-4 w-4 mr-2" }),
                    "Review Transfer"
                  ]
                }
              )
            ]
          }
        ),
        step === "confirm" && pendingValues && /* @__PURE__ */ jsxRuntimeExports.jsx(
          ConfirmStep,
          {
            values: pendingValues,
            land: selectedLandRecord,
            onConfirm,
            onBack: () => setStep("form"),
            isPending
          }
        ),
        step === "success" && successData && /* @__PURE__ */ jsxRuntimeExports.jsx(SuccessBanner, { data: successData, onReset: handleReset })
      ] }),
      prefilledLandId && step === "form" && /* @__PURE__ */ jsxRuntimeExports.jsx("aside", { className: "hidden lg:block", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated sticky top-24", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-primary" }),
          "Pre-selected Land"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(LandDetailsPanel, { landId: prefilledLandId }) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 border-t border-border pt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TransactionHistorySection, {}) })
  ] });
}
export {
  TransferPage as default
};
