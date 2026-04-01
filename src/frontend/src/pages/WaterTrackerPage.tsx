import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Droplets, RefreshCw, Trophy } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import AppFooter from "../components/AppFooter";
import AppHeader from "../components/AppHeader";

const DAILY_GOAL = 2000;
const GLASS_SIZE = 250;
const GLASSES_COUNT = 8;

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function loadIntake(): number {
  try {
    const saved = JSON.parse(localStorage.getItem("waterIntake") || "null");
    if (saved && saved.date === todayKey()) return saved.amount;
  } catch {
    /* empty */
  }
  return 0;
}

function saveIntake(amount: number) {
  localStorage.setItem(
    "waterIntake",
    JSON.stringify({ date: todayKey(), amount }),
  );
}

function loadStreak(): number {
  try {
    return Number.parseInt(localStorage.getItem("waterStreak") || "0");
  } catch {
    return 0;
  }
}

function getMotivation(ml: number): string {
  if (ml === 0) return "Start your day hydrated! 💧";
  if (ml < 500) return "Good start! Keep going! 🌊";
  if (ml < 1000) return "Halfway there, stay on track! 💪";
  if (ml < 1500) return "Almost there, keep drinking! 🏃";
  if (ml < DAILY_GOAL) return "Just a little more to reach your goal!";
  return "Goal reached! Amazing work! 🎉";
}

export default function WaterTrackerPage() {
  const [intake, setIntake] = useState(loadIntake);
  const [streak] = useState(loadStreak);

  useEffect(() => {
    saveIntake(intake);
  }, [intake]);

  const percent = Math.min(100, Math.round((intake / DAILY_GOAL) * 100));
  const glassCount = Math.min(GLASSES_COUNT, Math.floor(intake / GLASS_SIZE));

  function addWater(ml: number) {
    setIntake((prev) => Math.min(prev + ml, 9999));
  }

  function resetIntake() {
    setIntake(0);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-sky-100">
      <AppHeader />
      <main className="container mx-auto px-4 py-8 max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-medium mb-3">
            <Droplets className="w-4 h-4" />
            Daily Hydration Tracker
          </div>
          <h1 className="text-3xl font-extrabold text-foreground mb-1">
            Water Tracker
          </h1>
          <p className="text-muted-foreground text-sm">
            Track your daily water intake and stay hydrated
          </p>
        </motion.div>

        {/* Streak */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex justify-center mb-6"
        >
          <div className="flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-2 rounded-full">
            <Trophy className="w-4 h-4" />
            <span className="text-sm font-bold">{streak} Day Streak</span>
          </div>
        </motion.div>

        {/* Water Bottle Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15 }}
          className="flex flex-col items-center mb-6"
        >
          <div className="relative w-36 h-64 mb-3">
            {/* Bottle shape */}
            <div className="absolute inset-0 rounded-b-3xl rounded-t-xl border-4 border-blue-300 bg-white overflow-hidden">
              {/* Water fill */}
              <motion.div
                className="absolute bottom-0 left-0 right-0"
                style={{
                  background: "linear-gradient(180deg, #7dd3fc, #2563eb)",
                }}
                initial={{ height: "0%" }}
                animate={{ height: `${percent}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                {/* Wave */}
                <div
                  className="absolute top-0 left-0 right-0 h-3"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 0%, #bfdbfe 30%, transparent 70%)",
                    animation: "wave 2s ease-in-out infinite",
                  }}
                />
              </motion.div>
            </div>
            {/* Bottle neck */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-6 border-4 border-blue-300 bg-white rounded-t-lg" />
            {/* Percentage overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-black text-blue-700 drop-shadow-md">
                {percent}%
              </span>
            </div>
          </div>
          <p className="text-2xl font-bold text-blue-700">{intake} ml</p>
          <p className="text-sm text-muted-foreground">
            of {DAILY_GOAL} ml goal
          </p>
        </motion.div>

        {/* Glasses grid */}
        <Card className="mb-5 border-blue-100 shadow-md">
          <CardContent className="pt-5">
            <p className="text-xs text-muted-foreground text-center mb-3 font-medium">
              GLASSES (250ml each)
            </p>
            <div className="grid grid-cols-4 gap-2 justify-items-center">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <motion.div
                  key={n}
                  animate={{ scale: n <= glassCount ? [1, 1.1, 1] : 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Droplets
                    className={`w-10 h-10 transition-colors ${
                      n <= glassCount ? "text-blue-500" : "text-blue-100"
                    }`}
                  />
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Motivation */}
        <motion.div
          key={getMotivation(intake)}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-5"
        >
          <p className="text-base font-semibold text-blue-700">
            {getMotivation(intake)}
          </p>
        </motion.div>

        {/* Add buttons */}
        <Card className="border-blue-100 shadow-md mb-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Add Water Intake</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            {[250, 500, 750, 1000].map((ml) => (
              <Button
                key={ml}
                onClick={() => addWater(ml)}
                data-ocid="water.primary_button"
                className="bg-gradient-to-r from-blue-400 to-cyan-500 hover:from-blue-500 hover:to-cyan-600 text-white font-bold gap-2"
              >
                <Droplets className="w-4 h-4" />+{ml}ml
              </Button>
            ))}
          </CardContent>
        </Card>

        <Button
          variant="outline"
          onClick={resetIntake}
          data-ocid="water.secondary_button"
          className="w-full gap-2 text-muted-foreground border-dashed"
        >
          <RefreshCw className="w-4 h-4" />
          Reset Today's Intake
        </Button>
      </main>
      <AppFooter />

      <style>{`
        @keyframes wave {
          0%, 100% { opacity: 0.7; transform: scaleX(1.1); }
          50% { opacity: 1; transform: scaleX(0.9); }
        }
      `}</style>
    </div>
  );
}
