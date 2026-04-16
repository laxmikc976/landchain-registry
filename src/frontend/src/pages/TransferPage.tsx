import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate, useSearch } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowRightLeft,
  CheckCircle2,
  ChevronDown,
  CircleDot,
  Clock,
  Cpu,
  Eye,
  FileText,
  Hash,
  MapPin,
  User,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import type { LandRecord, Transaction } from "../backend";
import {
  useGetAllLands,
  useGetLandById,
  useGetTransactionHistory,
  useTransferOwnership,
} from "../hooks/useBackend";
import { useAuth } from "../providers/AuthProvider";
import type { LandId, UserId } from "../types";
import { TransactionStatus } from "../types";

// ─── Types ────────────────────────────────────────────────────────────────────

type FormValues = {
  landId: string;
  newOwnerPrincipal: string;
  newOwnerName: string;
};

type Step = "form" | "confirm" | "success";

interface SuccessData {
  blockHash: string;
  blockIndex: bigint;
  landId: string;
  toOwnerName: string;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(ms));
}

function truncate(str: string, n = 14): string {
  if (str.length <= n) return str;
  return `${str.slice(0, 6)}…${str.slice(-6)}`;
}

function StatusBadge({ status }: { status: TransactionStatus }) {
  if (status === TransactionStatus.Confirmed) {
    return (
      <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200 gap-1">
        <CheckCircle2 className="h-3 w-3" />
        Confirmed
      </Badge>
    );
  }
  if (status === TransactionStatus.Pending) {
    return (
      <Badge className="bg-amber-100 text-amber-700 border-amber-200 gap-1">
        <Clock className="h-3 w-3" />
        Pending
      </Badge>
    );
  }
  return (
    <Badge className="bg-destructive/10 text-destructive border-destructive/20 gap-1">
      <XCircle className="h-3 w-3" />
      Rejected
    </Badge>
  );
}

// ─── Land Details Panel ───────────────────────────────────────────────────────

function LandDetailsPanel({ landId }: { landId: LandId }) {
  const { data: land, isLoading } = useGetLandById(landId);

  if (isLoading) {
    return (
      <div className="space-y-2 p-3 rounded-lg bg-muted/40">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-4 w-24" />
      </div>
    );
  }

  if (!land) return null;

  return (
    <div
      className="mt-3 p-3 rounded-lg bg-primary/5 border border-primary/20 space-y-2"
      data-ocid="transfer.land_details_panel"
    >
      <div className="flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider">
        <CircleDot className="h-3.5 w-3.5" />
        Land Details
      </div>
      {land.imageUrl && (
        <img
          src={land.imageUrl}
          alt={land.id}
          className="w-full h-28 object-cover rounded-md border border-border"
        />
      )}
      <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
        <span className="text-muted-foreground">Location</span>
        <span className="text-foreground font-medium truncate">
          {land.location}
        </span>
        <span className="text-muted-foreground">Owner</span>
        <span className="text-foreground font-medium truncate">
          {land.ownerName}
        </span>
        <span className="text-muted-foreground">Area</span>
        <span className="text-foreground font-medium">
          {land.area.toLocaleString()} m²
        </span>
        <span className="text-muted-foreground">Price</span>
        <span className="text-foreground font-medium">
          ${land.price.toLocaleString()}
        </span>
      </div>
      <div className="flex items-center gap-1 text-xs text-muted-foreground">
        <MapPin className="h-3 w-3" />
        <span>
          {land.latitude.toFixed(4)}, {land.longitude.toFixed(4)}
        </span>
      </div>
    </div>
  );
}

// ─── Confirmation Step ────────────────────────────────────────────────────────

function ConfirmStep({
  values,
  land,
  onConfirm,
  onBack,
  isPending,
}: {
  values: FormValues;
  land: LandRecord | undefined | null;
  onConfirm: () => void;
  onBack: () => void;
  isPending: boolean;
}) {
  return (
    <div className="space-y-4" data-ocid="transfer.confirm_dialog">
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 dark:bg-amber-950/30 dark:border-amber-800">
        <p className="text-sm font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-2">
          ⚠️ Confirm Ownership Transfer
        </p>
        <p className="text-xs text-amber-700 dark:text-amber-400 mt-1">
          This action is permanent and will be recorded on the blockchain.
          Review the details carefully.
        </p>
      </div>

      <Card className="card-elevated">
        <CardContent className="pt-4 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Land ID</span>
            <span className="font-mono font-semibold text-foreground">
              {values.landId}
            </span>
          </div>
          {land && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Location</span>
              <span className="font-medium text-foreground truncate max-w-[55%] text-right">
                {land.location}
              </span>
            </div>
          )}
          <div className="border-t border-border pt-3 space-y-3">
            <div className="flex items-start gap-3">
              <div className="flex-1 p-2 rounded bg-muted/50">
                <div className="text-[10px] text-muted-foreground uppercase tracking-wide mb-1">
                  Current Owner
                </div>
                <div className="text-sm font-medium text-foreground">
                  {land?.ownerName ?? "—"}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 mt-3 text-primary shrink-0" />
              <div className="flex-1 p-2 rounded bg-primary/10 border border-primary/20">
                <div className="text-[10px] text-primary uppercase tracking-wide mb-1">
                  New Owner
                </div>
                <div className="text-sm font-medium text-foreground">
                  {values.newOwnerName}
                </div>
                <div className="text-[10px] font-mono text-muted-foreground truncate mt-0.5">
                  {truncate(values.newOwnerPrincipal, 18)}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button
          variant="outline"
          className="flex-1"
          onClick={onBack}
          disabled={isPending}
          data-ocid="transfer.cancel_button"
        >
          Back
        </Button>
        <Button
          className="flex-1 bg-primary text-primary-foreground"
          onClick={onConfirm}
          disabled={isPending}
          data-ocid="transfer.confirm_button"
        >
          {isPending ? (
            <span className="flex items-center gap-2">
              <span className="h-4 w-4 rounded-full border-2 border-primary-foreground/60 border-t-primary-foreground animate-spin" />
              Processing…
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <ArrowRightLeft className="h-4 w-4" />
              Confirm Transfer
            </span>
          )}
        </Button>
      </div>
    </div>
  );
}

// ─── Success Banner ───────────────────────────────────────────────────────────

function SuccessBanner({
  data,
  onReset,
}: {
  data: SuccessData;
  onReset: () => void;
}) {
  const navigate = useNavigate();
  return (
    <div className="space-y-4" data-ocid="transfer.success_state">
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-center dark:bg-emerald-950/30 dark:border-emerald-800">
        <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto mb-2" />
        <h3 className="font-display font-bold text-lg text-foreground">
          Transfer Recorded on Blockchain
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          Ownership of{" "}
          <span className="font-semibold text-foreground">{data.landId}</span>{" "}
          has been successfully transferred to{" "}
          <span className="font-semibold text-foreground">
            {data.toOwnerName}
          </span>
          .
        </p>
      </div>

      <Card className="card-block">
        <CardContent className="pt-4 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-primary uppercase tracking-wider">
            <Cpu className="h-3.5 w-3.5" />
            Blockchain Confirmation
          </div>
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-2 text-sm">
              <span className="text-muted-foreground flex items-center gap-1 shrink-0">
                <Hash className="h-3.5 w-3.5" />
                Block #
              </span>
              <span className="font-mono font-semibold text-primary">
                {data.blockIndex.toString()}
              </span>
            </div>
            <div className="flex items-start justify-between gap-2 text-sm">
              <span className="text-muted-foreground flex items-center gap-1 shrink-0">
                <FileText className="h-3.5 w-3.5" />
                Block Hash
              </span>
              <span
                className="font-mono text-xs text-foreground break-all text-right max-w-[65%]"
                title={data.blockHash}
              >
                {data.blockHash}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button
          variant="outline"
          className="flex-1"
          onClick={onReset}
          data-ocid="transfer.new_transfer_button"
        >
          New Transfer
        </Button>
        <Button
          className="flex-1"
          onClick={() => navigate({ to: "/blocks" })}
          data-ocid="transfer.view_block_button"
        >
          <Eye className="h-4 w-4 mr-1.5" />
          View in Block Viewer
        </Button>
      </div>
    </div>
  );
}

// ─── Transaction History Table ────────────────────────────────────────────────

function TransactionHistorySection() {
  const { data: transactions, isLoading } = useGetTransactionHistory();
  const [showAll, setShowAll] = useState(false);

  const displayed = showAll
    ? (transactions ?? [])
    : (transactions ?? []).slice(0, 8);

  return (
    <section data-ocid="transfer.history_section">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display font-semibold text-base text-foreground flex items-center gap-2">
          <Clock className="h-4 w-4 text-primary" />
          Transaction History
        </h3>
        {transactions && transactions.length > 8 && (
          <button
            type="button"
            className="text-xs text-primary hover:underline flex items-center gap-1"
            onClick={() => setShowAll((v) => !v)}
            data-ocid="transfer.history_toggle"
          >
            {showAll ? "Show less" : `Show all (${transactions.length})`}
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${showAll ? "rotate-180" : ""}`}
            />
          </button>
        )}
      </div>

      <Card className="card-elevated overflow-hidden">
        {isLoading ? (
          <div className="p-4 space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
        ) : !transactions || transactions.length === 0 ? (
          <div
            className="p-8 text-center text-muted-foreground text-sm"
            data-ocid="transfer.history.empty_state"
          >
            <Clock className="h-8 w-8 mx-auto mb-2 opacity-30" />
            No transactions recorded yet.
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/40">
                    <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      Land ID
                    </th>
                    <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      From
                    </th>
                    <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      To
                    </th>
                    <th className="px-4 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      Date
                    </th>
                    <th className="px-4 py-2.5 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      Block #
                    </th>
                    <th className="px-4 py-2.5 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {displayed.map((tx: Transaction, i: number) => (
                    <tr
                      key={tx.id}
                      className="hover:bg-muted/30 transition-colors"
                      data-ocid={`transfer.history.item.${i + 1}`}
                    >
                      <td className="px-4 py-3 font-mono text-xs text-primary font-semibold">
                        {tx.landId}
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground font-mono">
                        {truncate(tx.fromOwner.toString())}
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground font-mono">
                        {truncate(tx.toOwner.toString())}
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">
                        {formatDate(tx.transactionDate)}
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-xs font-semibold text-foreground">
                        {tx.blockIndex.toString()}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <StatusBadge status={tx.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden divide-y divide-border">
              {displayed.map((tx: Transaction, i: number) => (
                <div
                  key={tx.id}
                  className="p-3 space-y-1.5"
                  data-ocid={`transfer.history.item.${i + 1}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-primary">
                      {tx.landId}
                    </span>
                    <StatusBadge status={tx.status} />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span className="font-mono">
                      {truncate(tx.fromOwner.toString())}
                    </span>
                    <ArrowRight className="h-3 w-3 shrink-0" />
                    <span className="font-mono">
                      {truncate(tx.toOwner.toString())}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{formatDate(tx.transactionDate)}</span>
                    <span className="font-mono">
                      Block #{tx.blockIndex.toString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </Card>
    </section>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function TransferPage() {
  const { mutateAsync, isPending } = useTransferOwnership();
  const { data: lands } = useGetAllLands();
  const { identity } = useAuth();

  // Read ?landId= from URL
  const search = useSearch({ strict: false }) as { landId?: string };
  const prefilledLandId = search?.landId ?? "";

  const [step, setStep] = useState<Step>("form");
  const [pendingValues, setPendingValues] = useState<FormValues | null>(null);
  const [successData, setSuccessData] = useState<SuccessData | null>(null);
  const [selectedLandId, setSelectedLandId] = useState<LandId | undefined>(
    prefilledLandId || undefined,
  );

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: { landId: prefilledLandId },
  });

  const watchedLandId = watch("landId");

  // Sync selected land for details panel
  useEffect(() => {
    setSelectedLandId(watchedLandId || undefined);
  }, [watchedLandId]);

  // Pre-populate from URL param
  useEffect(() => {
    if (prefilledLandId) {
      setValue("landId", prefilledLandId);
      setSelectedLandId(prefilledLandId);
    }
  }, [prefilledLandId, setValue]);

  const selectedLandRecord = lands?.find((l) => l.id === selectedLandId);

  const onFormSubmit = (values: FormValues) => {
    setPendingValues(values);
    setStep("confirm");
  };

  const onConfirm = async () => {
    if (!pendingValues || !identity) {
      toast.error("You must be connected to transfer ownership");
      return;
    }

    let newOwnerId: UserId;
    try {
      const { Principal } = await import("@icp-sdk/core/principal");
      newOwnerId = Principal.fromText(
        pendingValues.newOwnerPrincipal,
      ) as unknown as UserId;
    } catch {
      toast.error("Invalid Principal ID format");
      setStep("form");
      return;
    }

    try {
      const result = await mutateAsync({
        landId: pendingValues.landId,
        newOwnerId,
        newOwnerName: pendingValues.newOwnerName,
      });

      if (result.__kind__ === "ok") {
        const tx = result.ok;
        setSuccessData({
          blockHash: tx.blockHash,
          blockIndex: tx.blockIndex,
          landId: tx.landId,
          toOwnerName: pendingValues.newOwnerName,
        });
        setStep("success");
        toast.success("Ownership transfer recorded on blockchain!");
      } else {
        const err = result.err;
        const msg =
          err.__kind__ === "NotFound"
            ? "Land not found"
            : err.__kind__ === "Unauthorized"
              ? "You are not authorized to transfer this land"
              : err.__kind__ === "InvalidInput"
                ? err.InvalidInput
                : err.__kind__ === "BlockchainError"
                  ? `Blockchain error: ${err.BlockchainError}`
                  : "Transfer failed";
        toast.error(msg);
        setStep("form");
      }
    } catch {
      toast.error("An unexpected error occurred");
      setStep("form");
    }
  };

  const handleReset = () => {
    reset({ landId: "" });
    setPendingValues(null);
    setSuccessData(null);
    setSelectedLandId(undefined);
    setStep("form");
  };

  return (
    <div className="p-4 lg:p-6" data-ocid="transfer.page">
      {/* Page header */}
      <div className="mb-6">
        <h2 className="font-display font-bold text-2xl text-foreground flex items-center gap-2">
          <ArrowRightLeft className="h-6 w-6 text-primary" />
          Transfer Ownership
        </h2>
        <p className="text-muted-foreground text-sm mt-1">
          Transfer a land parcel to a new owner — permanently recorded on the
          blockchain
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6">
        {/* ── Left: Transfer form / confirm / success ── */}
        <div>
          {step === "form" && (
            <form
              onSubmit={handleSubmit(onFormSubmit)}
              className="space-y-5"
              data-ocid="transfer.form"
            >
              {/* Land Selection */}
              <Card className="card-elevated">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-semibold flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    Land Selection
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div>
                    <Label htmlFor="landId">Land ID *</Label>
                    {lands && lands.length > 0 ? (
                      <select
                        id="landId"
                        className="mt-1 w-full input-ring bg-background text-foreground text-sm px-3 py-2 rounded-md"
                        {...register("landId", {
                          required: "Please select a land parcel",
                        })}
                        data-ocid="transfer.land_select"
                      >
                        <option value="">Select a land parcel…</option>
                        {lands
                          .filter((l) => l.status === "Active")
                          .map((land) => (
                            <option key={land.id} value={land.id}>
                              {land.id} — {land.location}
                            </option>
                          ))}
                      </select>
                    ) : (
                      <Input
                        id="landId"
                        placeholder="e.g. LAND-2024-001"
                        className="mt-1 input-ring"
                        {...register("landId", {
                          required: "Land ID is required",
                        })}
                        data-ocid="transfer.land_id_input"
                      />
                    )}
                    {errors.landId && (
                      <p
                        className="text-destructive text-xs mt-1"
                        data-ocid="transfer.land_id.field_error"
                      >
                        {errors.landId.message}
                      </p>
                    )}

                    {/* Land details panel when a land is selected */}
                    {selectedLandId && (
                      <LandDetailsPanel landId={selectedLandId} />
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* New Owner */}
              <Card className="card-elevated">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-semibold flex items-center gap-2">
                    <User className="h-4 w-4 text-accent" />
                    New Owner Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="newOwnerName">New Owner Full Name *</Label>
                    <Input
                      id="newOwnerName"
                      placeholder="Full legal name"
                      className="mt-1 input-ring"
                      {...register("newOwnerName", {
                        required: "Owner name is required",
                        minLength: {
                          value: 2,
                          message: "Name must be at least 2 characters",
                        },
                      })}
                      data-ocid="transfer.owner_name_input"
                    />
                    {errors.newOwnerName && (
                      <p
                        className="text-destructive text-xs mt-1"
                        data-ocid="transfer.owner_name.field_error"
                      >
                        {errors.newOwnerName.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="newOwnerPrincipal">
                      New Owner Principal ID *
                    </Label>
                    <Input
                      id="newOwnerPrincipal"
                      placeholder="aaaaa-aa (Internet Identity Principal)"
                      className="mt-1 input-ring font-mono text-sm"
                      {...register("newOwnerPrincipal", {
                        required: "Principal ID is required",
                        validate: (v) => {
                          if (!v.includes("-"))
                            return "Enter a valid Principal ID (e.g. aaaaa-aa)";
                          return true;
                        },
                      })}
                      data-ocid="transfer.owner_principal_input"
                    />
                    {errors.newOwnerPrincipal && (
                      <p
                        className="text-destructive text-xs mt-1"
                        data-ocid="transfer.owner_principal.field_error"
                      >
                        {errors.newOwnerPrincipal.message}
                      </p>
                    )}
                    <p className="text-xs text-muted-foreground mt-1.5">
                      The receiver's Internet Identity principal ID
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Warning */}
              <div className="rounded-lg bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-800 dark:bg-amber-950/30 dark:border-amber-800 dark:text-amber-300">
                ⚠️ This action is irreversible. Ownership transfer will be
                permanently recorded on the blockchain.
              </div>

              <Button
                type="submit"
                className="w-full"
                data-ocid="transfer.submit_button"
              >
                <ArrowRightLeft className="h-4 w-4 mr-2" />
                Review Transfer
              </Button>
            </form>
          )}

          {step === "confirm" && pendingValues && (
            <ConfirmStep
              values={pendingValues}
              land={selectedLandRecord}
              onConfirm={onConfirm}
              onBack={() => setStep("form")}
              isPending={isPending}
            />
          )}

          {step === "success" && successData && (
            <SuccessBanner data={successData} onReset={handleReset} />
          )}
        </div>

        {/* ── Right sidebar: prefilled land info (desktop only) ── */}
        {prefilledLandId && step === "form" && (
          <aside className="hidden lg:block">
            <Card className="card-elevated sticky top-24">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  Pre-selected Land
                </CardTitle>
              </CardHeader>
              <CardContent>
                <LandDetailsPanel landId={prefilledLandId} />
              </CardContent>
            </Card>
          </aside>
        )}
      </div>

      {/* ── Transaction History ── */}
      <div className="mt-8 border-t border-border pt-6">
        <TransactionHistorySection />
      </div>
    </div>
  );
}
