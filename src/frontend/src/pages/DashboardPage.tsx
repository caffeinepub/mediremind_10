import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  Calendar,
  Check,
  Clock,
  FileText,
  Phone,
  Pill,
  Plus,
  Stethoscope,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { DoseStatus } from "../backend.d";
import AppFooter from "../components/AppFooter";
import AppHeader from "../components/AppHeader";
import {
  useAdherenceStats,
  useLogDose,
  useTodaysMedications,
  useUserProfile,
} from "../hooks/useQueries";

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

function todayDate() {
  return new Date().toISOString().split("T")[0];
}

const QUICK_ACCESS = [
  {
    label: "Emergency",
    icon: Phone,
    to: "/emergency",
    bg: "bg-red-50",
    icon_color: "text-red-600",
    ring: "ring-red-200",
  },
  {
    label: "AI Doctor",
    icon: Stethoscope,
    to: "/ai-doctor",
    bg: "bg-blue-50",
    icon_color: "text-blue-600",
    ring: "ring-blue-200",
  },
  {
    label: "Reports",
    icon: FileText,
    to: "/reports",
    bg: "bg-green-50",
    icon_color: "text-green-600",
    ring: "ring-green-200",
  },
  {
    label: "Book Doctor",
    icon: Calendar,
    to: "/book-doctor",
    bg: "bg-purple-50",
    icon_color: "text-purple-600",
    ring: "ring-purple-200",
  },
];

export default function DashboardPage() {
  const { data: profile } = useUserProfile();
  const { data: meds, isLoading: medsLoading } = useTodaysMedications();
  const { data: stats, isLoading: statsLoading } = useAdherenceStats();
  const logDose = useLogDose();
  const [logging, setLogging] = useState<string | null>(null);

  const name = profile?.displayName || "there";
  const today = todayDate();

  async function handleLog(medId: bigint, time: string, status: DoseStatus) {
    const key = `${medId}-${status}`;
    setLogging(key);
    try {
      await logDose.mutateAsync({
        medicationId: medId,
        scheduledTime: time,
        scheduledDate: today,
        status,
        notes: null,
      });
      toast.success(
        status === DoseStatus.Taken
          ? "Dose marked as taken! ✓"
          : "Dose marked as missed.",
      );
    } catch {
      toast.error("Failed to log dose.");
    } finally {
      setLogging(null);
    }
  }

  const takenCount = Number(stats?.taken ?? 0);
  const missedCount = Number(stats?.missed ?? 0);
  const totalCount = Number(stats?.total ?? 0);
  const adherencePct =
    totalCount > 0 ? Math.round((takenCount / totalCount) * 100) : 0;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppHeader />
      <main
        className="flex-1 container mx-auto px-4 py-8 space-y-8"
        data-ocid="dashboard.section"
      >
        {/* Welcome */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-extrabold text-foreground">
              {getGreeting()}, {name}! 👋
            </h1>
            <p className="text-muted-foreground mt-1">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          <Link to="/medications">
            <Button className="gap-2" data-ocid="dashboard.primary_button">
              <Plus className="w-4 h-4" />
              Add Medication
            </Button>
          </Link>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard
            label="Taken"
            value={statsLoading ? "—" : takenCount}
            color="#4CCB7A"
            icon={<Check className="w-5 h-5" />}
            ocid="dashboard.card"
          />
          <StatCard
            label="Missed"
            value={statsLoading ? "—" : missedCount}
            color="#F4735A"
            icon={<X className="w-5 h-5" />}
            ocid="dashboard.card"
          />
          <StatCard
            label="Adherence (30 days)"
            value={statsLoading ? "—" : `${adherencePct}%`}
            color="#0B78B5"
            icon={<Pill className="w-5 h-5" />}
            ocid="dashboard.card"
          />
        </div>

        {/* Quick Access */}
        <div className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">Quick Access</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {QUICK_ACCESS.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link to={item.to}>
                    <Card
                      className={`cursor-pointer hover:shadow-card transition-all ring-1 ${item.ring} ${item.bg} border-0`}
                      data-ocid="dashboard.card"
                    >
                      <CardContent className="p-4 flex flex-col items-center gap-2 text-center">
                        <div
                          className={`w-12 h-12 rounded-2xl ${item.bg} ring-2 ${item.ring} flex items-center justify-center`}
                        >
                          <Icon className={`w-6 h-6 ${item.icon_color}`} />
                        </div>
                        <span className="text-sm font-semibold text-foreground">
                          {item.label}
                        </span>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Today's medications */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-foreground">
            Today's Medications
          </h2>
          {medsLoading ? (
            <div
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
              data-ocid="dashboard.loading_state"
            >
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-40 rounded-xl" />
              ))}
            </div>
          ) : !meds || meds.length === 0 ? (
            <Card data-ocid="dashboard.empty_state">
              <CardContent className="py-16 text-center">
                <Pill className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground text-lg font-medium">
                  No medications scheduled for today
                </p>
                <Link to="/medications">
                  <Button className="mt-4" variant="outline">
                    Add your first medication
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {meds.map((med, i) => (
                <motion.div
                  key={med.id.toString()}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  data-ocid={`dashboard.item.${i + 1}`}
                >
                  <MedCard
                    med={med}
                    onTaken={() =>
                      handleLog(
                        med.id,
                        med.reminderTimes[0] ?? "08:00",
                        DoseStatus.Taken,
                      )
                    }
                    onMissed={() =>
                      handleLog(
                        med.id,
                        med.reminderTimes[0] ?? "08:00",
                        DoseStatus.Missed,
                      )
                    }
                    isLogging={
                      logging === `${med.id}-${DoseStatus.Taken}` ||
                      logging === `${med.id}-${DoseStatus.Missed}`
                    }
                  />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
      <AppFooter />
    </div>
  );
}

function StatCard({
  label,
  value,
  color,
  icon,
  ocid,
}: {
  label: string;
  value: string | number;
  color: string;
  icon: React.ReactNode;
  ocid: string;
}) {
  return (
    <Card className="overflow-hidden" data-ocid={ocid}>
      <CardContent className="p-0">
        <div
          className="p-4 flex items-center gap-3"
          style={{ background: `${color}22` }}
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-white"
            style={{ background: color }}
          >
            {icon}
          </div>
          <div>
            <p className="text-2xl font-extrabold text-foreground">{value}</p>
            <p className="text-xs text-muted-foreground">{label}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

type Med = {
  id: bigint;
  name: string;
  dosage: string;
  reminderTimes: string[];
};

function MedCard({
  med,
  onTaken,
  onMissed,
  isLogging,
}: {
  med: Med;
  onTaken: () => void;
  onMissed: () => void;
  isLogging: boolean;
}) {
  return (
    <Card className="border border-border hover:shadow-card transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-base font-bold">{med.name}</CardTitle>
            <p className="text-sm text-muted-foreground">{med.dosage}</p>
          </div>
          <Badge variant="outline" className="text-xs">
            <Clock className="w-3 h-3 mr-1" />
            {med.reminderTimes[0] ?? "—"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="pt-0 flex gap-2">
        <Button
          size="sm"
          className="flex-1 gap-1 text-white border-0"
          style={{ backgroundColor: "oklch(0.734 0.168 145 / 0.9)" }}
          onClick={onTaken}
          disabled={isLogging}
          data-ocid="dashboard.primary_button"
        >
          <Check className="w-3.5 h-3.5" />
          Taken
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="flex-1 gap-1 text-destructive border-destructive/40 hover:bg-destructive/10"
          onClick={onMissed}
          disabled={isLogging}
          data-ocid="dashboard.secondary_button"
        >
          <X className="w-3.5 h-3.5" />
          Missed
        </Button>
      </CardContent>
    </Card>
  );
}
