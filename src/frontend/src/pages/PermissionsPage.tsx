import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Principal } from "@icp-sdk/core/principal";
import {
  AlertCircle,
  Eye,
  FileEdit,
  KeyRound,
  Layers,
  Lock,
  Shield,
  Trash2,
  UserCog,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useGetAllLands,
  useGetPermissions,
  useGetUserRole,
  useGrantPermission,
  useRevokePermission,
} from "../hooks/useBackend";
import { useAuth } from "../providers/AuthProvider";
import type { LandId, Permission, UserRole } from "../types";

// ─── helpers ──────────────────────────────────────────────────────────────────

const ACCESS_LEVELS = [
  { value: "View", label: "View", icon: Eye },
  { value: "Edit", label: "Edit", icon: FileEdit },
  { value: "Full", label: "Full Access", icon: KeyRound },
] as const;

function accessBadge(level: string) {
  const colorMap: Record<string, string> = {
    View: "bg-sky-100 text-sky-700 border-sky-200",
    Edit: "bg-amber-100 text-amber-700 border-amber-200",
    Full: "bg-primary/10 text-primary border-primary/30",
  };
  return (
    <Badge
      variant="outline"
      className={`text-xs font-medium ${colorMap[level] ?? "bg-muted text-foreground"}`}
    >
      {level}
    </Badge>
  );
}

function RoleBadge({ role }: { role: UserRole | null | undefined }) {
  if (!role) return null;
  return (
    <Badge
      variant="outline"
      className={
        role === "Admin"
          ? "border-primary text-primary bg-primary/10 font-semibold"
          : "border-border text-muted-foreground"
      }
    >
      <Shield className="w-3 h-3 mr-1" />
      {role}
    </Badge>
  );
}

function formatTs(ts: bigint): string {
  return new Date(Number(ts / 1_000_000n)).toLocaleDateString();
}

// ─── permissions table ────────────────────────────────────────────────────────

function PermissionsTable({
  landId,
  isAdmin,
}: {
  landId: LandId;
  isAdmin: boolean;
}) {
  const { data: permissions, isLoading } = useGetPermissions(landId);
  const revoke = useRevokePermission();

  async function handleRevoke(perm: Permission) {
    try {
      const result = await revoke.mutateAsync({
        userId: perm.userId,
        landId: perm.landId,
      });
      if (result.__kind__ === "ok") {
        toast.success("Permission revoked");
      } else {
        toast.error("Failed to revoke permission");
      }
    } catch {
      toast.error("Revoke failed");
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-2 px-4 pb-4 pt-2">
        {Array.from({ length: 3 }, (_, i) => `perm-skel-${i}`).map((k) => (
          <Skeleton key={k} className="h-10 w-full" />
        ))}
      </div>
    );
  }

  if (!permissions || permissions.length === 0) {
    return (
      <div
        data-ocid="permissions.land_empty_state"
        className="px-6 py-12 text-center"
      >
        <Users className="w-8 h-8 text-muted-foreground mx-auto mb-2 opacity-50" />
        <p className="text-muted-foreground text-sm font-medium">
          No active permissions for this land
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Use the form to grant access to users
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm min-w-[520px]">
        <thead>
          <tr className="bg-muted/40 text-muted-foreground text-xs uppercase tracking-wide border-b border-border">
            <th className="px-4 py-2.5 text-left font-semibold">
              User Principal
            </th>
            <th className="px-4 py-2.5 text-left font-semibold">
              Access Level
            </th>
            <th className="px-4 py-2.5 text-left font-semibold">Granted On</th>
            {isAdmin && (
              <th className="px-4 py-2.5 text-right font-semibold">Actions</th>
            )}
          </tr>
        </thead>
        <tbody>
          {permissions.map((perm, i) => (
            <tr
              key={`${perm.userId.toString()}-${perm.landId}-${i}`}
              data-ocid={`permissions.perm_row.${i + 1}`}
              className="border-b border-border hover:bg-muted/20 transition-colors"
            >
              <td className="px-4 py-3 font-mono text-xs text-foreground max-w-[220px] truncate">
                {perm.userId.toString()}
              </td>
              <td className="px-4 py-3">{accessBadge(perm.accessLevel)}</td>
              <td className="px-4 py-3 text-xs text-muted-foreground">
                {formatTs(perm.grantedAt)}
              </td>
              {isAdmin && (
                <td className="px-4 py-3 text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    data-ocid={`permissions.revoke_button.${i + 1}`}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10 h-7 px-2 text-xs"
                    onClick={() => handleRevoke(perm)}
                    disabled={revoke.isPending}
                  >
                    <Trash2 className="w-3.5 h-3.5 mr-1" />
                    Revoke
                  </Button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── page ──────────────────────────────────────────────────────────────────────

export default function PermissionsPage() {
  const { principal } = useAuth();
  const { data: lands, isLoading: landsLoading } = useGetAllLands();
  const grantPermission = useGrantPermission();

  // Resolve current user's principal + role
  let userPrincipal: ReturnType<typeof Principal.fromText> | undefined;
  try {
    if (principal) userPrincipal = Principal.fromText(principal);
  } catch {
    userPrincipal = undefined;
  }

  const { data: userRole, isLoading: roleLoading } =
    useGetUserRole(userPrincipal);
  const isAdmin = userRole === "Admin";

  // Grant form state
  const [grantLandId, setGrantLandId] = useState("");
  const [userInput, setUserInput] = useState("");
  const [accessLevel, setAccessLevel] = useState<string>("View");

  // Active permissions filter
  const [viewLandId, setViewLandId] = useState("");

  async function handleGrant(e: React.FormEvent) {
    e.preventDefault();
    if (!grantLandId || !userInput.trim() || !accessLevel) {
      toast.error("Please fill in all fields");
      return;
    }
    try {
      const targetPrincipal = Principal.fromText(userInput.trim());
      const result = await grantPermission.mutateAsync({
        userId: targetPrincipal,
        landId: grantLandId,
        accessLevel,
      });
      if (result.__kind__ === "ok") {
        toast.success("Permission granted successfully");
        setUserInput("");
        setGrantLandId("");
        setAccessLevel("View");
      } else {
        toast.error("Failed to grant permission");
      }
    } catch {
      toast.error("Invalid principal ID format");
    }
  }

  return (
    <div className="space-y-8 pb-10" data-ocid="permissions.page">
      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-display font-semibold text-foreground flex items-center gap-2">
            <Lock className="w-6 h-6 text-primary" />
            Permission Management
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Control who can view or edit land records
          </p>
        </div>
        <div
          className="flex items-center gap-2"
          data-ocid="permissions.role_badge"
        >
          {roleLoading ? (
            <Skeleton className="h-6 w-24" />
          ) : (
            <>
              <span className="text-xs text-muted-foreground">Your role:</span>
              <RoleBadge role={userRole as UserRole | null} />
            </>
          )}
        </div>
      </div>

      {/* Non-admin notice */}
      {!roleLoading && !isAdmin && (
        <div
          data-ocid="permissions.admin_notice"
          className="flex items-start gap-3 px-4 py-3 rounded-lg border border-amber-200 bg-amber-50 text-amber-700 text-sm"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span>
            <strong>View only:</strong> Only Administrators can grant or revoke
            permissions. Contact your system administrator for access changes.
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        {/* Grant permission form */}
        <Card
          className="card-elevated lg:col-span-2"
          data-ocid="permissions.grant_form_section"
        >
          <CardHeader className="pb-4 border-b border-border bg-muted/20">
            <CardTitle className="text-base flex items-center gap-2">
              <UserCog className="w-4 h-4 text-primary" />
              Grant Permission
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-5">
            <form onSubmit={handleGrant} className="space-y-5">
              {/* Land select */}
              <div className="space-y-1.5">
                <Label htmlFor="grant-land-select">Land Parcel</Label>
                {landsLoading ? (
                  <Skeleton className="h-9 w-full" />
                ) : (
                  <Select
                    value={grantLandId}
                    onValueChange={setGrantLandId}
                    disabled={!isAdmin}
                  >
                    <SelectTrigger
                      id="grant-land-select"
                      data-ocid="permissions.land_select"
                      className="input-ring"
                    >
                      <SelectValue placeholder="Select land ID…" />
                    </SelectTrigger>
                    <SelectContent>
                      {!lands || lands.length === 0 ? (
                        <SelectItem value="_none" disabled>
                          No lands registered
                        </SelectItem>
                      ) : (
                        lands.map((land) => (
                          <SelectItem key={land.id} value={land.id}>
                            <span className="font-mono text-xs">{land.id}</span>
                            {land.location && (
                              <span className="text-muted-foreground ml-2 text-xs">
                                — {land.location}
                              </span>
                            )}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                )}
              </div>

              {/* User principal input */}
              <div className="space-y-1.5">
                <Label htmlFor="user-principal">User Principal ID</Label>
                <Input
                  id="user-principal"
                  data-ocid="permissions.user_principal_input"
                  placeholder="aaaaa-aa…"
                  className="input-ring font-mono text-xs"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  disabled={!isAdmin}
                />
                <p className="text-xs text-muted-foreground">
                  Recipient's Internet Identity principal
                </p>
              </div>

              {/* Access level selector */}
              <div className="space-y-2">
                <Label>Access Level</Label>
                <div className="grid grid-cols-3 gap-2">
                  {ACCESS_LEVELS.map((level) => {
                    const Icon = level.icon;
                    const isActive = accessLevel === level.value;
                    return (
                      <button
                        key={level.value}
                        type="button"
                        data-ocid={`permissions.access_level_${level.value.toLowerCase()}`}
                        disabled={!isAdmin}
                        onClick={() => setAccessLevel(level.value)}
                        className={`flex flex-col items-center gap-1.5 p-3 rounded-lg border text-xs font-medium transition-smooth ${
                          isActive
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                        } disabled:opacity-50 disabled:cursor-not-allowed`}
                      >
                        <Icon className="w-4 h-4" />
                        {level.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <Button
                type="submit"
                data-ocid="permissions.grant_submit_button"
                className="w-full"
                disabled={
                  !isAdmin ||
                  grantPermission.isPending ||
                  !grantLandId ||
                  !userInput.trim()
                }
              >
                {grantPermission.isPending ? (
                  <span
                    data-ocid="permissions.grant_loading_state"
                    className="flex items-center gap-2"
                  >
                    <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Granting…
                  </span>
                ) : (
                  <>
                    <KeyRound className="w-4 h-4 mr-2" />
                    Grant Permission
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Active permissions table */}
        <Card
          className="card-elevated lg:col-span-3 overflow-hidden"
          data-ocid="permissions.active_section"
        >
          <CardHeader className="pb-4 border-b border-border bg-muted/20">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <CardTitle className="text-base flex items-center gap-2">
                <Layers className="w-4 h-4 text-primary" />
                Active Permissions
              </CardTitle>
              <div className="min-w-[180px]">
                {landsLoading ? (
                  <Skeleton className="h-8 w-full" />
                ) : (
                  <Select value={viewLandId} onValueChange={setViewLandId}>
                    <SelectTrigger
                      data-ocid="permissions.view_land_select"
                      className="input-ring text-xs h-8"
                    >
                      <SelectValue placeholder="Filter by land…" />
                    </SelectTrigger>
                    <SelectContent>
                      {!lands || lands.length === 0 ? (
                        <SelectItem value="_none" disabled>
                          No lands available
                        </SelectItem>
                      ) : (
                        lands.map((land) => (
                          <SelectItem key={land.id} value={land.id}>
                            <span className="font-mono text-xs">{land.id}</span>
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {!viewLandId ? (
              <div
                data-ocid="permissions.active_empty_state"
                className="px-6 py-16 text-center"
              >
                <Shield className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-40" />
                <p className="text-muted-foreground font-medium">
                  Select a land parcel to view its permissions
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Use the filter above to choose a land record
                </p>
              </div>
            ) : (
              <PermissionsTable landId={viewLandId} isAdmin={isAdmin} />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
