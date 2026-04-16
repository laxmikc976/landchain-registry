import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Hash,
  Layers,
  RefreshCw,
  Shield,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useGetBlockchainStatus } from "../hooks/useBackend";

export default function StatusPage() {
  const {
    data: status,
    isLoading,
    dataUpdatedAt,
    refetch,
    isRefetching,
  } = useGetBlockchainStatus();

  const lastUpdated = dataUpdatedAt
    ? new Date(dataUpdatedAt).toLocaleTimeString()
    : "—";

  const isValid = status?.isValid ?? false;
  const totalBlocks = status ? Number(status.totalBlocks) : 0;
  const pendingTx = status ? Number(status.pendingTransactions) : 0;

  const METRICS = status
    ? [
        {
          label: "Total Blocks",
          value: totalBlocks.toLocaleString(),
          subtext: "blocks in chain",
          icon: Layers,
          colorClass: "bg-primary/10 text-primary",
          bgClass: "from-primary/8 to-primary/3 border-primary/15",
        },
        {
          label: "Pending Transactions",
          value: pendingTx.toLocaleString(),
          subtext:
            pendingTx === 1
              ? "awaiting confirmation"
              : "awaiting confirmations",
          icon: Clock,
          colorClass:
            pendingTx > 0
              ? "bg-amber-100 text-amber-600"
              : "bg-emerald-100 text-emerald-600",
          bgClass:
            pendingTx > 0
              ? "from-amber-500/10 to-amber-500/3 border-amber-500/15"
              : "from-emerald-500/10 to-emerald-500/3 border-emerald-500/15",
        },
        {
          label: "Chain Integrity",
          value: isValid ? "Valid" : "Invalid",
          subtext: isValid ? "all blocks verified" : "integrity error",
          icon: isValid ? CheckCircle2 : XCircle,
          colorClass: isValid
            ? "bg-emerald-100 text-emerald-600"
            : "bg-destructive/10 text-destructive",
          bgClass: isValid
            ? "from-emerald-500/10 to-emerald-500/3 border-emerald-500/15"
            : "from-destructive/10 to-destructive/3 border-destructive/15",
        },
        {
          label: "Network Status",
          value: isValid ? "Online" : "Degraded",
          subtext: isValid ? "fully operational" : "requires attention",
          icon: Activity,
          colorClass: isValid
            ? "bg-emerald-100 text-emerald-600"
            : "bg-amber-100 text-amber-600",
          bgClass: isValid
            ? "from-emerald-500/8 to-emerald-500/3 border-emerald-500/15"
            : "from-amber-500/10 to-amber-500/3 border-amber-500/15",
        },
      ]
    : [];

  return (
    <div className="p-4 lg:p-6 space-y-8" data-ocid="status.page">
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <motion.div
        className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div>
          <h2 className="font-display font-bold text-2xl lg:text-3xl text-foreground">
            Blockchain Status
          </h2>
          <p className="text-muted-foreground text-sm mt-1">
            Real-time health monitoring of the land registry chain
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {/* Network status pill */}
          {!isLoading && (
            <div
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium ${
                isValid
                  ? "bg-emerald-100 border-emerald-300 text-emerald-700"
                  : "bg-destructive/10 border-destructive/30 text-destructive"
              }`}
              data-ocid="status.network_indicator"
            >
              <span
                className={`h-2 w-2 rounded-full ${isValid ? "bg-emerald-500 animate-pulse" : "bg-destructive"}`}
              />
              {isValid ? "Network Online" : "Network Degraded"}
            </div>
          )}

          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isRefetching}
            data-ocid="status.refresh_button"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 mr-1.5 ${isRefetching ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
        </div>
      </motion.div>

      {/* ── Metric Cards ──────────────────────────────────────────────────── */}
      {isLoading ? (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          data-ocid="status.loading_state"
        >
          {[1, 2, 3, 4].map((n) => (
            <Skeleton key={n} className="h-36 rounded-xl" />
          ))}
        </div>
      ) : status ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {METRICS.map((metric, i) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.09, duration: 0.35 }}
              >
                <div
                  className={`rounded-xl border bg-gradient-to-br p-5 ${metric.bgClass}`}
                  data-ocid={`status.stat.${i + 1}`}
                >
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                      {metric.label}
                    </p>
                    <div
                      className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${metric.colorClass}`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                  </div>
                  <p className="font-display font-bold text-3xl text-foreground leading-none">
                    {metric.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1.5">
                    {metric.subtext}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      ) : (
        <div
          className="card-elevated rounded-xl py-14 flex flex-col items-center text-center"
          data-ocid="status.error_state"
        >
          <div className="h-12 w-12 rounded-full bg-destructive/10 flex items-center justify-center mb-3">
            <AlertTriangle className="h-5 w-5 text-destructive" />
          </div>
          <p className="font-medium text-foreground">
            Unable to load blockchain status
          </p>
          <p className="text-muted-foreground text-sm mt-1">
            Check your connection and try again
          </p>
          <Button
            size="sm"
            variant="outline"
            className="mt-4"
            onClick={() => refetch()}
          >
            <RefreshCw className="h-3.5 w-3.5 mr-1.5" /> Retry
          </Button>
        </div>
      )}

      {status && (
        <>
          {/* ── Last Block Hash ──────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.35 }}
          >
            <Card className="card-elevated" data-ocid="status.last_block.card">
              <CardHeader className="pb-3 pt-5 px-5">
                <CardTitle className="text-sm font-semibold flex items-center gap-2 text-foreground">
                  <Hash className="h-4 w-4 text-primary" />
                  Last Block Hash
                  <Badge
                    variant="outline"
                    className="ml-auto text-xs font-normal"
                  >
                    SHA-256
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="px-5 pb-5">
                <code className="font-mono text-sm text-foreground break-all bg-muted/50 border border-border rounded-lg px-4 py-3 block leading-relaxed">
                  {status.lastBlockHash || "No blocks in chain yet"}
                </code>
                {status.lastBlockHash && (
                  <p className="text-xs text-muted-foreground mt-2">
                    {status.lastBlockHash.length} characters · Hex-encoded
                  </p>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* ── Chain Validation ─────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.46, duration: 0.35 }}
          >
            <Card className="card-elevated" data-ocid="status.validation.card">
              <CardHeader className="pb-3 pt-5 px-5">
                <CardTitle className="text-sm font-semibold flex items-center gap-2 text-foreground">
                  <Shield className="h-4 w-4 text-accent" />
                  Chain Validation
                </CardTitle>
              </CardHeader>
              <CardContent className="px-5 pb-5">
                <div
                  className={`flex items-center gap-4 rounded-xl p-4 border ${
                    isValid
                      ? "bg-emerald-50 border-emerald-200"
                      : "bg-destructive/5 border-destructive/20"
                  }`}
                  data-ocid="status.validation_result"
                >
                  <div
                    className={`h-12 w-12 rounded-full flex items-center justify-center shrink-0 ${
                      isValid ? "bg-emerald-100" : "bg-destructive/10"
                    }`}
                  >
                    {isValid ? (
                      <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                    ) : (
                      <XCircle className="h-6 w-6 text-destructive" />
                    )}
                  </div>
                  <div>
                    <p
                      className={`font-bold text-base ${isValid ? "text-emerald-700" : "text-destructive"}`}
                    >
                      {isValid ? "Chain is Valid" : "Chain Integrity Error"}
                    </p>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {isValid
                        ? "All blocks have been verified. The hash chain is intact and no tampering has been detected."
                        : "One or more blocks failed hash verification. Manual inspection required."}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* ── Network Overview ─────────────────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.54, duration: 0.35 }}
          >
            <Card className="card-elevated" data-ocid="status.network.card">
              <CardHeader className="pb-3 pt-5 px-5">
                <CardTitle className="text-sm font-semibold flex items-center gap-2 text-foreground">
                  <Activity className="h-4 w-4 text-accent" />
                  Network Overview
                  <span className="ml-auto text-xs font-normal text-muted-foreground">
                    Last updated {lastUpdated}
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="px-5 pb-5">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                  {[
                    { label: "Consensus", value: "Proof of Authority" },
                    { label: "Storage", value: "Internet Computer" },
                    { label: "Hashing Algorithm", value: "SHA-256" },
                    { label: "Immutability", value: "Guaranteed" },
                  ].map((item) => (
                    <div key={item.label} className="space-y-1">
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">
                        {item.label}
                      </p>
                      <p className="font-semibold text-foreground text-sm">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </>
      )}
    </div>
  );
}
