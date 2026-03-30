import { createRootRoute, createRoute, redirect } from "@tanstack/react-router";
import RootLayout from "./layouts/RootLayout";
import AIDoctorPage from "./pages/AIDoctorPage";
import BookDoctorPage from "./pages/BookDoctorPage";
import DashboardPage from "./pages/DashboardPage";
import EmergencyPage from "./pages/EmergencyPage";
import HeartbeatPage from "./pages/HeartbeatPage";
import HistoryPage from "./pages/HistoryPage";
import LoginPage from "./pages/LoginPage";
import MedicationsPage from "./pages/MedicationsPage";
import MedicineShopPage from "./pages/MedicineShopPage";
import ProfilePage from "./pages/ProfilePage";
import ReportsPage from "./pages/ReportsPage";

const rootRoute = createRootRoute({
  component: RootLayout,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LoginPage,
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: DashboardPage,
});

const medicationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/medications",
  component: MedicationsPage,
});

const historyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/history",
  component: HistoryPage,
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: ProfilePage,
});

const emergencyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/emergency",
  component: EmergencyPage,
});

const heartbeatRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/heartbeat",
  component: HeartbeatPage,
});

const aiDoctorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/ai-doctor",
  component: AIDoctorPage,
});

const reportsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/reports",
  component: ReportsPage,
});

const bookDoctorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/book-doctor",
  component: BookDoctorPage,
});

const medicineShopRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/medicine-shop",
  component: MedicineShopPage,
});

export const routeTree = rootRoute.addChildren([
  loginRoute,
  dashboardRoute,
  medicationsRoute,
  historyRoute,
  profileRoute,
  emergencyRoute,
  heartbeatRoute,
  aiDoctorRoute,
  reportsRoute,
  bookDoctorRoute,
  medicineShopRoute,
]);
