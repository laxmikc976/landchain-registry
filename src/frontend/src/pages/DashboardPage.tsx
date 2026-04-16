import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Principal } from "@icp-sdk/core/principal";
import { useNavigate } from "@tanstack/react-router";
import {
  Activity,
  ArrowRightLeft,
  Building2,
  CheckCircle2,
  ChevronRight,
  Hash,
  Layers,
  RefreshCw,
  Search,
  Shield,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { UserRole } from "../backend";
import {
  useGetAllLands,
  useGetBlockchainStatus,
  useGetBlocks,
  useGetTransactionHistory,
  useGetUserRole,
} from "../hooks/useBackend";
import { useAuth } from "../providers/AuthProvider";

// ─── helpers ─────────────────────────────────────────────────────────────────
function truncatePrincipal(p: string) {
  if (p.length <= 20) return p;
  return `${p.slice(0, 10)}…${p.slice(-6)}`;
}

function roleBadgeVariant(role: string) {
  if (role === "Admin") return "destructive";
  return "secondary";
}

function timeSince(ts: bigint) {
  const seconds = Math.floor((Date.now() - Number(ts) / 1_000_000) / 1000);
  if (seconds < 60) return `${seconds}s ago`;
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

// ─── feature grid data ───────────────────────────────────────────────────────
const FEATURES = [
  {
    label: "Register Land",
    description: "Add a new land parcel to the blockchain registry",
    path: "/lands/register",
    icon: Building2,
    accent: "from-primary/20 to-primary/5 border-primary/20",
    iconClass: "bg-primary/15 text-primary",
  },
  {
    label: "Transfer Ownership",
    description: "Securely transfer land titles to new owners",
    path: "/transfer",
    icon: ArrowRightLeft,
    accent: "from-accent/20 to-accent/5 border-accent/20",
    iconClass: "bg-accent/15 text-accent",
  },
  {
    label: "Search Lands",
    description: "Find and verify land records by ID or owner",
    path: "/lands",
    icon: Search,
    accent: "from-secondary/20 to-secondary/5 border-secondary/20",
    iconClass: "bg-secondary/15 text-secondary",
  },
  {
    label: "Block Viewer",
    description: "Inspect individual blockchain blocks and data",
    path: "/blocks",
    icon: Layers,
    accent: "from-primary/15 to-primary/5 border-primary/15",
    iconClass: "bg-primary/10 text-primary",
  },
  {
    label: "Chain Status",
    description: "Monitor blockchain health and network metrics",
    path: "/status",
    icon: Activity,
    accent: "from-emerald-500/15 to-emerald-500/5 border-emerald-500/20",
    iconClass: "bg-emerald-100 text-emerald-600",
  },
  {
    label: "Permissions",
    description: "Grant or revoke access to land records",
    path: "/permissions",
    icon: Shield,
    accent: "from-accent/15 to-accent/5 border-accent/15",
    iconClass: "bg-accent/10 text-accent",
  },
];

// ─── sub-components ──────────────────────────────────────────────────────────
function StatCard({
  label,
  value,
  icon: Icon,
  colorClass,
  isLoading,
  index,
}: {
  label: string;
  value: number | string | null;
  icon: React.ElementType;
  colorClass: string;
  isLoading: boolean;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.35 }}
    >
      <Card
        className="card-elevated hover:shadow-md transition-smooth"
        data-ocid={`dashboard.stat.${index + 1}`}
      >
        <CardContent className="p-5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-medium text-muted-foreground mb-1.5 uppercase tracking-wide">
                {label}
              </p>
              {isLoading || value === null ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <p className="text-3xl font-bold text-foreground font-display leading-none">
                  {typeof value === "number" ? value.toLocaleString() : value}
                </p>
              )}
            </div>
            <div
              className={`h-11 w-11 rounded-xl flex items-center justify-center shrink-0 ${colorClass}`}
            >
              <Icon className="h-5 w-5" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function FeatureCard({
  feature,
  index,
  onClick,
}: {
  feature: (typeof FEATURES)[0];
  index: number;
  onClick: () => void;
}) {
  const Icon = feature.icon;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.06, duration: 0.3 }}
    >
      <button
        type="button"
        onClick={onClick}
        className={`w-full text-left rounded-xl border bg-gradient-to-br p-4 ${feature.accent} hover:shadow-md hover:scale-[1.02] transition-smooth group`}
        data-ocid={`dashboard.feature.${index + 1}`}
      >
        <div
          className={`h-10 w-10 rounded-lg flex items-center justify-center mb-3 ${feature.iconClass}`}
        >
          <Icon className="h-5 w-5" />
        </div>
        <p className="font-semibold text-foreground text-sm mb-1">
          {feature.label}
        </p>
        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {feature.description}
        </p>
        <div className="mt-3 flex items-center gap-1 text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-smooth">
          Open <ChevronRight className="h-3 w-3" />
        </div>
      </button>
    </motion.div>
  );
}

// ─── main page ────────────────────────────────────────────────────────────────
export default function DashboardPage() {
  const navigate = useNavigate();
  const { principal } = useAuth();

  const {
    data: lands,
    isLoading: landsLoading,
    refetch: refetchLands,
  } = useGetAllLands();
  const { data: chainStatus, isLoading: chainLoading } =
    useGetBlockchainStatus();
  const { data: blocks, isLoading: blocksLoading } = useGetBlocks();
  const {
    data: transactions,
    isLoading: txLoading,
    refetch: refetchTx,
  } = useGetTransactionHistory();

  // Derive user ID as Principal from principal string
  const principalId = principal
    ? ({ toString: () => principal } as unknown as Principal)
    : undefined;

  const { data: userRole } = useGetUserRole(
    principalId as Parameters<typeof useGetUserRole>[0],
  );

  const roleLabel =
    userRole === UserRole.Admin
      ? "Admin"
      : userRole === UserRole.User
        ? "User"
        : "User";

  const networkStatus = chainStatus?.isValid ? "Online" : "Degraded";

  const STATS = [
    {
      label: "Total Lands",
      value: landsLoading ? null : (lands?.length ?? 0),
      icon: Building2,
      colorClass: "bg-primary/10 text-primary",
    },
    {
      label: "Blockchain Blocks",
      value: blocksLoading
        ? null
        : (blocks?.length ?? Number(chainStatus?.totalBlocks ?? 0)),
      icon: Layers,
      colorClass: "bg-accent/10 text-accent",
    },
    {
      label: "Transactions",
      value: txLoading ? null : (transactions?.length ?? 0),
      icon: TrendingUp,
      colorClass: "bg-secondary/10 text-secondary",
    },
    {
      label: "Network Status",
      value: chainLoading ? null : networkStatus,
      icon: Activity,
      colorClass: chainStatus?.isValid
        ? "bg-emerald-100 text-emerald-600"
        : "bg-destructive/10 text-destructive",
    },
  ];

  return (
    <div className="p-4 lg:p-6 space-y-8" data-ocid="dashboard.page">
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <motion.div
        className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div>
          <h2 className="font-display font-bold text-2xl lg:text-3xl text-foreground">
            Dashboard
          </h2>
          <p className="text-muted-foreground text-sm mt-1">
            Overview of your land registry blockchain
          </p>
        </div>

        {principal && (
          <div
            className="flex items-center gap-2 flex-wrap"
            data-ocid="dashboard.user_info"
          >
            <Badge variant={roleBadgeVariant(roleLabel)} className="text-xs">
              {roleLabel}
            </Badge>
            <code
              className="text-xs bg-muted/60 border border-border rounded-md px-2.5 py-1 font-mono text-muted-foreground truncate max-w-[180px] sm:max-w-none"
              title={principal}
            >
              {truncatePrincipal(principal)}
            </code>
          </div>
        )}
      </motion.div>

      {/* ── Stats ──────────────────────────────────────────────────────────── */}
      <section data-ocid="dashboard.stats.section">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((stat, i) => (
            <StatCard
              key={stat.label}
              {...stat}
              isLoading={chainLoading && landsLoading}
              index={i}
            />
          ))}
        </div>
      </section>

      {/* ── Feature Grid ───────────────────────────────────────────────────── */}
      <section data-ocid="dashboard.features.section">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold text-foreground text-lg">
            Features
          </h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {FEATURES.map((feature, i) => (
            <FeatureCard
              key={feature.path}
              feature={feature}
              index={i}
              onClick={() => navigate({ to: feature.path })}
            />
          ))}
        </div>
      </section>

      {/* ── Recent Activity ─────────────────────────────────────────────────── */}
      <section data-ocid="dashboard.activity.section">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-semibold text-foreground text-lg">
            Recent Activity
          </h3>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                refetchTx();
                refetchLands();
              }}
              className="h-8 w-8 p-0"
              aria-label="Refresh activity"
              data-ocid="dashboard.refresh_button"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigate({ to: "/blocks" })}
              data-ocid="dashboard.view_blocks_button"
            >
              View Blocks
            </Button>
          </div>
        </div>

        {txLoading ? (
          <div
            className="space-y-2.5"
            data-ocid="dashboard.activity.loading_state"
          >
            {[1, 2, 3, 4, 5].map((n) => (
              <Skeleton key={n} className="h-16 w-full rounded-xl" />
            ))}
          </div>
        ) : transactions && transactions.length > 0 ? (
          <div className="space-y-2.5">
            {transactions.slice(0, 5).map((tx, i) => (
              <motion.div
                key={tx.id}
                className="card-elevated rounded-xl px-4 py-3 flex items-center gap-3 hover:border-primary/20 transition-smooth"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                data-ocid={`dashboard.transaction.item.${i + 1}`}
              >
                <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Hash className="h-4 w-4 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-foreground truncate">
                    Land #{tx.landId.slice(0, 14)}
                  </p>
                  <p className="text-xs text-muted-foreground font-mono">
                    Block #{tx.blockIndex.toString()} ·{" "}
                    {tx.blockHash.slice(0, 12)}…
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      tx.status === "Confirmed"
                        ? "bg-emerald-100 text-emerald-700"
                        : tx.status === "Pending"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-destructive/10 text-destructive"
                    }`}
                  >
                    {tx.status}
                  </span>
                  <span className="text-[10px] text-muted-foreground">
                    {timeSince(tx.transactionDate)}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div
            className="card-elevated rounded-xl py-14 flex flex-col items-center justify-center text-center"
            data-ocid="dashboard.activity.empty_state"
          >
            <div className="h-12 w-12 rounded-full bg-muted/60 flex items-center justify-center mb-3">
              <ArrowRightLeft className="h-5 w-5 text-muted-foreground/60" />
            </div>
            <p className="font-medium text-foreground text-sm">
              No transactions yet
            </p>
            <p className="text-muted-foreground text-xs mt-1">
              Register a land parcel to get started
            </p>
            <Button
              size="sm"
              className="mt-4"
              onClick={() => navigate({ to: "/lands/register" })}
              data-ocid="dashboard.activity.register_land_button"
            >
              Register Land
            </Button>
          </div>
        )}
      </section>

      {/* ── Chain Status Quick Summary ──────────────────────────────────────── */}
      <section data-ocid="dashboard.chain_summary.section">
        <Card className="card-elevated" data-ocid="dashboard.chain_status.card">
          <CardHeader className="pb-2 pt-4 px-5">
            <CardTitle className="text-sm font-semibold flex items-center gap-2 text-foreground">
              <Activity className="h-4 w-4 text-accent" />
              Blockchain Health
              {chainStatus && (
                <span
                  className={`ml-auto flex items-center gap-1.5 text-xs font-medium ${chainStatus.isValid ? "text-emerald-600" : "text-destructive"}`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${chainStatus.isValid ? "bg-emerald-500 animate-pulse" : "bg-destructive"}`}
                  />
                  {chainStatus.isValid ? "Healthy" : "Error"}
                </span>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent className="px-5 pb-5">
            {chainLoading ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((n) => (
                  <Skeleton key={n} className="h-10" />
                ))}
              </div>
            ) : chainStatus ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div className="space-y-0.5">
                  <p className="text-muted-foreground text-xs">Total Blocks</p>
                  <p className="font-bold text-foreground text-lg">
                    {Number(chainStatus.totalBlocks)}
                  </p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-muted-foreground text-xs">Pending Txns</p>
                  <p className="font-bold text-foreground text-lg">
                    {Number(chainStatus.pendingTransactions)}
                  </p>
                </div>
                <div className="space-y-0.5">
                  <p className="text-muted-foreground text-xs">Chain Valid</p>
                  <p
                    className={`font-bold text-lg flex items-center gap-1.5 ${chainStatus.isValid ? "text-emerald-600" : "text-destructive"}`}
                  >
                    {chainStatus.isValid ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" /> Valid
                      </>
                    ) : (
                      <>✗ Invalid</>
                    )}
                  </p>
                </div>
                <div className="space-y-0.5 min-w-0">
                  <p className="text-muted-foreground text-xs">
                    Last Block Hash
                  </p>
                  <p className="font-mono text-foreground text-xs truncate">
                    {chainStatus.lastBlockHash
                      ? `${chainStatus.lastBlockHash.slice(0, 20)}…`
                      : "—"}
                  </p>
                </div>
              </div>
            ) : (
              <p
                className="text-muted-foreground text-sm"
                data-ocid="dashboard.chain_status.error_state"
              >
                Unable to load chain status
              </p>
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
