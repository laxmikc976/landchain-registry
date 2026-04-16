import { c as createLucideIcon, j as jsxRuntimeExports, a as cn } from "./index-FN5oqlMM.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",
      key: "icamh8"
    }
  ],
  ["path", { d: "m14.5 12.5 2-2", key: "inckbg" }],
  ["path", { d: "m11.5 9.5 2-2", key: "fmmyf7" }],
  ["path", { d: "m8.5 6.5 2-2", key: "vc6u1g" }],
  ["path", { d: "m17.5 15.5 2-2", key: "wo5hmg" }]
];
const Ruler = createLucideIcon("ruler", __iconNode);
const statusConfig = {
  Active: {
    label: "Active",
    classes: "bg-emerald-100 text-emerald-700 border border-emerald-200"
  },
  Pending: {
    label: "Pending",
    classes: "bg-amber-100 text-amber-700 border border-amber-200"
  },
  Transferred: {
    label: "Transferred",
    classes: "bg-primary/10 text-primary border border-primary/20"
  },
  Disputed: {
    label: "Disputed",
    classes: "bg-destructive/10 text-destructive border border-destructive/20"
  },
  Confirmed: {
    label: "Confirmed",
    classes: "bg-emerald-100 text-emerald-700 border border-emerald-200"
  },
  Rejected: {
    label: "Rejected",
    classes: "bg-destructive/10 text-destructive border border-destructive/20"
  }
};
function StatusBadge({ status, className }) {
  const config = statusConfig[status] ?? {
    label: status,
    classes: "bg-muted text-muted-foreground border border-border"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide",
        config.classes,
        className
      ),
      "data-ocid": "status_badge",
      children: config.label
    }
  );
}
export {
  ExternalLink as E,
  Ruler as R,
  StatusBadge as S
};
