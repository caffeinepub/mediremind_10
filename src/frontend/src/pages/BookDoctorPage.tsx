import { Button } from "@/components/ui/button";
import { Calendar, Phone, Star, Video } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import AppFooter from "../components/AppFooter";
import AppHeader from "../components/AppHeader";

const DOCTORS = [
  {
    id: 1,
    name: "Dr. Arjun Sharma",
    specialty: "General Physician",
    rating: 4.8,
    available: "Available Now",
    availColor: "bg-green-500",
    avatar: "AS",
  },
  {
    id: 2,
    name: "Dr. Priya Mehta",
    specialty: "Cardiologist",
    rating: 4.9,
    available: "Available Now",
    availColor: "bg-green-500",
    avatar: "PM",
  },
  {
    id: 3,
    name: "Dr. Ramesh Patel",
    specialty: "Dermatologist",
    rating: 4.7,
    available: "Next: Tomorrow",
    availColor: "bg-yellow-500",
    avatar: "RP",
  },
  {
    id: 4,
    name: "Dr. Sneha Nair",
    specialty: "Neurologist",
    rating: 4.8,
    available: "Available Now",
    availColor: "bg-green-500",
    avatar: "SN",
  },
  {
    id: 5,
    name: "Dr. Vikram Singh",
    specialty: "Orthopedist",
    rating: 4.6,
    available: "Next: Tomorrow",
    availColor: "bg-yellow-500",
    avatar: "VS",
  },
  {
    id: 6,
    name: "Dr. Kavita Iyer",
    specialty: "Psychiatrist",
    rating: 4.9,
    available: "Available Now",
    availColor: "bg-green-500",
    avatar: "KI",
  },
];

const MORNING_SLOTS = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
];
const AFTERNOON_SLOTS = ["12:00 PM", "01:00 PM", "02:00 PM", "02:30 PM"];
const EVENING_SLOTS = ["04:00 PM", "05:00 PM", "06:00 PM", "06:30 PM"];

const WEEK_DAYS = Array.from({ length: 5 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return {
    day: d.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase(),
    date: d.getDate(),
    value: d.toISOString().split("T")[0],
  };
});

export default function BookDoctorPage() {
  const [selectedDoctor, setSelectedDoctor] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState(WEEK_DAYS[0].value);
  const [selectedTime, setSelectedTime] = useState("");
  const [callType, setCallType] = useState<"video" | "audio">("video");

  const selectedDoc = DOCTORS.find((d) => d.id === selectedDoctor);

  function handleBook() {
    if (!selectedDoctor || !selectedTime) {
      toast.error("Please select a doctor and time slot");
      return;
    }
    toast.success(
      `✅ Appointment booked with ${selectedDoc?.name} on ${selectedDate} at ${selectedTime}`,
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppHeader />

      {/* Navy page header */}
      {selectedDoc ? (
        <div
          className="relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.29 0.13 264), oklch(0.24 0.11 260))",
          }}
        >
          <div
            className="absolute -top-4 -right-4 w-32 h-32 rounded-full opacity-10"
            style={{ background: "oklch(0.66 0.12 187)" }}
          />
          <div className="container mx-auto px-4 pt-6 pb-8 relative z-10">
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center font-bold text-white text-base flex-shrink-0"
                style={{ background: "oklch(0.66 0.12 187)" }}
              >
                {selectedDoc.avatar}
              </div>
              <div>
                <h1 className="text-xl font-display font-bold text-white">
                  {selectedDoc.name}
                </h1>
                <p className="text-white/70 text-sm">{selectedDoc.specialty}</p>
                <div className="flex items-center gap-0.5 mt-1">
                  {[0, 1, 2, 3, 4].map((j) => (
                    <Star
                      key={j}
                      className={`w-3.5 h-3.5 ${j < Math.floor(selectedDoc.rating) ? "fill-yellow-400 text-yellow-400" : "text-white/30"}`}
                    />
                  ))}
                  <span className="text-white/70 text-xs ml-1">
                    {selectedDoc.rating}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div
          className="relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.29 0.13 264), oklch(0.24 0.11 260))",
          }}
        >
          <div className="container mx-auto px-4 pt-8 pb-10 relative z-10">
            <h1 className="text-2xl font-display font-bold text-white uppercase tracking-wide">
              Book Doctor Call
            </h1>
            <p className="text-white/70 text-sm mt-1">
              Connect with certified specialists instantly
            </p>
          </div>
        </div>
      )}

      <main className="flex-1 container mx-auto px-4 py-6 space-y-6">
        {/* Choose Doctor */}
        <section>
          <h2
            className="text-sm font-display font-bold uppercase tracking-widest mb-4"
            style={{ color: "oklch(0.66 0.12 187)" }}
          >
            Choose Your Doctor
          </h2>
          <div className="space-y-3">
            {DOCTORS.map((doc, i) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                data-ocid={`book_doctor.item.${i + 1}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedDoctor(doc.id)}
                  className="w-full bg-card rounded-2xl p-4 card-shadow flex items-center gap-3 text-left transition-all"
                  style={{
                    border:
                      selectedDoctor === doc.id
                        ? "2px solid oklch(0.66 0.12 187)"
                        : "2px solid transparent",
                    boxShadow:
                      selectedDoctor === doc.id
                        ? "0 0 0 3px oklch(0.66 0.12 187 / 0.15)"
                        : undefined,
                  }}
                >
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
                    <p className="text-xs text-muted-foreground">Specialists</p>
                    <div className="flex items-center gap-0.5 mt-0.5">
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
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full text-white ${doc.availColor}`}
                  >
                    {doc.available === "Available Now" ? "Now" : "Tomorrow"}
                  </span>
                </button>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Booking details */}
        {selectedDoctor && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Call type */}
            <section>
              <h2
                className="text-sm font-display font-bold uppercase tracking-widest mb-3"
                style={{ color: "oklch(0.66 0.12 187)" }}
              >
                Call Type
              </h2>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setCallType("video")}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full font-semibold text-sm transition-all"
                  style={{
                    background:
                      callType === "video"
                        ? "oklch(0.66 0.12 187)"
                        : "oklch(0.94 0.015 222)",
                    color:
                      callType === "video" ? "white" : "oklch(0.60 0.04 226)",
                  }}
                  data-ocid="book_doctor.toggle"
                >
                  <Video className="w-4 h-4" /> Video Call
                </button>
                <button
                  type="button"
                  onClick={() => setCallType("audio")}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full font-semibold text-sm transition-all"
                  style={{
                    background:
                      callType === "audio"
                        ? "oklch(0.66 0.12 187)"
                        : "oklch(0.94 0.015 222)",
                    color:
                      callType === "audio" ? "white" : "oklch(0.60 0.04 226)",
                  }}
                  data-ocid="book_doctor.toggle"
                >
                  <Phone className="w-4 h-4" /> Audio Call
                </button>
              </div>
            </section>

            {/* Date chips — Mon-Fri style */}
            <section>
              <h2
                className="text-sm font-display font-bold uppercase tracking-widest mb-3"
                style={{ color: "oklch(0.66 0.12 187)" }}
              >
                Choose Your Date
              </h2>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {WEEK_DAYS.map((d) => (
                  <button
                    type="button"
                    key={d.value}
                    onClick={() => setSelectedDate(d.value)}
                    className="flex flex-col items-center px-4 py-3 rounded-2xl min-w-[58px] font-semibold text-xs transition-all flex-shrink-0"
                    style={{
                      background:
                        selectedDate === d.value
                          ? "oklch(0.66 0.12 187)"
                          : "oklch(0.94 0.015 222)",
                      color:
                        selectedDate === d.value
                          ? "white"
                          : "oklch(0.60 0.04 226)",
                    }}
                    data-ocid="book_doctor.button"
                  >
                    <span className="text-[10px] tracking-widest mb-0.5">
                      {d.day}
                    </span>
                    <span className="text-lg font-bold">{d.date}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Time slots */}
            {[
              { label: "Morning", slots: MORNING_SLOTS },
              { label: "Afternoon", slots: AFTERNOON_SLOTS },
              { label: "Evening", slots: EVENING_SLOTS },
            ].map(({ label, slots }) => (
              <section key={label}>
                <h2
                  className="text-sm font-display font-bold uppercase tracking-widest mb-3"
                  style={{ color: "oklch(0.66 0.12 187)" }}
                >
                  {label}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {slots.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setSelectedTime(t)}
                      className="px-4 py-2 rounded-full text-sm font-medium transition-all"
                      style={{
                        background:
                          selectedTime === t
                            ? "oklch(0.66 0.12 187)"
                            : "oklch(0.94 0.015 222)",
                        color:
                          selectedTime === t ? "white" : "oklch(0.60 0.04 226)",
                        border:
                          selectedTime === t
                            ? "none"
                            : "1px solid oklch(0.88 0.02 222)",
                      }}
                      data-ocid="book_doctor.button"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </section>
            ))}

            {/* Book Now */}
            <Button
              size="lg"
              onClick={handleBook}
              className="w-full rounded-full text-white font-semibold text-base py-6 gap-2"
              style={{ background: "oklch(0.66 0.12 187)" }}
              data-ocid="book_doctor.primary_button"
            >
              <Calendar className="w-5 h-5" />
              Book Now
            </Button>
          </motion.div>
        )}
      </main>
      <AppFooter />
    </div>
  );
}
