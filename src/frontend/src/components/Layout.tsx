import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Activity,
  ArrowRightLeft,
  Blocks,
  ChevronRight,
  LayoutDashboard,
  LogIn,
  LogOut,
  MapIcon,
  Menu,
  PlusSquare,
  ShieldCheck,
  User,
  X,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../providers/AuthProvider";

const NAV_ITEMS = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "Land Registry", path: "/lands", icon: MapIcon },
  { label: "Register Land", path: "/lands/register", icon: PlusSquare },
  { label: "Transfer Ownership", path: "/transfer", icon: ArrowRightLeft },
  { label: "Blockchain Viewer", path: "/blocks", icon: Blocks },
  { label: "Chain Status", path: "/status", icon: Activity },
  { label: "Permissions", path: "/permissions", icon: ShieldCheck },
];

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticated, principal, login, logout } = useAuth();
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="min-h-screen bg-background flex">
      {/* Mobile overlay */}
      {sidebarOpen && (
        // eslint-disable-next-line jsx-a11y/no-static-element-interactions
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={closeSidebar}
          onKeyDown={(e) => e.key === "Escape" && closeSidebar()}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 w-64 bg-card border-r border-border flex flex-col transition-transform duration-300 lg:translate-x-0 lg:static lg:z-auto",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-border shrink-0">
          <Link
            to="/"
            onClick={closeSidebar}
            className="flex items-center gap-2.5"
          >
            <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
              <Blocks className="h-4 w-4 text-primary-foreground" />
            </div>
            <div>
              <p className="font-display font-bold text-sm text-foreground leading-tight">
                LandChain
              </p>
              <p className="text-[10px] text-muted-foreground leading-tight">
                Registry System
              </p>
            </div>
          </Link>
          <button
            type="button"
            className="lg:hidden p-1 rounded text-muted-foreground hover:text-foreground"
            onClick={closeSidebar}
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-0.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              currentPath === item.path ||
              (item.path !== "/" && currentPath.startsWith(item.path));
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeSidebar}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-smooth group",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
                data-ocid={`nav.${item.label.toLowerCase().replace(/\s+/g, "_")}.link`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="flex-1 truncate">{item.label}</span>
                {isActive && <ChevronRight className="h-3 w-3 shrink-0" />}
              </Link>
            );
          })}
        </nav>

        {/* User section */}
        <div className="border-t border-border p-3 shrink-0">
          {isAuthenticated ? (
            <div className="space-y-2">
              <div className="flex items-center gap-2.5 px-2 py-1.5">
                <div className="h-7 w-7 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                  <User className="h-3.5 w-3.5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-foreground truncate">
                    Connected
                  </p>
                  <p className="text-[10px] text-muted-foreground font-mono truncate">
                    {principal?.slice(0, 14)}…
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                onClick={logout}
                data-ocid="nav.logout_button"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Sign Out
              </Button>
            </div>
          ) : (
            <Button
              size="sm"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth"
              onClick={login}
              data-ocid="nav.login_button"
            >
              <LogIn className="h-4 w-4 mr-2" />
              Connect Identity
            </Button>
          )}
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-16 bg-card border-b border-border flex items-center justify-between px-4 lg:px-6 shrink-0 shadow-xs sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="lg:hidden p-1.5 rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-muted transition-smooth"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              data-ocid="nav.hamburger_button"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="font-display font-semibold text-foreground text-base lg:text-lg truncate">
              {NAV_ITEMS.find((i) => currentPath.startsWith(i.path))?.label ??
                "LandChain"}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <div className="flex items-center gap-2 hidden md:flex">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs text-muted-foreground font-mono">
                  {principal?.slice(0, 10)}…
                </span>
              </div>
            ) : (
              <Button
                size="sm"
                variant="outline"
                className="border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground transition-smooth hidden md:flex"
                onClick={login}
                data-ocid="header.login_button"
              >
                <LogIn className="h-4 w-4 mr-1.5" />
                Sign In
              </Button>
            )}
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-background">{children}</main>

        {/* Footer */}
        <footer className="bg-card border-t border-border px-4 lg:px-6 py-3 shrink-0">
          <p className="text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
