import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { ChevronDown, ChevronUp, FileText } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { HealthReport } from "../backend.d";
import AppFooter from "../components/AppFooter";
import AppHeader from "../components/AppHeader";
import { useHealthReports, useSubmitHealthReport } from "../hooks/useQueries";

const SYMPTOMS_LIST = [
  "Fever",
  "Cough",
  "Headache",
  "Fatigue",
  "Chest Pain",
  "Shortness of Breath",
  "Nausea",
  "Joint Pain",
  "Dizziness",
  "Frequent Urination",
  "Blurred Vision",
  "Excessive Thirst",
];

type RiskLevel = "Low" | "Moderate" | "High";
type RiskResult = {
  condition: string;
  level: RiskLevel;
  value: number;
  color: string;
};

function analyzeRisk(
  symptoms: string[],
  vitals: { sys: number; dia: number; hr: number; wt: number; glucose: number },
): RiskResult[] {
  const s = symptoms.map((x) => x.toLowerCase());
  const results: RiskResult[] = [];

  // Diabetes
  let diabetesScore = 0;
  if (vitals.glucose > 200) diabetesScore += 50;
  else if (vitals.glucose > 140) diabetesScore += 30;
  if (s.includes("frequent urination")) diabetesScore += 25;
  if (s.includes("excessive thirst")) diabetesScore += 25;
  if (s.includes("blurred vision")) diabetesScore += 15;
  if (s.includes("fatigue")) diabetesScore += 10;
  results.push({
    condition: "Diabetes",
    level:
      diabetesScore >= 60 ? "High" : diabetesScore >= 30 ? "Moderate" : "Low",
    value: Math.min(100, diabetesScore),
    color: "bg-orange-500",
  });

  // Hypertension
  let htScore = 0;
  if (vitals.sys > 160 || vitals.dia > 100) htScore += 60;
  else if (vitals.sys > 140 || vitals.dia > 90) htScore += 40;
  if (s.includes("headache")) htScore += 20;
  if (s.includes("dizziness")) htScore += 20;
  results.push({
    condition: "Hypertension",
    level: htScore >= 60 ? "High" : htScore >= 30 ? "Moderate" : "Low",
    value: Math.min(100, htScore),
    color: "bg-red-500",
  });

  // Anemia
  let anemiaScore = 0;
  if (s.includes("fatigue")) anemiaScore += 35;
  if (s.includes("dizziness")) anemiaScore += 30;
  if (s.includes("headache")) anemiaScore += 20;
  if (s.includes("blurred vision")) anemiaScore += 15;
  results.push({
    condition: "Anemia Risk",
    level: anemiaScore >= 60 ? "High" : anemiaScore >= 30 ? "Moderate" : "Low",
    value: Math.min(100, anemiaScore),
    color: "bg-yellow-500",
  });

  // Respiratory
  let respScore = 0;
  if (s.includes("cough")) respScore += 35;
  if (s.includes("shortness of breath")) respScore += 45;
  if (s.includes("fever")) respScore += 20;
  results.push({
    condition: "Respiratory Issues",
    level: respScore >= 60 ? "High" : respScore >= 30 ? "Moderate" : "Low",
    value: Math.min(100, respScore),
    color: "bg-blue-500",
  });

  // Cardiac
  let cardScore = 0;
  if (s.includes("chest pain")) cardScore += 50;
  if (s.includes("shortness of breath")) cardScore += 30;
  if (vitals.hr > 110 || vitals.hr < 50) cardScore += 20;
  results.push({
    condition: "Cardiac Risk",
    level: cardScore >= 60 ? "High" : cardScore >= 30 ? "Moderate" : "Low",
    value: Math.min(100, cardScore),
    color: "bg-pink-600",
  });

  return results;
}

function riskBadgeClass(level: RiskLevel) {
  if (level === "High") return "bg-red-500 text-white";
  if (level === "Moderate") return "bg-yellow-500 text-white";
  return "bg-green-500 text-white";
}

export default function ReportsPage() {
  const { data: reports = [], isLoading } = useHealthReports();
  const submitReport = useSubmitHealthReport();

  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [sys, setSys] = useState("");
  const [dia, setDia] = useState("");
  const [hr, setHr] = useState("");
  const [weight, setWeight] = useState("");
  const [glucose, setGlucose] = useState("");
  const [notes, setNotes] = useState("");
  const [analysis, setAnalysis] = useState<RiskResult[] | null>(null);
  const [expandedReport, setExpandedReport] = useState<string | null>(null);

  function toggleSymptom(sym: string) {
    setSelectedSymptoms((prev) =>
      prev.includes(sym) ? prev.filter((s) => s !== sym) : [...prev, sym],
    );
  }

  async function handleSubmit() {
    const vitals = {
      sys: Number(sys) || 0,
      dia: Number(dia) || 0,
      hr: Number(hr) || 0,
      wt: Number(weight) || 0,
      glucose: Number(glucose) || 0,
    };

    const report: HealthReport = {
      id: BigInt(0),
      timestamp: BigInt(Date.now()),
      symptoms: selectedSymptoms,
      notes: notes || undefined,
      vitals: {
        bloodPressureSystolic: BigInt(vitals.sys),
        bloodPressureDiastolic: BigInt(vitals.dia),
        heartRate: BigInt(vitals.hr),
        weight: BigInt(vitals.wt),
        glucoseLevel: BigInt(vitals.glucose),
      },
    };

    try {
      await submitReport.mutateAsync(report);
      toast.success("Health report submitted!");
      const risk = analyzeRisk(selectedSymptoms, vitals);
      setAnalysis(risk);
    } catch {
      toast.error("Failed to submit report");
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppHeader />
      <main className="flex-1 container mx-auto px-4 py-8 space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
              <FileText className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-foreground">
                Health Reports
              </h1>
              <p className="text-muted-foreground text-sm">
                Submit vitals and get disease risk analysis
              </p>
            </div>
          </div>
        </motion.div>

        <Tabs defaultValue="submit" data-ocid="reports.tab">
          <TabsList className="w-full max-w-sm">
            <TabsTrigger
              value="submit"
              className="flex-1"
              data-ocid="reports.tab"
            >
              Submit Report
            </TabsTrigger>
            <TabsTrigger
              value="history"
              className="flex-1"
              data-ocid="reports.tab"
            >
              My Reports
            </TabsTrigger>
          </TabsList>

          {/* Submit Tab */}
          <TabsContent value="submit" className="space-y-6 mt-6">
            {/* Symptoms */}
            <Card>
              <CardHeader>
                <CardTitle>Symptoms</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {SYMPTOMS_LIST.map((sym) => (
                    <label
                      key={sym}
                      htmlFor={`symptom-${sym}`}
                      className="flex items-center gap-2 cursor-pointer p-2 rounded-lg hover:bg-accent transition-colors"
                    >
                      <Checkbox
                        id={`symptom-${sym}`}
                        checked={selectedSymptoms.includes(sym)}
                        onCheckedChange={() => toggleSymptom(sym)}
                        data-ocid="reports.checkbox"
                      />
                      <span className="text-sm">{sym}</span>
                    </label>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Vitals */}
            <Card>
              <CardHeader>
                <CardTitle>Vitals</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <Label>Systolic BP (mmHg)</Label>
                    <Input
                      value={sys}
                      onChange={(e) => setSys(e.target.value)}
                      placeholder="120"
                      type="number"
                      data-ocid="reports.input"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label>Diastolic BP (mmHg)</Label>
                    <Input
                      value={dia}
                      onChange={(e) => setDia(e.target.value)}
                      placeholder="80"
                      type="number"
                      data-ocid="reports.input"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label>Heart Rate (BPM)</Label>
                    <Input
                      value={hr}
                      onChange={(e) => setHr(e.target.value)}
                      placeholder="72"
                      type="number"
                      data-ocid="reports.input"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label>Weight (kg)</Label>
                    <Input
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      placeholder="70"
                      type="number"
                      data-ocid="reports.input"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label>Glucose Level (mg/dL)</Label>
                    <Input
                      value={glucose}
                      onChange={(e) => setGlucose(e.target.value)}
                      placeholder="100"
                      type="number"
                      data-ocid="reports.input"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notes */}
            <Card>
              <CardHeader>
                <CardTitle>Additional Notes</CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any additional symptoms or concerns..."
                  rows={3}
                  data-ocid="reports.textarea"
                />
              </CardContent>
            </Card>

            <Button
              size="lg"
              onClick={handleSubmit}
              disabled={submitReport.isPending}
              data-ocid="reports.submit_button"
              className="w-full sm:w-auto"
            >
              {submitReport.isPending ? "Submitting..." : "Submit & Analyze"}
            </Button>

            {/* Analysis Results */}
            {analysis && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <Card className="border-2 border-green-200">
                  <CardHeader>
                    <CardTitle className="text-green-700">
                      🩺 Disease Risk Analysis
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {analysis.map((r) => (
                      <div key={r.condition} data-ocid="reports.card">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-medium text-sm">
                            {r.condition}
                          </span>
                          <Badge className={riskBadgeClass(r.level)}>
                            {r.level} Risk
                          </Badge>
                        </div>
                        <Progress value={r.value} className="h-2" />
                      </div>
                    ))}
                    <p className="text-xs text-muted-foreground pt-2">
                      ⚠️ This analysis is informational only. Please consult a
                      qualified doctor for proper medical evaluation.
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history" className="mt-6">
            {isLoading ? (
              <p
                className="text-muted-foreground"
                data-ocid="reports.loading_state"
              >
                Loading reports...
              </p>
            ) : reports.length === 0 ? (
              <Card data-ocid="reports.empty_state">
                <CardContent className="py-16 text-center">
                  <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">
                    No reports submitted yet
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {reports.map((r, i) => {
                  const idStr = r.id.toString();
                  const expanded = expandedReport === idStr;
                  const date = new Date(Number(r.timestamp)).toLocaleDateString(
                    "en-US",
                    { month: "short", day: "numeric", year: "numeric" },
                  );
                  return (
                    <Card key={idStr} data-ocid={`reports.item.${i + 1}`}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-semibold">{date}</p>
                            <p className="text-sm text-muted-foreground">
                              {r.symptoms.length} symptom(s) reported
                            </p>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() =>
                              setExpandedReport(expanded ? null : idStr)
                            }
                            data-ocid="reports.toggle"
                          >
                            {expanded ? (
                              <ChevronUp className="w-4 h-4" />
                            ) : (
                              <ChevronDown className="w-4 h-4" />
                            )}
                          </Button>
                        </div>
                        {expanded && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="mt-4 space-y-3"
                          >
                            <div>
                              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                                Symptoms
                              </p>
                              <div className="flex flex-wrap gap-1">
                                {r.symptoms.map((s) => (
                                  <Badge key={s} variant="outline">
                                    {s}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-sm">
                              <div>
                                <span className="text-muted-foreground">
                                  BP:{" "}
                                </span>
                                <span className="font-medium">
                                  {r.vitals.bloodPressureSystolic.toString()}/
                                  {r.vitals.bloodPressureDiastolic.toString()}{" "}
                                  mmHg
                                </span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">
                                  HR:{" "}
                                </span>
                                <span className="font-medium">
                                  {r.vitals.heartRate.toString()} BPM
                                </span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">
                                  Weight:{" "}
                                </span>
                                <span className="font-medium">
                                  {r.vitals.weight.toString()} kg
                                </span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">
                                  Glucose:{" "}
                                </span>
                                <span className="font-medium">
                                  {r.vitals.glucoseLevel.toString()} mg/dL
                                </span>
                              </div>
                            </div>
                            {r.notes && (
                              <p className="text-sm text-muted-foreground italic">
                                Notes: {r.notes}
                              </p>
                            )}
                          </motion.div>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
      <AppFooter />
    </div>
  );
}
