import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  AlertTriangle,
  Box,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Hash,
  Layers,
  Link2,
} from "lucide-react";
import { useState } from "react";
import { useGetBlockchainStatus, useGetBlocks } from "../hooks/useBackend";
import type { Block } from "../types";

// ─── helpers ─────────────────────────────────────────────────────────────────

function formatTs(ts: bigint): string {
  return new Date(Number(ts / 1_000_000n)).toLocaleString();
}

function shortHash(hash: string, len = 8): string {
  if (!hash || hash.length <= len * 2 + 3) return hash;
  return `${hash.slice(0, len)}…${hash.slice(-len)}`;
}

// ─── small components ─────────────────────────────────────────────────────────

function HashCell({ hash }: { hash: string }) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span className="font-mono text-xs text-primary cursor-pointer hover:underline underline-offset-2">
            {shortHash(hash)}
          </span>
        </TooltipTrigger>
        <TooltipContent side="top" className="max-w-xs break-all">
          <p className="font-mono text-xs">{hash}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

function StatCard({
  icon,
  label,
  value,
  accentClass,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
  accentClass?: string;
}) {
  return (
    <Card className="card-elevated">
      <CardContent className="flex items-center gap-4 pt-5 pb-4">
        <div
          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${accentClass ?? "bg-primary/10 text-primary"}`}
        >
          {icon}
        </div>
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground font-medium">{label}</p>
          <div className="text-xl font-semibold text-foreground truncate">
            {value}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function TableSkeleton({ cols }: { cols: number }) {
  return (
    <>
      {Array.from({ length: 5 }, (_, i) => `skel-${i}`).map((key) => (
        <tr key={key} className="border-b border-border">
          {Array.from({ length: cols }, (__, j) => `cell-${j}`).map((ckey) => (
            <td key={ckey} className="px-3 py-3">
              <Skeleton className="h-4 w-full" />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}

// ─── transaction-view row ─────────────────────────────────────────────────────

function TxRow({ block, idx }: { block: Block; idx: number }) {
  const [expanded, setExpanded] = useState(false);
  const isGenesis = block.index === 0n;

  return (
    <>
      <tr
        data-ocid={`blocks.tx_row.${idx + 1}`}
        className="border-b border-border hover:bg-muted/40 transition-colors cursor-pointer border-l-4 border-l-primary"
        onClick={() => setExpanded((x) => !x)}
        onKeyDown={(e) => e.key === "Enter" && setExpanded((x) => !x)}
        tabIndex={0}
      >
        <td className="pl-3 pr-1 py-3 w-8">
          <span className="text-muted-foreground">
            {expanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </span>
        </td>
        <td className="px-3 py-3 font-mono text-sm">
          <div className="flex items-center gap-2">
            <span className="text-foreground">#{block.index.toString()}</span>
            {isGenesis && (
              <Badge
                variant="outline"
                className="text-[10px] border-primary text-primary font-bold px-1.5 py-0"
              >
                GENESIS
              </Badge>
            )}
          </div>
        </td>
        <td className="px-3 py-3 text-sm font-medium text-foreground max-w-[120px]">
          <span className="font-mono text-xs">
            {block.data.landId || (
              <span className="text-muted-foreground">—</span>
            )}
          </span>
        </td>
        <td className="px-3 py-3 text-xs font-mono text-muted-foreground max-w-[120px] truncate">
          {block.data.fromOwner ? (
            shortHash(block.data.fromOwner, 6)
          ) : (
            <span className="italic text-muted-foreground">Genesis</span>
          )}
        </td>
        <td className="px-3 py-3 text-xs font-mono text-muted-foreground max-w-[120px] truncate">
          {block.data.toOwner ? (
            shortHash(block.data.toOwner, 6)
          ) : (
            <span className="text-muted-foreground">—</span>
          )}
        </td>
        <td className="px-3 py-3">
          <Badge
            variant="outline"
            className={
              block.data.action === "REGISTER"
                ? "bg-accent/15 text-accent-foreground border-accent/40 text-[11px]"
                : isGenesis
                  ? "bg-muted text-muted-foreground border-border text-[11px]"
                  : "bg-primary/10 text-primary border-primary/30 text-[11px]"
            }
          >
            {block.data.action || "GENESIS"}
          </Badge>
        </td>
        <td className="px-3 py-3 text-xs text-muted-foreground whitespace-nowrap">
          {formatTs(block.timestamp)}
        </td>
        <td className="px-3 py-3">
          <HashCell hash={block.hash} />
        </td>
      </tr>
      {expanded && (
        <tr className="bg-muted/30 border-l-4 border-l-primary/40">
          <td colSpan={8} className="px-6 py-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">
                  Block Hash
                </span>
                <p className="font-mono text-foreground break-all mt-1 leading-relaxed">
                  {block.hash}
                </p>
              </div>
              <div>
                <span className="font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">
                  Previous Hash
                </span>
                <p className="font-mono text-foreground break-all mt-1 leading-relaxed">
                  {block.previousHash}
                </p>
              </div>
              <div>
                <span className="font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">
                  Transaction ID
                </span>
                <p className="font-mono text-foreground break-all mt-1">
                  {block.data.transactionId || "N/A"}
                </p>
              </div>
              <div>
                <span className="font-semibold text-muted-foreground uppercase tracking-wider text-[10px]">
                  Block Timestamp
                </span>
                <p className="text-foreground mt-1">
                  {formatTs(block.timestamp)}
                </p>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

// ─── raw-block row ─────────────────────────────────────────────────────────────

function RawRow({ block, idx }: { block: Block; idx: number }) {
  const [expanded, setExpanded] = useState(false);
  const isGenesis = block.index === 0n;

  const rawObj = {
    index: block.index.toString(),
    hash: block.hash,
    previousHash: block.previousHash,
    timestamp: block.timestamp.toString(),
    data: {
      landId: block.data.landId,
      action: block.data.action,
      fromOwner: block.data.fromOwner,
      toOwner: block.data.toOwner,
      transactionId: block.data.transactionId,
      timestamp: block.data.timestamp.toString(),
    },
  };

  return (
    <>
      <tr
        data-ocid={`blocks.raw_row.${idx + 1}`}
        className="border-b border-border hover:bg-muted/40 transition-colors cursor-pointer border-l-4 border-l-primary"
        onClick={() => setExpanded((x) => !x)}
        onKeyDown={(e) => e.key === "Enter" && setExpanded((x) => !x)}
        tabIndex={0}
      >
        <td className="pl-3 pr-1 py-3 w-8">
          <span className="text-muted-foreground">
            {expanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </span>
        </td>
        <td className="px-3 py-3 font-mono text-sm">
          <div className="flex items-center gap-2">
            <span>#{block.index.toString()}</span>
            {isGenesis && (
              <Badge
                variant="outline"
                className="text-[10px] border-primary text-primary font-bold px-1.5 py-0"
              >
                GENESIS
              </Badge>
            )}
          </div>
        </td>
        <td className="px-3 py-3">
          <HashCell hash={block.hash} />
        </td>
        <td className="px-3 py-3">
          <HashCell hash={block.previousHash} />
        </td>
        <td className="px-3 py-3 text-xs text-muted-foreground whitespace-nowrap">
          {formatTs(block.timestamp)}
        </td>
        <td className="px-3 py-3">
          <Badge variant="outline" className="text-[11px]">
            {block.data.action || "GENESIS"}
          </Badge>
        </td>
      </tr>
      {expanded && (
        <tr className="bg-muted/30 border-l-4 border-l-primary/40">
          <td colSpan={6} className="px-6 py-4">
            <pre className="font-mono text-xs text-foreground bg-card border border-border rounded-lg p-4 overflow-x-auto whitespace-pre-wrap break-all leading-relaxed">
              {JSON.stringify(rawObj, null, 2)}
            </pre>
          </td>
        </tr>
      )}
    </>
  );
}

// ─── page ──────────────────────────────────────────────────────────────────────

export default function BlocksPage() {
  const { data: blocks, isLoading: blocksLoading } = useGetBlocks();
  const { data: status, isLoading: statusLoading } = useGetBlockchainStatus();
  const [activeTab, setActiveTab] = useState<"transactions" | "raw">(
    "transactions",
  );

  const totalBlocks = status?.totalBlocks ?? BigInt(blocks?.length ?? 0);
  const isValid = status?.isValid ?? true;
  const lastHash = status?.lastBlockHash ?? "";

  return (
    <div className="space-y-6 pb-10" data-ocid="blocks.page">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-display font-semibold text-foreground flex items-center gap-2">
          <Layers className="w-6 h-6 text-primary" />
          Blockchain Ledger
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Immutable record of all land transactions stored on-chain
        </p>
      </div>

      {/* Chain validity banner */}
      {!statusLoading && (
        <div
          data-ocid="blocks.chain_validity_banner"
          className={`flex items-center gap-3 px-4 py-3 rounded-lg border text-sm font-medium ${
            isValid
              ? "bg-emerald-50 border-emerald-200 text-emerald-700"
              : "bg-red-50 border-red-200 text-red-700"
          }`}
        >
          {isValid ? (
            <>
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              Chain Validated — All blocks are intact and tamper-proof
            </>
          ) : (
            <>
              <AlertTriangle className="w-5 h-5 shrink-0" />
              Chain Invalid — Integrity check failed. Immediate review required.
            </>
          )}
        </div>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          icon={<Layers className="w-5 h-5" />}
          label="Total Blocks"
          value={
            statusLoading ? (
              <Skeleton className="h-6 w-16" />
            ) : (
              totalBlocks.toString()
            )
          }
        />
        <StatCard
          icon={<CheckCircle2 className="w-5 h-5" />}
          label="Chain Status"
          accentClass={
            statusLoading
              ? "bg-muted text-muted-foreground"
              : isValid
                ? "bg-emerald-100 text-emerald-700"
                : "bg-red-100 text-red-700"
          }
          value={
            statusLoading ? (
              <Skeleton className="h-6 w-20" />
            ) : isValid ? (
              <span className="text-emerald-600">Valid</span>
            ) : (
              <span className="text-red-600">Invalid</span>
            )
          }
        />
        <StatCard
          icon={<Hash className="w-5 h-5" />}
          label="Last Block Hash"
          value={
            statusLoading ? (
              <Skeleton className="h-6 w-28" />
            ) : lastHash ? (
              <span className="font-mono text-sm">{shortHash(lastHash)}</span>
            ) : (
              <span className="text-muted-foreground text-sm">N/A</span>
            )
          }
        />
      </div>

      {/* Block explorer tabs */}
      <Card className="card-elevated overflow-hidden">
        <CardHeader className="pb-0 border-b border-border bg-muted/20 pt-4">
          <div className="flex items-center justify-between flex-wrap gap-3 pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Link2 className="w-4 h-4 text-primary" />
              Block Explorer
            </CardTitle>
            <Tabs
              value={activeTab}
              onValueChange={(v) => setActiveTab(v as "transactions" | "raw")}
            >
              <TabsList data-ocid="blocks.view_tabs">
                <TabsTrigger
                  value="transactions"
                  data-ocid="blocks.transaction_tab"
                >
                  Transaction View
                </TabsTrigger>
                <TabsTrigger value="raw" data-ocid="blocks.raw_tab">
                  Raw Block Data
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {activeTab === "transactions" ? (
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[760px]">
                <thead>
                  <tr className="bg-muted/40 text-muted-foreground text-xs uppercase tracking-wide border-b border-border">
                    <th className="pl-3 pr-1 py-3 w-8" />
                    <th className="px-3 py-3 text-left font-semibold">
                      Block #
                    </th>
                    <th className="px-3 py-3 text-left font-semibold">
                      Land ID
                    </th>
                    <th className="px-3 py-3 text-left font-semibold">
                      From Owner
                    </th>
                    <th className="px-3 py-3 text-left font-semibold">
                      To Owner
                    </th>
                    <th className="px-3 py-3 text-left font-semibold">
                      Action
                    </th>
                    <th className="px-3 py-3 text-left font-semibold">
                      Timestamp
                    </th>
                    <th className="px-3 py-3 text-left font-semibold">Hash</th>
                  </tr>
                </thead>
                <tbody>
                  {blocksLoading ? (
                    <TableSkeleton cols={8} />
                  ) : !blocks || blocks.length === 0 ? (
                    <tr>
                      <td
                        colSpan={8}
                        data-ocid="blocks.tx_empty_state"
                        className="px-6 py-16 text-center"
                      >
                        <Box className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-40" />
                        <p className="text-muted-foreground font-medium">
                          No blocks found
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Register a land parcel to create the first block
                        </p>
                      </td>
                    </tr>
                  ) : (
                    blocks.map((block, i) => (
                      <TxRow key={block.hash} block={block} idx={i} />
                    ))
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[620px]">
                <thead>
                  <tr className="bg-muted/40 text-muted-foreground text-xs uppercase tracking-wide border-b border-border">
                    <th className="pl-3 pr-1 py-3 w-8" />
                    <th className="px-3 py-3 text-left font-semibold">Index</th>
                    <th className="px-3 py-3 text-left font-semibold">Hash</th>
                    <th className="px-3 py-3 text-left font-semibold">
                      Previous Hash
                    </th>
                    <th className="px-3 py-3 text-left font-semibold">
                      Timestamp
                    </th>
                    <th className="px-3 py-3 text-left font-semibold">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {blocksLoading ? (
                    <TableSkeleton cols={6} />
                  ) : !blocks || blocks.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        data-ocid="blocks.raw_empty_state"
                        className="px-6 py-16 text-center"
                      >
                        <Box className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-40" />
                        <p className="text-muted-foreground font-medium">
                          No blocks in the chain yet
                        </p>
                      </td>
                    </tr>
                  ) : (
                    blocks.map((block, i) => (
                      <RawRow key={block.hash} block={block} idx={i} />
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
