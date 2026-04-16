import { c as createLucideIcon, j as jsxRuntimeExports, U as User, B as Button, r as reactExports, u as useNavigate, X, S as Skeleton } from "./index-FN5oqlMM.js";
import { B as Badge } from "./badge-BDIAaNUU.js";
import { I as Input } from "./input-DD1QBaLr.js";
import { C as Card, c as CardContent } from "./card-HiKE-CGO.js";
import { S as StatusBadge, R as Ruler, E as ExternalLink } from "./StatusBadge-CbbxsVC0.js";
import { M as MapPin } from "./map-pin-BSwNQxSH.js";
import { a as useGetAllLands, h as useSearchLands } from "./useBackend-vuGcK0AH.js";
import { S as Search } from "./search-B144sLy0.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1", key: "1g98yp" }],
  ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1", key: "6d4xhi" }],
  ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1", key: "nxv5o0" }],
  ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1", key: "1bb6yr" }]
];
const LayoutGrid = createLucideIcon("layout-grid", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode);
const FALLBACK_IMAGE = "/assets/generated/land-hero.dim_1200x600.jpg";
function LandCard({ land, index, onView }) {
  const imgSrc = land.imageUrl || FALLBACK_IMAGE;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      className: "card-elevated overflow-hidden hover:shadow-elevated transition-smooth group",
      "data-ocid": `land.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-44 overflow-hidden bg-muted", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: imgSrc,
              alt: `Land plot at ${land.location}`,
              className: "w-full h-full object-cover group-hover:scale-105 transition-smooth",
              onError: (e) => {
                e.target.src = FALLBACK_IMAGE;
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2 right-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: land.status }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/50 to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "absolute bottom-2 left-3 text-white text-xs font-mono font-medium", children: [
            "#",
            land.id.slice(0, 8)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-sm line-clamp-1 flex-1", children: land.location }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-primary font-bold text-sm whitespace-nowrap", children: [
              "$",
              land.price.toLocaleString()
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-3.5 w-3.5 shrink-0 text-primary/70" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: land.ownerName })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Ruler, { className: "h-3.5 w-3.5 shrink-0 text-accent/70" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                land.area.toLocaleString(),
                " m²"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 min-w-0 col-span-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3.5 w-3.5 shrink-0 text-secondary/80" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "truncate", children: [
                land.latitude.toFixed(4),
                ", ",
                land.longitude.toFixed(4)
              ] })
            ] })
          ] }),
          onView && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              className: "w-full mt-1 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-smooth",
              onClick: () => onView(land.id),
              "data-ocid": `land.view_button.${index}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "h-3.5 w-3.5 mr-1.5" }),
                "View Details"
              ]
            }
          )
        ] })
      ]
    }
  );
}
function LandCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-44 w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-16" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-24" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-20" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-36 col-span-2" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full" })
    ] })
  ] });
}
function EmptyState({
  searchQuery,
  onRegister
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "col-span-full flex flex-col items-center justify-center py-24 gap-4",
      "data-ocid": "lands.empty_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LayoutGrid, { className: "h-8 w-8 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-display font-semibold text-foreground", children: searchQuery ? "No lands found" : "No lands registered yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs", children: searchQuery ? `No results matched "${searchQuery}". Try a different search term.` : "Start building the land registry by registering the first parcel." })
        ] }),
        !searchQuery && /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { onClick: onRegister, "data-ocid": "lands.empty_register_button", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-2" }),
          "Register Land"
        ] })
      ]
    }
  );
}
function LandsPage() {
  const [searchInput, setSearchInput] = reactExports.useState("");
  const [activeQuery, setActiveQuery] = reactExports.useState("");
  const navigate = useNavigate();
  const { data: allLands = [], isLoading: loadingAll } = useGetAllLands();
  const { data: searchResults = [], isFetching: searchFetching } = useSearchLands(activeQuery);
  const isSearching = activeQuery.trim().length > 0;
  const lands = isSearching ? searchResults : allLands;
  const isLoading = isSearching ? searchFetching : loadingAll;
  function handleSearch(e) {
    e.preventDefault();
    setActiveQuery(searchInput.trim());
  }
  function clearSearch() {
    setSearchInput("");
    setActiveQuery("");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", "data-ocid": "lands.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Land Registry" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Browse and manage registered land parcels" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Badge,
          {
            variant: "outline",
            className: "text-xs border-border text-muted-foreground",
            children: [
              lands.length,
              " ",
              lands.length === 1 ? "parcel" : "parcels"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: () => navigate({ to: "/lands/register" }),
            size: "sm",
            "data-ocid": "lands.register_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1.5" }),
              "Register Land"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSearch, className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 max-w-md", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            className: "pl-9 pr-9",
            placeholder: "Search by ID, location, or owner…",
            value: searchInput,
            onChange: (e) => setSearchInput(e.target.value),
            "data-ocid": "lands.search_input"
          }
        ),
        searchInput && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: clearSearch,
            className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors",
            "aria-label": "Clear search",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" })
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          variant: "outline",
          size: "sm",
          "data-ocid": "lands.search_submit",
          children: "Search"
        }
      ),
      isSearching && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "ghost",
          size: "sm",
          onClick: clearSearch,
          "data-ocid": "lands.clear_search",
          children: "Clear"
        }
      )
    ] }),
    isSearching && !searchFetching && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground -mt-2", children: [
      "Results for",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium text-foreground", children: [
        '"',
        activeQuery,
        '"'
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
        "data-ocid": "lands.list",
        children: isLoading ? Array.from({ length: 6 }, (_, i) => `skel-${i}`).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(LandCardSkeleton, {}, k)) : lands.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          EmptyState,
          {
            searchQuery: activeQuery,
            onRegister: () => navigate({ to: "/lands/register" })
          }
        ) : lands.map((land, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          LandCard,
          {
            land,
            index: i + 1,
            onView: (id) => navigate({ to: "/lands/$landId", params: { landId: id } })
          },
          land.id
        ))
      }
    )
  ] });
}
export {
  LandsPage as default
};
