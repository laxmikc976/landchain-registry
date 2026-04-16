import { Card, CardContent } from "@/components/ui/card";
import { Clock, Database, Hash, Link2 } from "lucide-react";
import type { Block } from "../types";

interface BlockCardProps {
  block: Block;
  index: number;
}

function truncateHash(hash: string, chars = 8): string {
  if (hash.length <= chars * 2 + 3) return hash;
  return `${hash.slice(0, chars)}…${hash.slice(-chars)}`;
}

function formatTimestamp(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  return new Date(ms).toLocaleString();
}

export function BlockCard({ block, index }: BlockCardProps) {
  const isGenesis = block.index === 0n;

  return (
    <div
      className="card-block p-4 space-y-3 rounded-lg hover:shadow-elevated transition-smooth"
      data-ocid={`block.item.${index}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-md bg-primary/10 flex items-center justify-center">
            <Database className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">
              Block #{block.index.toString()}
            </p>
            {isGenesis && (
              <span className="text-xs text-accent font-medium">
                Genesis Block
              </span>
            )}
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground flex items-center gap-1 justify-end">
            <Clock className="h-3 w-3" />
            {formatTimestamp(block.timestamp)}
          </p>
        </div>
      </div>

      <div className="space-y-1.5 text-xs">
        <div className="flex items-start gap-2">
          <Hash className="h-3.5 w-3.5 text-primary/60 mt-0.5 shrink-0" />
          <div className="min-w-0">
            <span className="text-muted-foreground">Hash: </span>
            <code className="font-mono text-foreground break-all">
              {truncateHash(block.hash, 12)}
            </code>
          </div>
        </div>
        {!isGenesis && (
          <div className="flex items-start gap-2">
            <Link2 className="h-3.5 w-3.5 text-accent/60 mt-0.5 shrink-0" />
            <div className="min-w-0">
              <span className="text-muted-foreground">Prev: </span>
              <code className="font-mono text-foreground break-all">
                {truncateHash(block.previousHash, 12)}
              </code>
            </div>
          </div>
        )}
        <div className="flex items-center gap-2">
          <Database className="h-3.5 w-3.5 text-secondary/60 shrink-0" />
          <span className="text-muted-foreground">Land: </span>
          <code className="font-mono text-foreground truncate">
            {block.data.landId || "—"}
          </code>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground pl-5">Action: </span>
          <span className="font-medium text-foreground capitalize">
            {block.data.action || "—"}
          </span>
        </div>
      </div>
    </div>
  );
}
