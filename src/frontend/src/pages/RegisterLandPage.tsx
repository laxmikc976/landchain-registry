import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, DollarSign, FileText, Loader2, MapPin } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { LandInput } from "../backend";
import { useRegisterLand } from "../hooks/useBackend";

type FormValues = {
  id: string;
  ownerName: string;
  location: string;
  area: string;
  price: string;
  latitude: string;
  longitude: string;
  imageUrl: string;
  documentUrl: string;
  description: string;
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p
      className="text-xs text-destructive mt-1"
      data-ocid="register.field_error"
    >
      {message}
    </p>
  );
}

export default function RegisterLandPage() {
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useRegisterLand();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      latitude: "0",
      longitude: "0",
      imageUrl: "",
      documentUrl: "",
      description: "",
    },
  });

  async function onSubmit(values: FormValues) {
    const input: LandInput = {
      id: values.id.trim(),
      ownerName: values.ownerName.trim(),
      location: values.location.trim(),
      area: Number.parseFloat(values.area),
      price: Number.parseFloat(values.price),
      latitude: Number.parseFloat(values.latitude),
      longitude: Number.parseFloat(values.longitude),
      imageUrl: values.imageUrl.trim(),
      documentUrl: values.documentUrl.trim(),
    };

    try {
      const result = await mutateAsync(input);
      if (result.__kind__ === "ok") {
        toast.success("Land registered on blockchain!", {
          description: `Parcel #${values.id} has been immutably recorded.`,
        });
        navigate({
          to: "/lands/$landId",
          params: { landId: values.id.trim() },
        });
      } else {
        const err = result.err;
        const msg =
          err.__kind__ === "InvalidInput"
            ? err.InvalidInput
            : err.__kind__ === "AlreadyExists"
              ? "A land record with this ID already exists."
              : err.__kind__ === "Unauthorized"
                ? "You are not authorized to register land."
                : "Registration failed. Please try again.";
        toast.error(msg);
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6" data-ocid="register_land.page">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate({ to: "/lands" })}
          data-ocid="register_land.back_button"
          aria-label="Go back"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Register Land
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Add a new land parcel to the blockchain registry
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
        data-ocid="register_land.form"
      >
        {/* Identity */}
        <Card className="card-elevated">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              Land Identity
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="id">Land ID *</Label>
              <Input
                id="id"
                placeholder="e.g. LAND-2024-001"
                {...register("id", {
                  required: "Land ID is required",
                  pattern: {
                    value: /^[A-Za-z0-9_-]+$/,
                    message: "Only letters, numbers, hyphens, underscores",
                  },
                })}
                data-ocid="register_land.id_input"
              />
              <FieldError message={errors.id?.message} />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="ownerName">Owner Name *</Label>
              <Input
                id="ownerName"
                placeholder="Full legal name"
                {...register("ownerName", {
                  required: "Owner name is required",
                })}
                data-ocid="register_land.owner_name_input"
              />
              <FieldError message={errors.ownerName?.message} />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="location">Location / Address *</Label>
              <Input
                id="location"
                placeholder="e.g. Plot 42, Nairobi North, Block C"
                {...register("location", { required: "Location is required" })}
                data-ocid="register_land.location_input"
              />
              <FieldError message={errors.location?.message} />
            </div>
          </CardContent>
        </Card>

        {/* Parcel Details */}
        <Card className="card-elevated">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <MapPin className="h-4 w-4 text-accent" />
              Parcel Details
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="area">Area (hectares) *</Label>
              <Input
                id="area"
                type="number"
                step="0.001"
                min="0"
                placeholder="0.00"
                {...register("area", {
                  required: "Area is required",
                  min: { value: 0.001, message: "Must be greater than 0" },
                })}
                data-ocid="register_land.area_input"
              />
              <FieldError message={errors.area?.message} />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="price">Price (USD) *</Label>
              <div className="relative">
                <DollarSign className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                <Input
                  id="price"
                  type="number"
                  step="1"
                  min="0"
                  placeholder="250000"
                  className="pl-7"
                  {...register("price", {
                    required: "Price is required",
                    min: { value: 0, message: "Cannot be negative" },
                  })}
                  data-ocid="register_land.price_input"
                />
              </div>
              <FieldError message={errors.price?.message} />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="latitude">Latitude *</Label>
              <Input
                id="latitude"
                type="number"
                step="0.000001"
                placeholder="-1.286389"
                {...register("latitude", {
                  required: "Latitude is required",
                  min: { value: -90, message: "Between -90 and 90" },
                  max: { value: 90, message: "Between -90 and 90" },
                })}
                data-ocid="register_land.latitude_input"
              />
              <FieldError message={errors.latitude?.message} />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="longitude">Longitude *</Label>
              <Input
                id="longitude"
                type="number"
                step="0.000001"
                placeholder="36.817223"
                {...register("longitude", {
                  required: "Longitude is required",
                  min: { value: -180, message: "Between -180 and 180" },
                  max: { value: 180, message: "Between -180 and 180" },
                })}
                data-ocid="register_land.longitude_input"
              />
              <FieldError message={errors.longitude?.message} />
            </div>
          </CardContent>
        </Card>

        {/* Documents & Media */}
        <Card className="card-elevated">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold">
              Documents &amp; Media
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="imageUrl">Cover Image URL (optional)</Label>
              <Input
                id="imageUrl"
                type="url"
                placeholder="https://example.com/land-photo.jpg"
                {...register("imageUrl")}
                data-ocid="register_land.image_url_input"
              />
              <p className="text-xs text-muted-foreground">
                Leave blank to use a generated placeholder
              </p>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="documentUrl">
                Title Deed / Document URL (optional)
              </Label>
              <Input
                id="documentUrl"
                type="url"
                placeholder="https://example.com/title-deed.pdf"
                {...register("documentUrl")}
                data-ocid="register_land.document_url_input"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="description">Description (optional)</Label>
              <Textarea
                id="description"
                placeholder="Additional details about this land parcel…"
                rows={3}
                {...register("description")}
                data-ocid="register_land.description_input"
              />
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 sm:justify-end pt-1">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate({ to: "/lands" })}
            disabled={isPending}
            data-ocid="register_land.cancel_button"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isPending}
            className="sm:min-w-36"
            data-ocid="register_land.submit_button"
          >
            {isPending ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Registering…
              </>
            ) : (
              <>
                <FileText className="h-4 w-4 mr-2" />
                Register Land
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
