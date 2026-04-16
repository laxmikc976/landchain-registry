import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { LayoutGrid, Plus, Search, X } from "lucide-react";
import { useState } from "react";
import { LandCard } from "../components/LandCard";
import { useGetAllLands, useSearchLands } from "../hooks/useBackend";
import type { LandRecord } from "../types";

function LandCardSkeleton() {
  return (
    <div className="card-elevated overflow-hidden">
      <Skeleton className="h-44 w-full" />
      <div className="p-4 space-y-3">
        <div className="flex justify-between gap-2">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-4 w-16" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Skeleton className="h-3 w-24" />
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-3 w-36 col-span-2" />
        </div>
        <Skeleton className="h-8 w-full" />
      </div>
    </div>
  );
}

function EmptyState({
  searchQuery,
  onRegister,
}: { searchQuery: string; onRegister: () => void }) {
  return (
    <div
      className="col-span-full flex flex-col items-center justify-center py-24 gap-4"
      data-ocid="lands.empty_state"
    >
      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
        <LayoutGrid className="h-8 w-8 text-primary" />
      </div>
      <div className="text-center space-y-1">
        <h3 className="text-lg font-display font-semibold text-foreground">
          {searchQuery ? "No lands found" : "No lands registered yet"}
        </h3>
        <p className="text-sm text-muted-foreground max-w-xs">
          {searchQuery
            ? `No results matched "${searchQuery}". Try a different search term.`
            : "Start building the land registry by registering the first parcel."}
        </p>
      </div>
      {!searchQuery && (
        <Button onClick={onRegister} data-ocid="lands.empty_register_button">
          <Plus className="h-4 w-4 mr-2" />
          Register Land
        </Button>
      )}
    </div>
  );
}

export default function LandsPage() {
  const [searchInput, setSearchInput] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  const navigate = useNavigate();

  const { data: allLands = [], isLoading: loadingAll } = useGetAllLands();
  const { data: searchResults = [], isFetching: searchFetching } =
    useSearchLands(activeQuery);

  const isSearching = activeQuery.trim().length > 0;
  const lands: LandRecord[] = isSearching ? searchResults : allLands;
  const isLoading = isSearching ? searchFetching : loadingAll;

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setActiveQuery(searchInput.trim());
  }

  function clearSearch() {
    setSearchInput("");
    setActiveQuery("");
  }

  return (
    <div className="space-y-6" data-ocid="lands.page">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Land Registry
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Browse and manage registered land parcels
          </p>
        </div>
        <div className="flex items-center gap-3">
          {!isLoading && (
            <Badge
              variant="outline"
              className="text-xs border-border text-muted-foreground"
            >
              {lands.length} {lands.length === 1 ? "parcel" : "parcels"}
            </Badge>
          )}
          <Button
            onClick={() => navigate({ to: "/lands/register" })}
            size="sm"
            data-ocid="lands.register_button"
          >
            <Plus className="h-4 w-4 mr-1.5" />
            Register Land
          </Button>
        </div>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="flex items-center gap-2">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            className="pl-9 pr-9"
            placeholder="Search by ID, location, or owner…"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            data-ocid="lands.search_input"
          />
          {searchInput && (
            <button
              type="button"
              onClick={clearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <Button
          type="submit"
          variant="outline"
          size="sm"
          data-ocid="lands.search_submit"
        >
          Search
        </Button>
        {isSearching && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={clearSearch}
            data-ocid="lands.clear_search"
          >
            Clear
          </Button>
        )}
      </form>

      {isSearching && !searchFetching && (
        <p className="text-sm text-muted-foreground -mt-2">
          Results for{" "}
          <span className="font-medium text-foreground">"{activeQuery}"</span>
        </p>
      )}

      {/* Grid */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        data-ocid="lands.list"
      >
        {isLoading ? (
          Array.from({ length: 6 }, (_, i) => `skel-${i}`).map((k) => (
            <LandCardSkeleton key={k} />
          ))
        ) : lands.length === 0 ? (
          <EmptyState
            searchQuery={activeQuery}
            onRegister={() => navigate({ to: "/lands/register" })}
          />
        ) : (
          lands.map((land, i) => (
            <LandCard
              key={land.id}
              land={land}
              index={i + 1}
              onView={(id) =>
                navigate({ to: "/lands/$landId", params: { landId: id } })
              }
            />
          ))
        )}
      </div>
    </div>
  );
}
