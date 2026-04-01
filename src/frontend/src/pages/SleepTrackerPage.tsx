import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Moon, Plus, Star, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import AppFooter from "../components/AppFooter";
import AppHeader from "../components/AppHeader";

type SleepEntry = {
  date: string;
  bedtime: string;
  wakeTime: string;
  duration: number;
  quality: number;
};

function loadLog(): SleepEntry[] {
  try {
    return JSON.parse(localStorage.getItem("sleepLog") || "[]");
  } catch {
    return [];
  }
}
function saveLog(log: SleepEntry[]) {
  localStorage.setItem("sleepLog", JSON.stringify(log));
}

function calcDuration(bedtime: string, wakeTime: string): number {
  if (!bedtime || !wakeTime) return 0;
  const [bh, bm] = bedtime.split(":").map(Number);
  const [wh, wm] = wakeTime.split(":").map(Number);
  let mins = wh * 60 + wm - (bh * 60 + bm);
  if (mins < 0) mins += 24 * 60;
  return Math.round(mins / 6) / 10;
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

function sleepEmoji(h: number) {
  if (h >= 8) return "😴 Excellent";
  if (h >= 7) return "😊 Good";
  if (h >= 5) return "😐 Fair";
  return "😩 Poor";
}

export default function SleepTrackerPage() {
  const [log, setLog] = useState<SleepEntry[]>(loadLog);
  const [bedtime, setBedtime] = useState("22:00");
  const [wakeTime, setWakeTime] = useState("06:00");
  const [quality, setQuality] = useState(4);

  const duration = calcDuration(bedtime, wakeTime);
  const days = getLastSevenDays();

  const chartData = days.map(({ date, label }) => {
    const entry = log.find((e) => e.date === date);
    return { label, hours: entry ? entry.duration : 0 };
  });

  const weekEntries = log.filter((e) => days.find((d) => d.date === e.date));
  const avg = weekEntries.length
    ? Math.round(
        (weekEntries.reduce((s, e) => s + e.duration, 0) / weekEntries.length) *
          10,
      ) / 10
    : 0;
  const best = weekEntries.length
    ? Math.max(...weekEntries.map((e) => e.duration))
    : 0;
  const worst = weekEntries.length
    ? Math.min(...weekEntries.map((e) => e.duration))
    : 0;

  function handleAdd() {
    if (!duration) return;
    const today = new Date().toISOString().slice(0, 10);
    const newEntry: SleepEntry = {
      date: today,
      bedtime,
      wakeTime,
      duration,
      quality,
    };
    const updated = [newEntry, ...log.filter((e) => e.date !== today)];
    setLog(updated);
    saveLog(updated);
  }

  function handleDelete(date: string) {
    const updated = log.filter((e) => e.date !== date);
    setLog(updated);
    saveLog(updated);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-white">
      <AppHeader />
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-800 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Moon className="w-4 h-4" />
            Sleep Tracker
          </div>
          <h1 className="text-3xl font-extrabold text-foreground mb-2">
            Track Your Sleep
          </h1>
          <p className="text-muted-foreground">
            Log sleep hours, track quality, and review your weekly patterns.
          </p>
        </motion.div>

        {/* Input card */}
        <Card className="mb-6 shadow-lg border-indigo-100">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Plus className="w-4 h-4" /> Log Tonight's Sleep
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Bedtime</Label>
                <Input
                  type="time"
                  value={bedtime}
                  onChange={(e) => setBedtime(e.target.value)}
                  data-ocid="sleep.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Wake Time</Label>
                <Input
                  type="time"
                  value={wakeTime}
                  onChange={(e) => setWakeTime(e.target.value)}
                  data-ocid="sleep.input"
                />
              </div>
            </div>

            {duration > 0 && (
              <div className="bg-indigo-50 rounded-lg px-4 py-2 text-center">
                <span className="text-indigo-700 font-bold">{duration}h</span>
                <span className="text-muted-foreground text-sm ml-2">
                  {sleepEmoji(duration)}
                </span>
              </div>
            )}

            <div className="space-y-2">
              <Label>Sleep Quality</Label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    type="button"
                    key={s}
                    onClick={() => setQuality(s)}
                    data-ocid="sleep.toggle"
                  >
                    <Star
                      className={`w-7 h-7 transition-colors ${
                        s <= quality
                          ? "text-amber-400 fill-amber-400"
                          : "text-gray-200"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <Button
              onClick={handleAdd}
              disabled={!duration}
              className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white"
              data-ocid="sleep.primary_button"
            >
              Log Sleep Entry
            </Button>
          </CardContent>
        </Card>

        {/* Stats */}
        {weekEntries.length > 0 && (
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { label: "Weekly Avg", value: `${avg}h`, color: "#6366f1" },
              { label: "Best Night", value: `${best}h`, color: "#22c55e" },
              { label: "Worst Night", value: `${worst}h`, color: "#ef4444" },
            ].map((s) => (
              <Card
                key={s.label}
                className="text-center border-0 shadow-md"
                style={{ background: `${s.color}15` }}
              >
                <CardContent className="pt-4 pb-3">
                  <p className="text-xl font-black" style={{ color: s.color }}>
                    {s.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {s.label}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Chart */}
        <Card className="mb-6 shadow-md border-indigo-100">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">
              📊 Last 7 Nights Sleep Hours
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                data={chartData}
                margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} domain={[0, 10]} unit="h" />
                <Tooltip
                  formatter={(v: number) => [`${v}h`, "Sleep"]}
                  contentStyle={{ borderRadius: "8px" }}
                />
                <ReferenceLine
                  y={8}
                  stroke="#22c55e"
                  strokeDasharray="4 4"
                  label={{
                    value: "Goal",
                    position: "insideTopRight",
                    fontSize: 11,
                    fill: "#22c55e",
                  }}
                />
                <Bar dataKey="hours" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Log list */}
        {log.length > 0 && (
          <Card className="shadow-md border-indigo-100">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Recent Entries</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {log.slice(0, 7).map((entry, i) => (
                <motion.div
                  key={entry.date}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-indigo-50/50 border border-indigo-100"
                  data-ocid={`sleep.item.${i + 1}`}
                >
                  <div>
                    <p className="text-sm font-semibold">{entry.date}</p>
                    <p className="text-xs text-muted-foreground">
                      {entry.bedtime} → {entry.wakeTime}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      variant="outline"
                      className="text-indigo-700 border-indigo-300"
                    >
                      {entry.duration}h ·{" "}
                      {sleepEmoji(entry.duration).split(" ")[0]}
                    </Badge>
                    <button
                      type="button"
                      onClick={() => handleDelete(entry.date)}
                      data-ocid={`sleep.delete_button.${i + 1}`}
                    >
                      <Trash2 className="w-4 h-4 text-muted-foreground hover:text-red-500 transition-colors" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        )}
      </main>
      <AppFooter />
    </div>
  );
}
