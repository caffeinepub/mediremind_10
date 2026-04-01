import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Flame, Smile } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import AppFooter from "../components/AppFooter";
import AppHeader from "../components/AppHeader";

type MoodEntry = { date: string; mood: string; note: string; score: number };

const MOODS = [
  {
    emoji: "😄",
    label: "Great",
    score: 5,
    message: "Wonderful! Keep spreading that positive energy! 🌟",
    color: "#22c55e",
  },
  {
    emoji: "😊",
    label: "Good",
    score: 4,
    message: "Great day! Stay consistent and keep smiling! 😊",
    color: "#84cc16",
  },
  {
    emoji: "😐",
    label: "Okay",
    score: 3,
    message: "Every day is a chance to improve. You've got this! 💪",
    color: "#f59e0b",
  },
  {
    emoji: "😢",
    label: "Low",
    score: 2,
    message: "It's okay to have tough days. Tomorrow will be better! 🌈",
    color: "#f97316",
  },
  {
    emoji: "😡",
    label: "Stressed",
    score: 1,
    message: "Take a deep breath. You're stronger than this feeling! 🧘",
    color: "#ef4444",
  },
];

function loadLog(): MoodEntry[] {
  try {
    return JSON.parse(localStorage.getItem("moodLog") || "[]");
  } catch {
    return [];
  }
}
function saveLog(log: MoodEntry[]) {
  localStorage.setItem("moodLog", JSON.stringify(log));
}

function getLastSevenDays() {
  const days: { date: string; label: string }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push({
      date: d.toISOString().slice(0, 10),
      label: d.toLocaleDateString("en-US", { weekday: "short" }),
    });
  }
  return days;
}

function calcStreak(log: MoodEntry[]): number {
  if (!log.length) return 0;
  let streak = 0;
  const today = new Date();
  for (let i = 0; i < 30; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const ds = d.toISOString().slice(0, 10);
    if (log.find((e) => e.date === ds)) streak++;
    else break;
  }
  return streak;
}

export default function MoodTrackerPage() {
  const [log, setLog] = useState<MoodEntry[]>(loadLog);
  const [selected, setSelected] = useState<(typeof MOODS)[0] | null>(null);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  const today = new Date().toISOString().slice(0, 10);
  const todayEntry = log.find((e) => e.date === today);
  const streak = calcStreak(log);
  const days = getLastSevenDays();

  const chartData = days.map(({ date, label }) => {
    const entry = log.find((e) => e.date === date);
    return { label, score: entry ? entry.score : null };
  });

  function handleSave() {
    if (!selected) return;
    const entry: MoodEntry = {
      date: today,
      mood: selected.label,
      note,
      score: selected.score,
    };
    const updated = [entry, ...log.filter((e) => e.date !== today)];
    setLog(updated);
    saveLog(updated);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-white">
      <AppHeader />
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6"
        >
          <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-800 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Smile className="w-4 h-4" />
            Daily Mood Journal
          </div>
          <h1 className="text-3xl font-extrabold text-foreground mb-2">
            Mood Tracker
          </h1>
          <p className="text-muted-foreground">
            Log how you feel daily and track your emotional wellbeing over time.
          </p>
        </motion.div>

        {/* Streak + today badge */}
        <div className="flex justify-center gap-3 mb-6">
          <div className="flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full">
            <Flame className="w-4 h-4" />
            <span className="text-sm font-bold">{streak} Day Streak</span>
          </div>
          {todayEntry && (
            <Badge className="bg-pink-100 text-pink-700 border-pink-200 px-3 py-1.5">
              Today: {MOODS.find((m) => m.label === todayEntry.mood)?.emoji}{" "}
              {todayEntry.mood}
            </Badge>
          )}
        </div>

        {/* Mood selection */}
        <Card className="mb-5 shadow-lg border-pink-100">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">
              How are you feeling today?
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-around mb-4">
              {MOODS.map((mood) => (
                <motion.button
                  key={mood.label}
                  onClick={() => {
                    setSelected(mood);
                    setSaved(false);
                  }}
                  whileTap={{ scale: 0.9 }}
                  whileHover={{ scale: 1.1 }}
                  data-ocid="mood.toggle"
                  className={`flex flex-col items-center gap-1 p-3 rounded-2xl transition-all ${
                    selected?.label === mood.label
                      ? "ring-2 scale-110"
                      : "hover:bg-pink-50"
                  }`}
                  style={
                    selected?.label === mood.label
                      ? {
                          background: `${mood.color}18`,
                          outline: `2px solid ${mood.color}`,
                        }
                      : {}
                  }
                >
                  <span className="text-4xl">{mood.emoji}</span>
                  <span className="text-xs font-medium text-muted-foreground">
                    {mood.label}
                  </span>
                </motion.button>
              ))}
            </div>

            <AnimatePresence>
              {selected && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-3 overflow-hidden"
                >
                  <div
                    className="rounded-lg px-4 py-2 text-sm font-medium text-center"
                    style={{
                      background: `${selected.color}15`,
                      color: selected.color,
                    }}
                  >
                    {selected.message}
                  </div>
                  <Textarea
                    placeholder="Add a note about your day (optional)..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="resize-none text-sm"
                    rows={2}
                    data-ocid="mood.textarea"
                  />
                  <Button
                    onClick={handleSave}
                    className="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white"
                    data-ocid="mood.primary_button"
                  >
                    {saved ? "✅ Mood Saved!" : "Save Today's Mood"}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>

        {/* Chart */}
        <Card className="mb-5 shadow-md border-pink-100">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">📈 Weekly Mood Trend</CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <ResponsiveContainer width="100%" height={200}>
              <LineChart
                data={chartData}
                margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#fce7f3" />
                <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                <YAxis
                  domain={[1, 5]}
                  tick={{ fontSize: 11 }}
                  ticks={[1, 3, 5]}
                  tickFormatter={(v) =>
                    v === 1 ? "Stressed" : v === 3 ? "Okay" : "Great"
                  }
                />
                <Tooltip
                  formatter={(v: number) => {
                    const m = MOODS.find((m) => m.score === v);
                    return [m ? `${m.emoji} ${m.label}` : v, "Mood"];
                  }}
                  contentStyle={{ borderRadius: "8px" }}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#ec4899"
                  strokeWidth={3}
                  dot={{ fill: "#ec4899", r: 5 }}
                  connectNulls={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent log */}
        {log.length > 0 && (
          <Card className="shadow-md border-pink-100">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Recent Mood Log</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {log.slice(0, 7).map((entry, i) => {
                const m = MOODS.find((m) => m.label === entry.mood);
                return (
                  <motion.div
                    key={entry.date}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center justify-between p-3 rounded-lg bg-pink-50/50 border border-pink-100"
                    data-ocid={`mood.item.${i + 1}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{m?.emoji}</span>
                      <div>
                        <p className="text-sm font-semibold">{entry.mood}</p>
                        <p className="text-xs text-muted-foreground">
                          {entry.date}
                        </p>
                      </div>
                    </div>
                    {entry.note && (
                      <p className="text-xs text-muted-foreground max-w-24 truncate">
                        {entry.note}
                      </p>
                    )}
                  </motion.div>
                );
              })}
            </CardContent>
          </Card>
        )}
      </main>
      <AppFooter />
    </div>
  );
}
