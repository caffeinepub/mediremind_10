import { createRootRoute, createRoute } from "@tanstack/react-router";
import RootLayout from "./layouts/RootLayout";
import AIDoctorPage from "./pages/AIDoctorPage";
import BMICalculatorPage from "./pages/BMICalculatorPage";
import BookDoctorPage from "./pages/BookDoctorPage";
import DashboardPage from "./pages/DashboardPage";
import EmergencyPage from "./pages/EmergencyPage";
import FoodAnalyzerPage from "./pages/FoodAnalyzerPage";
import HeartbeatPage from "./pages/HeartbeatPage";
import HistoryPage from "./pages/HistoryPage";
import MedicationsPage from "./pages/MedicationsPage";
import MedicineShopPage from "./pages/MedicineShopPage";
import MoodTrackerPage from "./pages/MoodTrackerPage";
import ProfilePage from "./pages/ProfilePage";
import ReportsPage from "./pages/ReportsPage";
import SleepTrackerPage from "./pages/SleepTrackerPage";
import SmartWatchPage from "./pages/SmartWatchPage";
import WaterTrackerPage from "./pages/WaterTrackerPage";
import WelcomePage from "./pages/WelcomePage";

const rootRoute = createRootRoute({ component: RootLayout });

const welcomeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: WelcomePage,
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

const foodAnalyzerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/food-analyzer",
  component: FoodAnalyzerPage,
});

const smartWatchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/smart-watch",
  component: SmartWatchPage,
});

const bmiCalculatorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/bmi-calculator",
  component: BMICalculatorPage,
});

const waterTrackerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/water-tracker",
  component: WaterTrackerPage,
});

const sleepTrackerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/sleep-tracker",
  component: SleepTrackerPage,
});

const moodTrackerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/mood-tracker",
  component: MoodTrackerPage,
});

export const routeTree = rootRoute.addChildren([
  welcomeRoute,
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
  foodAnalyzerRoute,
  smartWatchRoute,
  bmiCalculatorRoute,
  waterTrackerRoute,
  sleepTrackerRoute,
  moodTrackerRoute,
]);
