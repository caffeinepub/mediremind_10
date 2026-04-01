import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Activity,
  Bluetooth,
  BluetoothOff,
  Flame,
  Heart,
  MapPin,
  Timer,
  TrendingUp,
  Watch,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import AppHeader from "../components/AppHeader";

const BPM_RANGE = { min: 62, max: 88 };
const WALKING_SPEED_KM_PER_STEP = 0.00075;

function getRandomBPM() {
  return (
    Math.floor(Math.random() * (BPM_RANGE.max - BPM_RANGE.min + 1)) +
    BPM_RANGE.min
  );
}

function bpmStatus(bpm: number) {
  if (bpm < 60)
    return { label: "Low", color: "text-blue-500", bg: "bg-blue-100" };
  if (bpm <= 100)
    return { label: "Normal", color: "text-green-600", bg: "bg-green-100" };
  if (bpm <= 140)
    return { label: "Elevated", color: "text-yellow-600", bg: "bg-yellow-100" };
  return { label: "High", color: "text-red-500", bg: "bg-red-100" };
}

const HISTORY_SIZE = 20;

export default function SmartWatchPage() {
  const [connected, setConnected] = useState(false);
  const [bpm, setBpm] = useState(72);
  const bpmIdRef = useRef(100);
  const [bpmHistory, setBpmHistory] = useState<{ v: number; id: number }[]>(
    [72, 74, 71, 75, 73, 70, 76, 72, 74, 73].map((v, id) => ({ v, id })),
  );
  const [steps, setSteps] = useState(0);
  const [distance, setDistance] = useState(0);
  const [calories, setCalories] = useState(0);
  const [activeMinutes, setActiveMinutes] = useState(0);
  const [connecting, setConnecting] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);

  function handleConnect() {
    setConnecting(true);
    setTimeout(() => {
      setConnected(true);
      setConnecting(false);
      startTimeRef.current = Date.now();
    }, 2000);
  }

  function handleDisconnect() {
    setConnected(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
  }

  useEffect(() => {
    if (!connected) return;
    intervalRef.current = setInterval(() => {
      const newBpm = getRandomBPM();
      setBpm(newBpm);
      setBpmHistory((prev) => {
        bpmIdRef.current += 1;
        const next = [...prev, { v: newBpm, id: bpmIdRef.current }];
        return next.slice(-HISTORY_SIZE);
      });
      const stepInc = Math.floor(Math.random() * 5) + 1;
      setSteps((s) => {
        const ns = s + stepInc;
        setDistance(+(ns * WALKING_SPEED_KM_PER_STEP).toFixed(2));
        setCalories(+(ns * 0.04).toFixed(1));
        return ns;
      });
      setActiveMinutes(Math.floor((Date.now() - startTimeRef.current) / 60000));
    }, 1500);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [connected]);

  const status = bpmStatus(bpm);
  const maxBpm = Math.max(...bpmHistory.map((x) => x.v));
  const minBpm = Math.min(...bpmHistory.map((x) => x.v));
  const avgBpm = Math.round(
    bpmHistory.reduce((a, x) => a + x.v, 0) / bpmHistory.length,
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
      <AppHeader />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-white/10 text-white px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Watch className="w-4 h-4" />
            Smart Watch Integration
          </div>
          <h1 className="text-3xl font-extrabold text-white mb-2">
            Your Smart Watch
          </h1>
          <p className="text-slate-400">
            Real-time heart rate monitoring and activity tracking from your
            wrist.
          </p>
        </motion.div>

        {/* Watch widget */}
        <div className="flex justify-center mb-8">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative"
          >
            <div
              className="w-52 h-64 rounded-3xl border-4 border-slate-600 bg-gradient-to-b from-slate-800 to-slate-900 flex flex-col items-center justify-center shadow-2xl relative overflow-hidden"
              style={{
                boxShadow: connected
                  ? "0 0 40px rgba(99,102,241,0.4)"
                  : undefined,
              }}
            >
              {/* Watch band top */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-8 bg-slate-700 rounded-t-lg" />
              {/* Watch band bottom */}
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-16 h-8 bg-slate-700 rounded-b-lg" />

              {connected ? (
                <>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={bpm}
                      initial={{ scale: 1.3, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="text-center"
                    >
                      <div className="text-5xl font-bold text-white mb-1">
                        {bpm}
                      </div>
                      <div className="text-slate-400 text-xs">BPM</div>
                    </motion.div>
                  </AnimatePresence>
                  <motion.div
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{
                      duration: 60 / bpm,
                      repeat: Number.POSITIVE_INFINITY,
                    }}
                    className="mt-2"
                  >
                    <Heart className="w-7 h-7 text-red-400 fill-red-400" />
                  </motion.div>
                  <Badge
                    className={`mt-3 ${status.bg} ${status.color} border-0 text-xs font-semibold`}
                  >
                    {status.label}
                  </Badge>
                  <div className="mt-3 text-slate-300 text-xs">
                    {steps.toLocaleString()} steps
                  </div>
                </>
              ) : (
                <div className="text-center text-slate-500">
                  <Watch className="w-10 h-10 mx-auto mb-2" />
                  <div className="text-xs">Not connected</div>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Connect button */}
        <div className="flex justify-center mb-8">
          {!connected ? (
            <Button
              size="lg"
              className="gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-8"
              onClick={handleConnect}
              disabled={connecting}
            >
              {connecting ? (
                <>
                  <span className="animate-spin">⟳</span> Connecting...
                </>
              ) : (
                <>
                  <Bluetooth className="w-5 h-5" /> Connect Smart Watch
                </>
              )}
            </Button>
          ) : (
            <Button
              size="lg"
              variant="outline"
              className="gap-2 border-slate-600 text-slate-300 hover:bg-slate-800"
              onClick={handleDisconnect}
            >
              <BluetoothOff className="w-5 h-5" />
              Disconnect
            </Button>
          )}
        </div>

        {connected && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Heart rate live graph */}
            <Card className="bg-slate-800 border-slate-700 shadow-xl">
              <CardHeader className="pb-2">
                <CardTitle className="text-white flex items-center gap-2 text-base">
                  <Activity className="w-4 h-4 text-red-400" />
                  Live Heart Rate
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end gap-1 h-20">
                  {bpmHistory.map((entry, i) => (
                    <motion.div
                      key={entry.id}
                      initial={{ height: 0 }}
                      animate={{ height: `${((entry.v - 50) / 60) * 100}%` }}
                      className={`flex-1 rounded-sm ${
                        i === bpmHistory.length - 1
                          ? "bg-red-400"
                          : "bg-indigo-500/60"
                      }`}
                      title={`${entry.v} bpm`}
                    />
                  ))}
                </div>
                <div className="flex justify-between text-xs text-slate-400 mt-2">
                  <span>Min: {minBpm}</span>
                  <span>Avg: {avgBpm}</span>
                  <span>Max: {maxBpm}</span>
                </div>
              </CardContent>
            </Card>

            {/* Activity stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                {
                  label: "Steps",
                  value: steps.toLocaleString(),
                  unit: "",
                  icon: TrendingUp,
                  color: "text-blue-400",
                  bg: "bg-blue-900/30",
                },
                {
                  label: "Distance",
                  value: distance.toFixed(2),
                  unit: "km",
                  icon: MapPin,
                  color: "text-green-400",
                  bg: "bg-green-900/30",
                },
                {
                  label: "Calories",
                  value: calories.toFixed(0),
                  unit: "kcal",
                  icon: Flame,
                  color: "text-orange-400",
                  bg: "bg-orange-900/30",
                },
                {
                  label: "Active",
                  value: activeMinutes,
                  unit: "min",
                  icon: Timer,
                  color: "text-purple-400",
                  bg: "bg-purple-900/30",
                },
              ].map(({ label, value, unit, icon: Icon, color, bg }) => (
                <Card
                  key={label}
                  className={`border-slate-700 ${bg} shadow-sm`}
                >
                  <CardContent className="pt-4 pb-4 text-center">
                    <Icon className={`w-6 h-6 mx-auto mb-2 ${color}`} />
                    <div className="text-2xl font-bold text-white">
                      {value}
                      {unit && (
                        <span className="text-sm font-normal text-slate-400 ml-1">
                          {unit}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">{label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* BPM zones */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader className="pb-2">
                <CardTitle className="text-white text-base">
                  Heart Rate Zones
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    {
                      label: "Resting",
                      range: "< 60 BPM",
                      color: "bg-blue-400",
                      active: bpm < 60,
                    },
                    {
                      label: "Normal",
                      range: "60 - 100 BPM",
                      color: "bg-green-400",
                      active: bpm >= 60 && bpm <= 100,
                    },
                    {
                      label: "Elevated",
                      range: "101 - 140 BPM",
                      color: "bg-yellow-400",
                      active: bpm > 100 && bpm <= 140,
                    },
                    {
                      label: "High",
                      range: "> 140 BPM",
                      color: "bg-red-400",
                      active: bpm > 140,
                    },
                  ].map((zone) => (
                    <div
                      key={zone.label}
                      className={`flex items-center justify-between p-2 rounded-lg transition-all ${
                        zone.active ? "bg-white/10 ring-1 ring-white/20" : ""
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${zone.color}`} />
                        <span className="text-sm text-slate-300">
                          {zone.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-400">
                          {zone.range}
                        </span>
                        {zone.active && (
                          <Badge className="bg-white/20 text-white border-0 text-xs">
                            Current
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </main>
    </div>
  );
}
