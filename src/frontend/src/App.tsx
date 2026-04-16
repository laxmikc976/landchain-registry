import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Toaster } from "sonner";
import { Layout } from "./components/Layout";
import { AuthProvider, useAuth } from "./providers/AuthProvider";

import { Skeleton } from "@/components/ui/skeleton";
// Lazy page imports replaced with inline placeholder pages for foundation
// Full pages will be implemented in page tasks
import { Suspense, lazy } from "react";

const LandingPage = lazy(() => import("./pages/LandingPage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const LandsPage = lazy(() => import("./pages/LandsPage"));
const RegisterLandPage = lazy(() => import("./pages/RegisterLandPage"));
const LandDetailPage = lazy(() => import("./pages/LandDetailPage"));
const TransferPage = lazy(() => import("./pages/TransferPage"));
const BlocksPage = lazy(() => import("./pages/BlocksPage"));
const StatusPage = lazy(() => import("./pages/StatusPage"));
const PermissionsPage = lazy(() => import("./pages/PermissionsPage"));

function PageLoader() {
  return (
    <div className="p-6 space-y-4">
      <Skeleton className="h-8 w-64" />
      <Skeleton className="h-48 w-full" />
      <div className="grid grid-cols-3 gap-4">
        <Skeleton className="h-32" />
        <Skeleton className="h-32" />
        <Skeleton className="h-32" />
      </div>
    </div>
  );
}

function ProtectedLayout() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <Layout>
        <PageLoader />
      </Layout>
    );
  }

  if (!isAuthenticated) {
    throw redirect({ to: "/" });
  }

  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </Layout>
  );
}

// Root route
const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Toaster richColors position="top-right" />
    </>
  ),
});

// Public landing route
const landingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <LandingPage />
    </Suspense>
  ),
});

// Protected layout route
const protectedRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "protected",
  component: ProtectedLayout,
});

const dashboardRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/dashboard",
  component: DashboardPage,
});

const landsRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/lands",
  component: LandsPage,
});

const registerLandRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/lands/register",
  component: RegisterLandPage,
});

const landDetailRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/lands/$landId",
  component: LandDetailPage,
});

const transferRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/transfer",
  component: TransferPage,
});

const blocksRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/blocks",
  component: BlocksPage,
});

const statusRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/status",
  component: StatusPage,
});

const permissionsRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: "/permissions",
  component: PermissionsPage,
});

const routeTree = rootRoute.addChildren([
  landingRoute,
  protectedRoute.addChildren([
    dashboardRoute,
    landsRoute,
    registerLandRoute,
    landDetailRoute,
    transferRoute,
    blocksRoute,
    statusRoute,
    permissionsRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
