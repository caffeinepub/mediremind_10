import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  Apple,
  Calculator,
  Calendar,
  Check,
  Clock,
  Droplets,
  FileText,
  Heart,
  Moon,
  Phone,
  Pill,
  Smile,
  Star,
  Stethoscope,
  Watch,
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

const CATEGORIES = [
  {
    label: "Medications",
    icon: Pill,
    to: "/medications",
    color: "oklch(0.55 0.18 25)",
  },
  {
    label: "Heart",
    icon: Heart,
    to: "/heartbeat",
    color: "oklch(0.55 0.20 15)",
  },
  {
    label: "Food",
    icon: Apple,
    to: "/food-analyzer",
    color: "oklch(0.65 0.15 145)",
  },
  {
    label: "BMI",
    icon: Calculator,
    to: "/bmi-calculator",
    color: "oklch(0.55 0.15 220)",
  },
  {
    label: "Water",
    icon: Droplets,
    to: "/water-tracker",
    color: "oklch(0.55 0.15 200)",
  },
  {
    label: "Sleep",
    icon: Moon,
    to: "/sleep-tracker",
    color: "oklch(0.50 0.15 285)",
  },
  {
    label: "Mood",
    icon: Smile,
    to: "/mood-tracker",
    color: "oklch(0.65 0.15 78)",
  },
  {
    label: "Watch",
    icon: Watch,
    to: "/smart-watch",
    color: "oklch(0.60 0.12 187)",
  },
];

const FEATURED_DOCTORS = [
  {
    name: "Dr. Arjun Sharma",
    specialty: "General Physician",
    rating: 4.8,
    avatar: "AS",
    available: true,
  },
  {
    name: "Dr. Priya Mehta",
    specialty: "Cardiologist",
    rating: 4.9,
    avatar: "PM",
    available: true,
  },
  {
    name: "Dr. Ramesh Patel",
    specialty: "Dermatologist",
    rating: 4.7,
    avatar: "RP",
    available: false,
  },
  {
    name: "Dr. Sneha Nair",
    specialty: "Neurologist",
    rating: 4.8,
    avatar: "SN",
    available: true,
  },
];

export default function DashboardPage() {
  const { data: profile } = useUserProfile();
  const { data: meds, isLoading: medsLoading } = useTodaysMedications();
  const { data: stats } = useAdherenceStats();
  const logDose = useLogDose();
  const [logging, setLogging] = useState<string | null>(null);

  const name = profile?.displayName || "there";
  const today = todayDate();
  const takenCount = Number(stats?.taken ?? 0);
  const totalCount = Number(stats?.total ?? 0);
  const adherencePct =
    totalCount > 0 ? Math.round((takenCount / totalCount) * 100) : 0;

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

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppHeader />

      {/* Navy hero header */}
      <div
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.29 0.13 264) 0%, oklch(0.24 0.11 260) 100%)",
        }}
      >
        <div
          className="absolute -top-8 -right-8 w-40 h-40 rounded-full opacity-10"
          style={{ background: "oklch(0.66 0.12 187)" }}
        />
        <div
          className="absolute top-4 right-12 w-16 h-16 rounded-full opacity-8"
          style={{ background: "white" }}
        />
        <div
          className="container mx-auto px-4 pt-8 pb-12 relative z-10"
          data-ocid="dashboard.section"
        >
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-white/60 text-xs font-medium tracking-widest uppercase mb-1">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </p>
            <h1 className="text-3xl font-display font-bold text-white uppercase tracking-wide">
              FIND THE DOCTOR
            </h1>
            <p className="text-white/70 text-sm mt-1">
              {getGreeting()}, {name} — manage your health today
            </p>
          </motion.div>

          {/* Inline stats */}
          <div className="flex gap-4 mt-6">
            <div
              className="flex-1 rounded-2xl p-3 text-center"
              style={{ background: "oklch(1 0 0 / 0.10)" }}
            >
              <p className="text-2xl font-display font-bold text-white">
                {takenCount}
              </p>
              <p className="text-white/60 text-xs">Taken</p>
            </div>
            <div
              className="flex-1 rounded-2xl p-3 text-center"
              style={{ background: "oklch(1 0 0 / 0.10)" }}
            >
              <p className="text-2xl font-display font-bold text-white">
                {adherencePct}%
              </p>
              <p className="text-white/60 text-xs">Adherence</p>
            </div>
            <div
              className="flex-1 rounded-2xl p-3 text-center"
              style={{ background: "oklch(1 0 0 / 0.10)" }}
            >
              <p className="text-2xl font-display font-bold text-white">
                {totalCount}
              </p>
              <p className="text-white/60 text-xs">Total</p>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 container mx-auto px-4 py-6 space-y-8 -mt-4 relative z-10">
        {/* Categories */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2
              className="text-sm font-display font-bold uppercase tracking-widest"
              style={{ color: "oklch(0.66 0.12 187)" }}
            >
              Categories
            </h2>
            <Link
              to="/medications"
              className="text-xs font-medium"
              style={{ color: "oklch(0.66 0.12 187)" }}
            >
              See All →
            </Link>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
            {CATEGORIES.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.to}
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                >
                  <Link to={cat.to}>
                    <div
                      className="flex flex-col items-center gap-2 group"
                      data-ocid="dashboard.card"
                    >
                      <div
                        className="w-14 h-14 rounded-full flex items-center justify-center shadow-card group-hover:shadow-card-md transition-shadow"
                        style={{
                          background: "oklch(1 0 0)",
                          border: "2px solid oklch(0.92 0.02 222)",
                        }}
                      >
                        <Icon
                          className="w-6 h-6"
                          style={{ color: cat.color }}
                        />
                      </div>
                      <span className="text-xs font-medium text-center text-foreground/70 leading-tight">
                        {cat.label}
                      </span>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Quick Actions */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2
              className="text-sm font-display font-bold uppercase tracking-widest"
              style={{ color: "oklch(0.66 0.12 187)" }}
            >
              Quick Access
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <Link to="/ai-doctor">
              <div
                className="bg-card rounded-2xl p-4 card-shadow flex items-center gap-3 hover:shadow-card-md transition-shadow"
                data-ocid="dashboard.card"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "oklch(0.29 0.13 264 / 0.10)" }}
                >
                  <Stethoscope
                    className="w-5 h-5"
                    style={{ color: "oklch(0.29 0.13 264)" }}
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    AI Doctor
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Symptom analysis
                  </p>
                </div>
              </div>
            </Link>
            <Link to="/emergency">
              <div
                className="bg-card rounded-2xl p-4 card-shadow flex items-center gap-3 hover:shadow-card-md transition-shadow"
                data-ocid="dashboard.card"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "oklch(0.55 0.20 15 / 0.12)" }}
                >
                  <Phone
                    className="w-5 h-5"
                    style={{ color: "oklch(0.55 0.20 15)" }}
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Emergency
                  </p>
                  <p className="text-xs text-muted-foreground">SOS contacts</p>
                </div>
              </div>
            </Link>
            <Link to="/reports">
              <div
                className="bg-card rounded-2xl p-4 card-shadow flex items-center gap-3 hover:shadow-card-md transition-shadow"
                data-ocid="dashboard.card"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: "oklch(0.65 0.15 145 / 0.12)" }}
                >
                  <FileText
                    className="w-5 h-5"
                    style={{ color: "oklch(0.65 0.15 145)" }}
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Reports
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Health analysis
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* Doctors */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2
              className="text-sm font-display font-bold uppercase tracking-widest"
              style={{ color: "oklch(0.66 0.12 187)" }}
            >
              Doctors
            </h2>
            <Link
              to="/book-doctor"
              className="text-xs font-medium"
              style={{ color: "oklch(0.66 0.12 187)" }}
            >
              Book →
            </Link>
          </div>
          <div className="space-y-3">
            {FEATURED_DOCTORS.map((doc, i) => (
              <motion.div
                key={doc.name}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
                data-ocid={`dashboard.item.${i + 1}`}
              >
                <Link to="/book-doctor">
                  <div className="bg-card rounded-2xl p-4 card-shadow flex items-center gap-4 hover:shadow-card-md transition-shadow">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-sm flex-shrink-0"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.29 0.13 264), oklch(0.40 0.12 264))",
                      }}
                    >
                      {doc.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-foreground text-sm">
                        {doc.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Specialists
                      </p>
                      <div className="flex items-center gap-0.5 mt-1">
                        {[0, 1, 2, 3, 4].map((j) => (
                          <Star
                            key={j}
                            className={`w-3 h-3 ${j < Math.floor(doc.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-200"}`}
                          />
                        ))}
                        <span className="text-xs text-muted-foreground ml-1">
                          {doc.rating}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <div
                        className={`w-2 h-2 rounded-full ${doc.available ? "bg-green-500" : "bg-yellow-400"}`}
                      />
                      <span className="text-xs text-muted-foreground">
                        {doc.available ? "Available" : "Tomorrow"}
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Today's Medications */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2
              className="text-sm font-display font-bold uppercase tracking-widest"
              style={{ color: "oklch(0.66 0.12 187)" }}
            >
              Today's Medications
            </h2>
            <Link to="/medications">
              <Button
                size="sm"
                className="rounded-full text-xs font-semibold text-white px-4"
                style={{ background: "oklch(0.66 0.12 187)" }}
                data-ocid="dashboard.primary_button"
              >
                + Add
              </Button>
            </Link>
          </div>

          {medsLoading ? (
            <div className="space-y-3" data-ocid="dashboard.loading_state">
              {[1, 2].map((i) => (
                <Skeleton key={i} className="h-20 rounded-2xl" />
              ))}
            </div>
          ) : !meds || meds.length === 0 ? (
            <div
              className="rounded-2xl p-10 text-center border-2 border-dashed"
              style={{
                borderColor: "oklch(0.90 0.02 222)",
                background: "oklch(0.98 0.005 222)",
              }}
              data-ocid="dashboard.empty_state"
            >
              <Pill
                className="w-10 h-10 mx-auto mb-3"
                style={{ color: "oklch(0.66 0.12 187)" }}
              />
              <p className="text-muted-foreground font-medium text-sm">
                No medications scheduled for today
              </p>
              <Link to="/medications">
                <Button
                  className="mt-4 rounded-full text-white"
                  style={{ background: "oklch(0.29 0.13 264)" }}
                >
                  Add Medication
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {meds.map((med, i) => (
                <motion.div
                  key={med.id.toString()}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  data-ocid={`dashboard.item.${i + 1}`}
                >
                  <div className="bg-card rounded-2xl p-4 card-shadow">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: "oklch(0.29 0.13 264 / 0.10)" }}
                      >
                        <Pill
                          className="w-5 h-5"
                          style={{ color: "oklch(0.29 0.13 264)" }}
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-foreground text-sm">
                          {med.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {med.dosage}
                        </p>
                      </div>
                      <Badge
                        variant="outline"
                        className="text-xs gap-1 flex-shrink-0"
                      >
                        <Clock className="w-3 h-3" />
                        {med.reminderTimes[0] ?? "—"}
                      </Badge>
                    </div>
                    <div className="flex gap-2 mt-3">
                      <Button
                        size="sm"
                        className="flex-1 gap-1 rounded-full text-white font-semibold text-xs"
                        style={{ background: "oklch(0.66 0.12 187)" }}
                        onClick={() =>
                          handleLog(
                            med.id,
                            med.reminderTimes[0] ?? "08:00",
                            DoseStatus.Taken,
                          )
                        }
                        disabled={logging === `${med.id}-${DoseStatus.Taken}`}
                        data-ocid="dashboard.primary_button"
                      >
                        <Check className="w-3.5 h-3.5" /> Taken
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1 gap-1 rounded-full font-semibold text-xs text-destructive border-destructive/30"
                        onClick={() =>
                          handleLog(
                            med.id,
                            med.reminderTimes[0] ?? "08:00",
                            DoseStatus.Missed,
                          )
                        }
                        disabled={logging === `${med.id}-${DoseStatus.Missed}`}
                        data-ocid="dashboard.secondary_button"
                      >
                        <X className="w-3.5 h-3.5" /> Missed
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </main>
      <AppFooter />
    </div>
  );
}
