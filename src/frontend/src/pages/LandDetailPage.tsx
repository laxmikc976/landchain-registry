import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRightLeft,
  Calendar,
  Clock,
  DollarSign,
  ExternalLink,
  FileText,
  Hash,
  Map as MapIcon,
  MapPin,
  Ruler,
  User,
} from "lucide-react";
import { StatusBadge } from "../components/StatusBadge";
import { useGetLandById, useGetTransactionsByLand } from "../hooks/useBackend";
import type { Transaction } from "../types";

const FALLBACK_IMAGE = "/assets/generated/land-hero.dim_1200x600.jpg";

function formatTimestamp(ts: bigint): string {
  const ms = Number(ts) / 1_000_000;
  return new Date(ms).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 py-2.5">
      <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium">
          {label}
        </p>
        <div className="text-sm text-foreground font-medium break-words mt-0.5">
          {value}
        </div>
      </div>
    </div>
  );
}

function TransactionTimeline({
  transactions,
}: { transactions: Transaction[] }) {
  if (transactions.length === 0) {
    return (
      <p
        className="text-sm text-muted-foreground py-4 text-center"
        data-ocid="transactions.empty_state"
      >
        No ownership transfers recorded yet.
      </p>
    );
  }

  return (
    <div className="space-y-0" data-ocid="transactions.list">
      {transactions.map((tx, i) => (
        <div
          key={tx.id}
          className="flex gap-4 py-3"
          data-ocid={`land_detail.tx.item.${i + 1}`}
        >
          <div className="flex flex-col items-center">
            <div className="w-2.5 h-2.5 rounded-full bg-primary mt-1 shrink-0" />
            {i < transactions.length - 1 && (
              <div className="w-px flex-1 bg-border mt-1" />
            )}
          </div>
          <div className="pb-4 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <StatusBadge status={tx.status} />
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {formatTimestamp(tx.transactionDate)}
              </span>
            </div>
            <p className="text-sm text-muted-foreground font-mono truncate">
              {tx.fromOwner.toString().slice(0, 12)}… →{" "}
              {tx.toOwner.toString().slice(0, 12)}…
            </p>
            <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
              <Hash className="h-3 w-3 text-muted-foreground shrink-0" />
              <span className="font-mono text-xs text-muted-foreground">
                {tx.blockHash.slice(0, 20)}…
              </span>
              <Badge
                variant="outline"
                className="text-xs py-0 px-1.5 border-border"
              >
                Block #{tx.blockIndex.toString()}
              </Badge>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function LandDetailSkeleton() {
  return (
    <div className="space-y-6" data-ocid="land_detail.loading_state">
      <div className="flex items-center gap-3">
        <Skeleton className="h-9 w-9 rounded-md" />
        <div className="space-y-2">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-32" />
        </div>
      </div>
      <Skeleton className="h-64 w-full rounded-xl" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 space-y-5">
          <Skeleton className="h-64 w-full rounded-lg" />
          <Skeleton className="h-48 w-full rounded-lg" />
        </div>
        <Skeleton className="h-48 w-full rounded-lg" />
      </div>
    </div>
  );
}

export default function LandDetailPage() {
  const params = useParams({ strict: false });
  const landId = params.landId as string;
  const navigate = useNavigate();

  const {
    data: land,
    isLoading: landLoading,
    isError,
  } = useGetLandById(landId);
  const { data: transactions = [], isLoading: txLoading } =
    useGetTransactionsByLand(landId);

  if (landLoading) return <LandDetailSkeleton />;

  if (isError || !land) {
    return (
      <div
        className="flex flex-col items-center justify-center py-32 gap-4"
        data-ocid="land_detail.error_state"
      >
        <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center">
          <FileText className="h-8 w-8 text-destructive" />
        </div>
        <div className="text-center">
          <h2 className="text-xl font-display font-bold text-foreground">
            Land not found
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            No record found for ID:{" "}
            <span className="font-mono text-foreground">{landId}</span>
          </p>
        </div>
        <Button
          onClick={() => navigate({ to: "/lands" })}
          variant="outline"
          data-ocid="land_detail.back_button"
        >
          Back to Registry
        </Button>
      </div>
    );
  }

  const hasCoords = land.latitude !== 0 || land.longitude !== 0;
  const mapSrc = hasCoords
    ? `https://staticmap.openstreetmap.de/staticmap.php?center=${land.latitude},${land.longitude}&zoom=14&size=600x300&markers=${land.latitude},${land.longitude},red-pushpin`
    : null;

  const imgSrc = land.imageUrl || FALLBACK_IMAGE;

  return (
    <div className="space-y-6" data-ocid="land_detail.page">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate({ to: "/lands" })}
            aria-label="Back to registry"
            data-ocid="land_detail.back_button"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-xl font-display font-bold text-foreground truncate">
                {land.location}
              </h1>
              <StatusBadge status={land.status} />
            </div>
            <p className="text-sm text-muted-foreground font-mono mt-0.5">
              #{land.id}
            </p>
          </div>
        </div>
        <Button
          onClick={() =>
            navigate({
              to: "/transfer",
              search: { landId: land.id } as Record<string, string>,
            })
          }
          className="shrink-0"
          data-ocid="land_detail.transfer_button"
        >
          <ArrowRightLeft className="h-4 w-4 mr-2" />
          Transfer Ownership
        </Button>
      </div>

      {/* Cover Image */}
      <div className="relative h-56 sm:h-72 rounded-xl overflow-hidden bg-muted">
        <img
          src={imgSrc}
          alt={`Land at ${land.location}`}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <span className="text-white font-display text-2xl font-bold">
            ${land.price.toLocaleString()}
          </span>
          <span className="text-white/90 text-sm bg-black/40 px-2.5 py-1 rounded-md font-mono">
            {land.area.toLocaleString()} ha
          </span>
        </div>
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left — details + map + transactions */}
        <div className="lg:col-span-2 space-y-5">
          {/* Details */}
          <Card className="card-elevated">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-display">
                Land Details
              </CardTitle>
            </CardHeader>
            <CardContent className="divide-y divide-border">
              <InfoRow
                icon={<Hash className="h-4 w-4 text-primary" />}
                label="Land ID"
                value={<span className="font-mono">{land.id}</span>}
              />
              <InfoRow
                icon={<MapPin className="h-4 w-4 text-primary" />}
                label="Location"
                value={land.location}
              />
              <InfoRow
                icon={<User className="h-4 w-4 text-primary" />}
                label="Current Owner"
                value={land.ownerName}
              />
              <InfoRow
                icon={<Ruler className="h-4 w-4 text-accent" />}
                label="Area"
                value={`${land.area.toLocaleString()} hectares`}
              />
              <InfoRow
                icon={<DollarSign className="h-4 w-4 text-accent" />}
                label="Valuation"
                value={`$${land.price.toLocaleString()}`}
              />
              <InfoRow
                icon={<MapIcon className="h-4 w-4 text-secondary" />}
                label="Coordinates"
                value={
                  hasCoords
                    ? `${land.latitude.toFixed(6)}, ${land.longitude.toFixed(6)}`
                    : "Not specified"
                }
              />
              <InfoRow
                icon={<Calendar className="h-4 w-4 text-muted-foreground" />}
                label="Registered At"
                value={formatTimestamp(land.registeredAt)}
              />
            </CardContent>
          </Card>

          {/* Map */}
          <Card className="card-elevated overflow-hidden">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-display flex items-center gap-2">
                <MapIcon className="h-4 w-4 text-accent" />
                Location Map
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {mapSrc ? (
                <div data-ocid="land_detail.map">
                  <img
                    src={mapSrc}
                    alt={`Map showing ${land.location}`}
                    className="w-full h-56 object-cover"
                    onError={(e) => {
                      const el = e.target as HTMLImageElement;
                      el.classList.add("hidden");
                      const fallback =
                        el.parentElement?.querySelector(".map-fallback");
                      fallback?.classList.remove("hidden");
                    }}
                  />
                  <div className="map-fallback hidden flex-col items-center justify-center h-56 bg-muted text-muted-foreground gap-2 p-4">
                    <MapPin className="h-8 w-8 opacity-40" />
                    <p className="text-sm text-center">
                      Map unavailable — coordinates: {land.latitude.toFixed(6)},{" "}
                      {land.longitude.toFixed(6)}
                    </p>
                  </div>
                  <div className="px-4 pb-3 pt-2 bg-muted/40 border-t border-border flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground font-mono">
                      {land.latitude.toFixed(6)}, {land.longitude.toFixed(6)}
                    </span>
                  </div>
                </div>
              ) : (
                <div
                  className="flex flex-col items-center justify-center h-48 text-muted-foreground gap-2 p-6"
                  data-ocid="land_detail.map_fallback"
                >
                  <MapIcon className="h-10 w-10 opacity-30" />
                  <p className="text-sm text-center">
                    No coordinates recorded for this land parcel.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Transaction history */}
          <Card className="card-elevated">
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-display flex items-center gap-2">
                <ArrowRightLeft className="h-4 w-4 text-primary" />
                Ownership History
                {!txLoading && (
                  <Badge
                    variant="outline"
                    className="text-xs ml-auto border-border"
                  >
                    {transactions.length}
                  </Badge>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {txLoading ? (
                <div
                  className="space-y-3"
                  data-ocid="transactions.loading_state"
                >
                  {[1, 2].map((i) => (
                    <div key={i} className="flex gap-4">
                      <Skeleton className="h-2.5 w-2.5 rounded-full mt-1 shrink-0" />
                      <div className="space-y-2 flex-1">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-3 w-48" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <TransactionTimeline transactions={transactions} />
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right sidebar */}
        <div className="space-y-5">
          {/* Owner card */}
          <Card className="card-elevated bg-primary/5 border-primary/20">
            <CardContent className="pt-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <User className="h-5 w-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">
                    Current Owner
                  </p>
                  <p className="font-semibold text-foreground truncate">
                    {land.ownerName}
                  </p>
                  <p className="text-xs font-mono text-muted-foreground truncate mt-0.5">
                    {land.ownerId.toString().slice(0, 20)}…
                  </p>
                </div>
              </div>
              <Separator className="my-4" />
              <Button
                className="w-full"
                onClick={() =>
                  navigate({
                    to: "/transfer",
                    search: { landId: land.id } as Record<string, string>,
                  })
                }
                data-ocid="land_detail.sidebar_transfer_button"
              >
                <ArrowRightLeft className="h-4 w-4 mr-2" />
                Transfer Ownership
              </Button>
            </CardContent>
          </Card>

          {/* Document */}
          {land.documentUrl && (
            <Card className="card-elevated">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-display flex items-center gap-2">
                  <FileText className="h-4 w-4 text-primary" />
                  Title Document
                </CardTitle>
              </CardHeader>
              <CardContent>
                <a
                  href={land.documentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-primary hover:underline transition-colors"
                  data-ocid="land_detail.document_link"
                >
                  <ExternalLink className="h-4 w-4 shrink-0" />
                  <span className="truncate">View Document</span>
                </a>
              </CardContent>
            </Card>
          )}

          {/* Blockchain status */}
          <Card className="card-elevated">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-display text-muted-foreground uppercase tracking-wide">
                Blockchain Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Record Status</span>
                <StatusBadge status={land.status} />
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Transfers</span>
                <span className="font-semibold text-foreground">
                  {transactions.length}
                </span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-muted-foreground">Immutable</span>
                <Badge className="bg-emerald-100 text-emerald-700 border border-emerald-200 text-xs py-0">
                  Yes
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
