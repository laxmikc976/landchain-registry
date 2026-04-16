import { c as createLucideIcon, j as jsxRuntimeExports, a as cn, u as useNavigate, B as Button, h as ue } from "./index-FN5oqlMM.js";
import { C as Card, a as CardHeader, b as CardTitle, c as CardContent } from "./card-HiKE-CGO.js";
import { I as Input } from "./input-DD1QBaLr.js";
import { L as Label } from "./label-BCbYaSAb.js";
import { u as useForm } from "./index.esm-t8LyVL3e.js";
import { e as useRegisterLand } from "./useBackend-vuGcK0AH.js";
import { A as ArrowLeft, D as DollarSign } from "./dollar-sign-CH6Vems1.js";
import { F as FileText } from "./file-text-Ct-LCR94.js";
import { M as MapPin } from "./map-pin-BSwNQxSH.js";
import "./index-B2j1HHSn.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode);
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
function FieldError({ message }) {
  if (!message) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "p",
    {
      className: "text-xs text-destructive mt-1",
      "data-ocid": "register.field_error",
      children: message
    }
  );
}
function RegisterLandPage() {
  var _a, _b, _c, _d, _e, _f, _g;
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useRegisterLand();
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      latitude: "0",
      longitude: "0",
      imageUrl: "",
      documentUrl: "",
      description: ""
    }
  });
  async function onSubmit(values) {
    const input = {
      id: values.id.trim(),
      ownerName: values.ownerName.trim(),
      location: values.location.trim(),
      area: Number.parseFloat(values.area),
      price: Number.parseFloat(values.price),
      latitude: Number.parseFloat(values.latitude),
      longitude: Number.parseFloat(values.longitude),
      imageUrl: values.imageUrl.trim(),
      documentUrl: values.documentUrl.trim()
    };
    try {
      const result = await mutateAsync(input);
      if (result.__kind__ === "ok") {
        ue.success("Land registered on blockchain!", {
          description: `Parcel #${values.id} has been immutably recorded.`
        });
        navigate({
          to: "/lands/$landId",
          params: { landId: values.id.trim() }
        });
      } else {
        const err = result.err;
        const msg = err.__kind__ === "InvalidInput" ? err.InvalidInput : err.__kind__ === "AlreadyExists" ? "A land record with this ID already exists." : err.__kind__ === "Unauthorized" ? "You are not authorized to register land." : "Registration failed. Please try again.";
        ue.error(msg);
      }
    } catch {
      ue.error("Something went wrong. Please try again.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto space-y-6", "data-ocid": "register_land.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          variant: "ghost",
          size: "icon",
          onClick: () => navigate({ to: "/lands" }),
          "data-ocid": "register_land.back_button",
          "aria-label": "Go back",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Register Land" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Add a new land parcel to the blockchain registry" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "form",
      {
        onSubmit: handleSubmit(onSubmit),
        className: "space-y-5",
        "data-ocid": "register_land.form",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4 text-primary" }),
              "Land Identity"
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "id", children: "Land ID *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "id",
                    placeholder: "e.g. LAND-2024-001",
                    ...register("id", {
                      required: "Land ID is required",
                      pattern: {
                        value: /^[A-Za-z0-9_-]+$/,
                        message: "Only letters, numbers, hyphens, underscores"
                      }
                    }),
                    "data-ocid": "register_land.id_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { message: (_a = errors.id) == null ? void 0 : _a.message })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ownerName", children: "Owner Name *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "ownerName",
                    placeholder: "Full legal name",
                    ...register("ownerName", {
                      required: "Owner name is required"
                    }),
                    "data-ocid": "register_land.owner_name_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { message: (_b = errors.ownerName) == null ? void 0 : _b.message })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 sm:col-span-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "location", children: "Location / Address *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "location",
                    placeholder: "e.g. Plot 42, Nairobi North, Block C",
                    ...register("location", { required: "Location is required" }),
                    "data-ocid": "register_land.location_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { message: (_c = errors.location) == null ? void 0 : _c.message })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-sm font-semibold flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-accent" }),
              "Parcel Details"
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "area", children: "Area (hectares) *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "area",
                    type: "number",
                    step: "0.001",
                    min: "0",
                    placeholder: "0.00",
                    ...register("area", {
                      required: "Area is required",
                      min: { value: 1e-3, message: "Must be greater than 0" }
                    }),
                    "data-ocid": "register_land.area_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { message: (_d = errors.area) == null ? void 0 : _d.message })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "price", children: "Price (USD) *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "price",
                      type: "number",
                      step: "1",
                      min: "0",
                      placeholder: "250000",
                      className: "pl-7",
                      ...register("price", {
                        required: "Price is required",
                        min: { value: 0, message: "Cannot be negative" }
                      }),
                      "data-ocid": "register_land.price_input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { message: (_e = errors.price) == null ? void 0 : _e.message })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "latitude", children: "Latitude *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "latitude",
                    type: "number",
                    step: "0.000001",
                    placeholder: "-1.286389",
                    ...register("latitude", {
                      required: "Latitude is required",
                      min: { value: -90, message: "Between -90 and 90" },
                      max: { value: 90, message: "Between -90 and 90" }
                    }),
                    "data-ocid": "register_land.latitude_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { message: (_f = errors.latitude) == null ? void 0 : _f.message })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "longitude", children: "Longitude *" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "longitude",
                    type: "number",
                    step: "0.000001",
                    placeholder: "36.817223",
                    ...register("longitude", {
                      required: "Longitude is required",
                      min: { value: -180, message: "Between -180 and 180" },
                      max: { value: 180, message: "Between -180 and 180" }
                    }),
                    "data-ocid": "register_land.longitude_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { message: (_g = errors.longitude) == null ? void 0 : _g.message })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-elevated", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-sm font-semibold", children: "Documents & Media" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "imageUrl", children: "Cover Image URL (optional)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "imageUrl",
                    type: "url",
                    placeholder: "https://example.com/land-photo.jpg",
                    ...register("imageUrl"),
                    "data-ocid": "register_land.image_url_input"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Leave blank to use a generated placeholder" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "documentUrl", children: "Title Deed / Document URL (optional)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "documentUrl",
                    type: "url",
                    placeholder: "https://example.com/title-deed.pdf",
                    ...register("documentUrl"),
                    "data-ocid": "register_land.document_url_input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "description", children: "Description (optional)" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "description",
                    placeholder: "Additional details about this land parcel…",
                    rows: 3,
                    ...register("description"),
                    "data-ocid": "register_land.description_input"
                  }
                )
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 sm:justify-end pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                onClick: () => navigate({ to: "/lands" }),
                disabled: isPending,
                "data-ocid": "register_land.cancel_button",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                disabled: isPending,
                className: "sm:min-w-36",
                "data-ocid": "register_land.submit_button",
                children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }),
                  "Registering…"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4 mr-2" }),
                  "Register Land"
                ] })
              }
            )
          ] })
        ]
      }
    )
  ] });
}
export {
  RegisterLandPage as default
};
