import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Stethoscope, User } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import AppFooter from "../components/AppFooter";
import AppHeader from "../components/AppHeader";

type Message = { role: "user" | "ai"; text: string; time: string };

const SYMPTOM_CHIPS = [
  "Fever",
  "Headache",
  "Chest Pain",
  "Fatigue",
  "Cough",
  "Nausea",
  "Shortness of Breath",
  "Joint Pain",
];

const DISCLAIMER =
  "\n\n⚠️ *This is not a substitute for professional medical advice. Please consult a qualified healthcare professional for proper diagnosis and treatment.*";

function analyzeSymptoms(text: string): string {
  const t = text.toLowerCase();
  const results: string[] = [];

  if (
    (t.includes("chest pain") || t.includes("chest ache")) &&
    (t.includes("breathe") || t.includes("breath") || t.includes("shortness"))
  ) {
    return `🚨 **URGENT: Possible Cardiac Emergency**\n\nThe combination of chest pain and shortness of breath could indicate a serious heart condition. Please **call emergency services (911/112/108) immediately**. Do not drive yourself to the hospital.${DISCLAIMER}`;
  }
  if (t.includes("chest pain") || t.includes("chest ache")) {
    return `🚨 **Possible Heart Issue**\n\nChest pain can indicate a cardiac problem. If the pain is severe, radiates to your arm or jaw, or is accompanied by sweating, **call emergency services immediately**. If mild, see a doctor urgently today.${DISCLAIMER}`;
  }

  if (t.includes("fever") && (t.includes("cough") || t.includes("cold"))) {
    results.push(
      "🤒 **Possible Flu or COVID-19**\n\nSymptoms suggest a respiratory infection. Recommendations:\n• Rest and stay well hydrated\n• Take fever reducers (acetaminophen/ibuprofen) as needed\n• Monitor your temperature\n• **If fever persists more than 3 days, or breathing becomes difficult, see a doctor**\n• Consider getting tested for COVID-19",
    );
  } else if (t.includes("fever")) {
    results.push(
      "🌡️ **Fever Detected**\n\nFever can be caused by many infections. Stay hydrated, rest, and monitor your temperature. If fever exceeds 103°F (39.4°C) or lasts more than 3 days, consult a doctor.",
    );
  }

  if (
    t.includes("headache") &&
    (t.includes("nausea") ||
      t.includes("vomit") ||
      t.includes("sensitive to light"))
  ) {
    results.push(
      "🧠 **Possible Migraine**\n\nHeadache with nausea/light sensitivity suggests migraine. Recommendations:\n• Rest in a dark, quiet room\n• Stay hydrated\n• Try OTC pain relievers (ibuprofen works well for migraines)\n• If this is the worst headache of your life, seek emergency care immediately",
    );
  } else if (t.includes("headache")) {
    results.push(
      "💊 **Headache**\n\nMay be tension headache or dehydration. Drink water, rest, and try OTC pain relief. If severe or sudden, seek medical attention.",
    );
  }

  if (
    (t.includes("fatigue") || t.includes("tired")) &&
    (t.includes("urination") ||
      t.includes("urinate") ||
      t.includes("thirst") ||
      t.includes("thirsty"))
  ) {
    results.push(
      "🩸 **Possible Diabetes Risk**\n\nFatigue combined with frequent urination and excessive thirst are hallmark symptoms of diabetes. Please:\n• Consult your doctor for a blood glucose test\n• Avoid sugary foods until tested\n• This requires professional evaluation",
    );
  } else if (t.includes("fatigue") || t.includes("tired")) {
    results.push(
      "😴 **Fatigue**\n\nFatigue can have many causes: poor sleep, anemia, thyroid issues, or stress. Stay hydrated, maintain regular sleep, and eat nutritiously. If persistent, see a doctor for blood tests.",
    );
  }

  if (
    t.includes("shortness of breath") ||
    t.includes("can't breathe") ||
    t.includes("breathing difficulty")
  ) {
    results.push(
      "🫁 **Respiratory Issue / Possible Asthma or Anxiety**\n\nIf breathing difficulty is severe, **seek medical help immediately**. If mild:\n• Try slow, deep breathing\n• Use prescribed inhalers if you have asthma\n• Reduce anxiety triggers",
    );
  } else if (t.includes("cough")) {
    results.push(
      "😮‍💨 **Cough**\n\nCoughs can be from colds, allergies, or respiratory infections. Drink warm fluids, use a humidifier, and try honey-based syrups. If persistent >2 weeks or with blood, see a doctor.",
    );
  }

  if (
    t.includes("joint pain") ||
    t.includes("joint ache") ||
    t.includes("arthritis")
  ) {
    results.push(
      "🦴 **Joint Pain / Possible Arthritis**\n\nJoint pain may indicate arthritis or inflammation. Recommendations:\n• Apply ice/heat packs\n• Take anti-inflammatory medications (ibuprofen)\n• Consider seeing a rheumatologist for ongoing pain\n• Gentle exercise like swimming can help",
    );
  }

  if (t.includes("nausea") || t.includes("vomiting") || t.includes("stomach")) {
    results.push(
      "🤢 **Nausea / Stomach Issues**\n\nMay be gastroenteritis, food poisoning, or stress. Stay hydrated with clear fluids, avoid solid food for a few hours, and try ginger tea. If vomiting persists >24h or with severe pain, see a doctor.",
    );
  }

  if (
    t.includes("dizzy") ||
    t.includes("dizziness") ||
    t.includes("lightheaded")
  ) {
    results.push(
      "😵 **Dizziness**\n\nCan be caused by dehydration, low blood pressure, or inner ear issues. Sit or lie down, drink water. If accompanied by chest pain or numbness, seek emergency care.",
    );
  }

  if (results.length === 0) {
    return `👨‍⚕️ I understand you're not feeling well. I wasn't able to identify specific symptoms from your description. Could you describe your symptoms in more detail? For example: fever, headache, chest pain, fatigue, cough, nausea, joint pain, shortness of breath, or dizziness?${DISCLAIMER}`;
  }

  return `${results.join("\n\n")}${DISCLAIMER}`;
}

function formatMessage(text: string) {
  return text
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/\n/g, "<br />");
}

export default function AIDoctorPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      text: `👋 Hello! I'm your AI Health Assistant. I can help analyze your symptoms and provide general health guidance. Please describe your symptoms and I'll do my best to help you understand what might be going on.\n\nYou can type your symptoms or use the quick chips below.${DISCLAIMER}`,
      time: new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional scroll on messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function sendMessage(text: string) {
    if (!text.trim()) return;
    const time = new Date().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
    setMessages((prev) => [...prev, { role: "user", text, time }]);
    setInput("");
    setTimeout(() => {
      const reply = analyzeSymptoms(text);
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: reply,
          time: new Date().toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    }, 600);
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppHeader />
      <main className="flex-1 container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <Stethoscope className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-foreground">
                AI Doctor
              </h1>
              <p className="text-muted-foreground text-sm">
                Symptom analysis & health guidance
              </p>
            </div>
            <Badge className="bg-blue-600 text-white">AI Powered</Badge>
          </div>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Chat window */}
          <div className="border border-border rounded-2xl overflow-hidden shadow-card bg-card">
            <ScrollArea className="h-[480px] p-4">
              <div className="space-y-4">
                <AnimatePresence>
                  {messages.map((msg) => (
                    <motion.div
                      key={`${msg.role}-${msg.time}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
                    >
                      {/* Avatar */}
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 ${
                          msg.role === "ai" ? "bg-blue-100" : "bg-primary/10"
                        }`}
                      >
                        {msg.role === "ai" ? (
                          <Stethoscope className="w-4 h-4 text-blue-600" />
                        ) : (
                          <User className="w-4 h-4 text-primary" />
                        )}
                      </div>

                      {/* Bubble */}
                      <div
                        className={`max-w-[78%] rounded-2xl px-4 py-3 text-sm ${
                          msg.role === "user"
                            ? "bg-primary text-primary-foreground rounded-tr-sm"
                            : "bg-blue-50 text-foreground rounded-tl-sm border border-blue-100"
                        }`}
                      >
                        <div
                          // biome-ignore lint/security/noDangerouslySetInnerHtml: formatted message
                          dangerouslySetInnerHTML={{
                            __html: formatMessage(msg.text),
                          }}
                          className="leading-relaxed"
                        />
                        <p
                          className={`text-xs mt-1.5 ${msg.role === "user" ? "text-primary-foreground/70 text-right" : "text-muted-foreground"}`}
                        >
                          {msg.time}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                <div ref={bottomRef} />
              </div>
            </ScrollArea>

            {/* Quick symptom chips */}
            <div className="px-4 py-2 border-t border-border flex flex-wrap gap-2">
              {SYMPTOM_CHIPS.map((chip) => (
                <button
                  type="button"
                  key={chip}
                  onClick={() => sendMessage(chip)}
                  className="text-xs px-3 py-1 rounded-full border border-border hover:bg-accent hover:border-primary transition-colors"
                  data-ocid="ai_doctor.button"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border flex gap-3">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Describe your symptoms..."
                onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                className="flex-1"
                data-ocid="ai_doctor.input"
              />
              <Button
                onClick={() => sendMessage(input)}
                data-ocid="ai_doctor.submit_button"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </main>
      <AppFooter />
    </div>
  );
}
