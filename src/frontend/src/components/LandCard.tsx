import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DollarSign, ExternalLink, MapPin, Ruler, User } from "lucide-react";
import type { LandRecord } from "../types";
import { StatusBadge } from "./StatusBadge";

interface LandCardProps {
  land: LandRecord;
  index: number;
  onView?: (id: string) => void;
}

const FALLBACK_IMAGE = "/assets/generated/land-hero.dim_1200x600.jpg";

export function LandCard({ land, index, onView }: LandCardProps) {
  const imgSrc = land.imageUrl || FALLBACK_IMAGE;

  return (
    <Card
      className="card-elevated overflow-hidden hover:shadow-elevated transition-smooth group"
      data-ocid={`land.item.${index}`}
    >
      <div className="relative h-44 overflow-hidden bg-muted">
        <img
          src={imgSrc}
          alt={`Land plot at ${land.location}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
          onError={(e) => {
            (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
          }}
        />
        <div className="absolute top-2 right-2">
          <StatusBadge status={land.status} />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black/50 to-transparent" />
        <p className="absolute bottom-2 left-3 text-white text-xs font-mono font-medium">
          #{land.id.slice(0, 8)}
        </p>
      </div>

      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-semibold text-foreground text-sm line-clamp-1 flex-1">
            {land.location}
          </h3>
          <span className="text-primary font-bold text-sm whitespace-nowrap">
            ${land.price.toLocaleString()}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5 min-w-0">
            <User className="h-3.5 w-3.5 shrink-0 text-primary/70" />
            <span className="truncate">{land.ownerName}</span>
          </div>
          <div className="flex items-center gap-1.5 min-w-0">
            <Ruler className="h-3.5 w-3.5 shrink-0 text-accent/70" />
            <span>{land.area.toLocaleString()} m²</span>
          </div>
          <div className="flex items-center gap-1.5 min-w-0 col-span-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-secondary/80" />
            <span className="truncate">
              {land.latitude.toFixed(4)}, {land.longitude.toFixed(4)}
            </span>
          </div>
        </div>

        {onView && (
          <Button
            size="sm"
            variant="outline"
            className="w-full mt-1 border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
            onClick={() => onView(land.id)}
            data-ocid={`land.view_button.${index}`}
          >
            <ExternalLink className="h-3.5 w-3.5 mr-1.5" />
            View Details
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
