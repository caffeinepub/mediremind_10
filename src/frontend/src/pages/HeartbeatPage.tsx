import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Heart } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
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

type BpmPoint = { time: string; bpm: number };
type Session = {
  start: string;
  end: string;
  avgBpm: number;
  minBpm: number;
  maxBpm: number;
};

function getBpmStatus(bpm: number) {
  if (bpm < 60)
    return { label: "Low", color: "bg-blue-500", text: "text-blue-600" };
  if (bpm > 100)
    return { label: "High", color: "bg-red-500", text: "text-red-600" };
  return { label: "Normal", color: "bg-green-500", text: "text-green-600" };
}

function genBpm(prev: number) {
  const delta = (Math.random() - 0.5) * 8;
  return Math.round(Math.min(130, Math.max(45, prev + delta)));
}

export default function HeartbeatPage() {
  const [running, setRunning] = useState(false);
  const [bpm, setBpm] = useState(72);
  const [history, setHistory] = useState<BpmPoint[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const sessionDataRef = useRef<number[]>([]);
  const sessionStartRef = useRef<string>("");

  function startMonitor() {
    setRunning(true);
    sessionDataRef.current = [];
    sessionStartRef.current = new Date().toLocaleTimeString();
    intervalRef.current = setInterval(() => {
      setBpm((prev) => {
        const next = genBpm(prev);
        sessionDataRef.current.push(next);
        setHistory((h) => {
          const newPoint: BpmPoint = {
            time: new Date().toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            }),
            bpm: next,
          };
          return [...h.slice(-19), newPoint];
        });
        return next;
      });
    }, 1000);
  }

  function stopMonitor() {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setRunning(false);
    const data = sessionDataRef.current;
    if (data.length > 0) {
      const avg = Math.round(data.reduce((a, b) => a + b, 0) / data.length);
      const min = Math.min(...data);
      const max = Math.max(...data);
      setSessions((prev) => [
        {
          start: sessionStartRef.current,
          end: new Date().toLocaleTimeString(),
          avgBpm: avg,
          minBpm: min,
          maxBpm: max,
        },
        ...prev.slice(0, 4),
      ]);
    }
  }

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const status = getBpmStatus(bpm);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppHeader />
      <main className="flex-1 container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3 mb-1">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-red-600" />
            </div>
            <h1 className="text-3xl font-extrabold text-foreground">
              Heartbeat Monitor
            </h1>
          </div>
          <p className="text-muted-foreground text-sm ml-13">
            Track your heart rate in real-time
          </p>
        </motion.div>

        {/* Monitor Card */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="text-center">
            <CardContent className="pt-8 pb-8">
              {/* Animated Heart */}
              <div className="flex justify-center mb-6">
                <motion.div
                  animate={running ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                  transition={
                    running
                      ? {
                          repeat: Number.POSITIVE_INFINITY,
                          duration: 60 / (bpm || 72),
                          ease: "easeInOut",
                        }
                      : {}
                  }
                >
                  <Heart
                    className={`w-24 h-24 ${running ? "fill-red-500 text-red-500" : "text-red-300"}`}
                  />
                </motion.div>
              </div>

              {/* BPM */}
              <motion.div
                key={bpm}
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                className="mb-4"
              >
                <span className="text-7xl font-black text-foreground">
                  {bpm}
                </span>
                <span className="text-2xl text-muted-foreground ml-2">BPM</span>
              </motion.div>

              <Badge
                className={`${status.color} text-white text-sm px-4 py-1 mb-6`}
              >
                {status.label} Heart Rate
              </Badge>

              <div>
                <Button
                  size="lg"
                  className={
                    running ? "bg-red-500 hover:bg-red-600 text-white" : ""
                  }
                  onClick={running ? stopMonitor : startMonitor}
                  data-ocid="heartbeat.primary_button"
                >
                  {running ? "⏹ Stop Monitor" : "▶ Start Monitor"}
                </Button>
              </div>

              {running && (
                <p className="text-xs text-muted-foreground mt-3 animate-pulse">
                  ● Monitoring active...
                </p>
              )}
            </CardContent>
          </Card>

          {/* Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-red-500" /> Live BPM Chart
              </CardTitle>
            </CardHeader>
            <CardContent>
              {history.length === 0 ? (
                <div
                  className="h-48 flex items-center justify-center text-muted-foreground text-sm"
                  data-ocid="heartbeat.empty_state"
                >
                  Start monitoring to see your heart rate chart
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={200}>
                  <LineChart data={history}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="oklch(0.88 0.02 210)"
                    />
                    <XAxis
                      dataKey="time"
                      tick={{ fontSize: 10 }}
                      interval="preserveStartEnd"
                    />
                    <YAxis domain={[40, 140]} tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="bpm"
                      stroke="#ef4444"
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Session History */}
        {sessions.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Session History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {sessions.map((s, idx) => (
                  <div
                    key={`${s.start}-${s.end}`}
                    className="flex flex-wrap items-center justify-between p-3 rounded-lg border border-border bg-card gap-2"
                    data-ocid={`heartbeat.item.${idx + 1}`}
                  >
                    <div className="text-sm text-muted-foreground">
                      {s.start} – {s.end}
                    </div>
                    <div className="flex gap-4 text-sm font-medium">
                      <span className="text-blue-600">Min: {s.minBpm}</span>
                      <span className="text-green-600">Avg: {s.avgBpm}</span>
                      <span className="text-red-500">Max: {s.maxBpm}</span>
                    </div>
                    <Badge
                      className={`${getBpmStatus(s.avgBpm).color} text-white text-xs`}
                    >
                      {getBpmStatus(s.avgBpm).label}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </main>
      <AppFooter />
    </div>
  );
}
