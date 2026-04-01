import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calculator } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import AppFooter from "../components/AppFooter";
import AppHeader from "../components/AppHeader";

type BMIResult = {
  bmi: number;
  category: string;
  color: string;
  idealMin: number;
  idealMax: number;
  calories: number;
  bodyFat: number;
  position: number;
  tips: string[];
};

function calcBMI(
  height: number,
  weight: number,
  age: number,
  gender: "male" | "female",
): BMIResult {
  const h = height / 100;
  const bmi = Math.round((weight / (h * h)) * 10) / 10;

  let category = "Normal weight";
  let color = "#22c55e";
  if (bmi < 18.5) {
    category = "Underweight";
    color = "#3b82f6";
  } else if (bmi < 25) {
    category = "Normal weight";
    color = "#22c55e";
  } else if (bmi < 30) {
    category = "Overweight";
    color = "#f59e0b";
  } else {
    category = "Obese";
    color = "#ef4444";
  }

  const idealMin = Math.round(18.5 * h * h * 10) / 10;
  const idealMax = Math.round(24.9 * h * h * 10) / 10;

  // Harris-Benedict BMR
  let bmr =
    gender === "male"
      ? 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age
      : 447.593 + 9.247 * weight + 3.098 * height - 4.33 * age;
  const calories = Math.round(bmr * 1.55); // moderate activity

  // Deurenberg body fat
  const bodyFat =
    Math.round(
      (1.2 * bmi + 0.23 * age - 10.8 * (gender === "male" ? 1 : 0) - 5.4) * 10,
    ) / 10;

  // position on scale 0-100
  const position = Math.min(100, Math.max(0, ((bmi - 15) / 25) * 100));

  const tips: Record<string, string[]> = {
    Underweight: [
      "Increase calorie intake with nutrient-dense foods",
      "Add protein-rich foods: eggs, chicken, dairy, legumes",
      "Do strength training to build lean muscle mass",
      "Eat 5-6 small meals throughout the day",
      "Consider healthy fats: avocado, nuts, olive oil",
    ],
    "Normal weight": [
      "Maintain your balanced diet — you're doing great!",
      "Stay active with 150+ minutes of exercise per week",
      "Eat a variety of colorful fruits and vegetables daily",
      "Stay hydrated: aim for 8 glasses of water per day",
      "Get 7-9 hours of quality sleep each night",
    ],
    Overweight: [
      "Reduce sugar and processed food intake",
      "Aim for a 300-500 calorie daily deficit",
      "Add 30 minutes of cardio exercise daily",
      "Increase fiber intake with vegetables and whole grains",
      "Track your meals to stay accountable",
    ],
    Obese: [
      "Consult a healthcare professional for personalized advice",
      "Start with low-impact exercise: walking, swimming",
      "Focus on whole foods and limit processed foods",
      "Set small, achievable goals (0.5-1 kg/week)",
      "Build a support system for your wellness journey",
    ],
  };

  return {
    bmi,
    category,
    color,
    idealMin,
    idealMax,
    calories,
    bodyFat,
    position,
    tips: tips[category],
  };
}

export default function BMICalculatorPage() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [result, setResult] = useState<BMIResult | null>(null);

  function handleCalc() {
    const h = Number.parseFloat(height);
    const w = Number.parseFloat(weight);
    const a = Number.parseInt(age);
    if (!h || !w || !a || h < 50 || h > 300 || w < 10 || w > 500) return;
    setResult(calcBMI(h, w, a, gender));
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-white">
      <AppHeader />
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-teal-100 text-teal-800 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Calculator className="w-4 h-4" />
            Body Health Calculator
          </div>
          <h1 className="text-3xl font-extrabold text-foreground mb-2">
            BMI & Body Analyzer
          </h1>
          <p className="text-muted-foreground">
            Calculate your BMI, ideal weight, calorie needs, and body fat
            estimate.
          </p>
        </motion.div>

        <Card className="mb-6 shadow-lg border-teal-100">
          <CardHeader>
            <CardTitle className="text-base">Enter Your Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Height (cm)</Label>
                <Input
                  type="number"
                  placeholder="e.g. 170"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  data-ocid="bmi.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Weight (kg)</Label>
                <Input
                  type="number"
                  placeholder="e.g. 65"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  data-ocid="bmi.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Age (years)</Label>
                <Input
                  type="number"
                  placeholder="e.g. 25"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  data-ocid="bmi.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Gender</Label>
                <div className="flex gap-2">
                  {(["male", "female"] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGender(g)}
                      data-ocid="bmi.toggle"
                      className={`flex-1 py-2 rounded-lg text-sm font-semibold border-2 transition-all ${
                        gender === g
                          ? "bg-teal-500 text-white border-teal-500"
                          : "bg-white text-muted-foreground border-border hover:border-teal-300"
                      }`}
                    >
                      {g.charAt(0).toUpperCase() + g.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <Button
              onClick={handleCalc}
              className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white"
              data-ocid="bmi.primary_button"
            >
              <Calculator className="w-4 h-4 mr-2" />
              Calculate BMI
            </Button>
          </CardContent>
        </Card>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-4"
            >
              {/* BMI Result Card */}
              <Card
                className="shadow-xl border-2 overflow-hidden"
                style={{ borderColor: `${result.color}44` }}
                data-ocid="bmi.card"
              >
                <div
                  className="py-6 text-center text-white"
                  style={{
                    background: `linear-gradient(135deg, ${result.color}, ${result.color}cc)`,
                  }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                  >
                    <p className="text-6xl font-black mb-1">{result.bmi}</p>
                    <p className="text-white/80 text-sm mb-3">BMI Score</p>
                    <Badge className="bg-white/20 text-white border-white/30 text-base px-4 py-1">
                      {result.category}
                    </Badge>
                  </motion.div>
                </div>
                <CardContent className="pt-6 space-y-4">
                  {/* Scale */}
                  <div>
                    <p className="text-xs text-muted-foreground mb-2 font-medium">
                      BMI Scale
                    </p>
                    <div className="relative h-4 rounded-full overflow-hidden">
                      <div className="absolute inset-0 flex">
                        <div
                          className="flex-1"
                          style={{ background: "#3b82f6" }}
                        />
                        <div
                          className="flex-1"
                          style={{ background: "#22c55e" }}
                        />
                        <div
                          className="flex-1"
                          style={{ background: "#f59e0b" }}
                        />
                        <div
                          className="flex-1"
                          style={{ background: "#ef4444" }}
                        />
                      </div>
                      <motion.div
                        className="absolute top-0 bottom-0 w-1 bg-white shadow-md rounded"
                        initial={{ left: "0%" }}
                        animate={{ left: `${result.position}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>15</span>
                      <span className="text-green-600 font-medium">Normal</span>
                      <span>40</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <StatBox
                      label="Ideal Weight"
                      value={`${result.idealMin}–${result.idealMax} kg`}
                      color="#22c55e"
                    />
                    <StatBox
                      label="Daily Calories"
                      value={`${result.calories} kcal`}
                      color="#f97316"
                    />
                    <StatBox
                      label="Body Fat Est."
                      value={`${result.bodyFat}%`}
                      color="#8b5cf6"
                    />
                    <StatBox
                      label="BMI Category"
                      value={result.category}
                      color={result.color}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Tips */}
              <Card className="shadow-md border-teal-100">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">
                    💡 Health Tips for You
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {result.tips.map((tip, i) => (
                    <motion.div
                      key={tip}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + i * 0.1 }}
                      className="flex items-start gap-2"
                    >
                      <span className="text-teal-500 font-bold mt-0.5">✓</span>
                      <p className="text-sm text-foreground">{tip}</p>
                    </motion.div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <AppFooter />
    </div>
  );
}

function StatBox({
  label,
  value,
  color,
}: { label: string; value: string; color: string }) {
  return (
    <div
      className="rounded-xl p-3 text-center"
      style={{ background: `${color}18` }}
    >
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className="text-sm font-bold" style={{ color }}>
        {value}
      </p>
    </div>
  );
}
