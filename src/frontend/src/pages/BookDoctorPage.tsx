import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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

const TIME_SLOTS = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
];

const DATES = Array.from({ length: 5 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i);
  return {
    label:
      i === 0
        ? "Today"
        : i === 1
          ? "Tomorrow"
          : d.toLocaleDateString("en-US", {
              weekday: "short",
              month: "short",
              day: "numeric",
            }),
    value: d.toISOString().split("T")[0],
  };
});

export default function BookDoctorPage() {
  const [selectedDoctor, setSelectedDoctor] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState(DATES[0].value);
  const [selectedTime, setSelectedTime] = useState("");
  const [callType, setCallType] = useState<"video" | "audio">("video");

  function handleBook() {
    if (!selectedDoctor || !selectedTime) {
      toast.error("Please select a doctor and time slot");
      return;
    }
    const doc = DOCTORS.find((d) => d.id === selectedDoctor);
    toast.success(
      `✅ Appointment booked with ${doc?.name} on ${selectedDate} at ${selectedTime} (${callType === "video" ? "Video" : "Audio"} Call)`,
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppHeader />
      <main className="flex-1 container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
              <Calendar className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-foreground">
                Book Doctor Call
              </h1>
              <p className="text-muted-foreground text-sm">
                Connect with certified doctors instantly
              </p>
            </div>
          </div>
        </motion.div>

        {/* Doctor selection */}
        <div>
          <h2 className="font-bold text-lg mb-4">Choose Your Doctor</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DOCTORS.map((doc, i) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                data-ocid={`book_doctor.item.${i + 1}`}
              >
                <Card
                  className={`cursor-pointer transition-all hover:shadow-card ${
                    selectedDoctor === doc.id
                      ? "border-2 border-primary ring-2 ring-primary/20"
                      : "border border-border"
                  }`}
                  onClick={() => setSelectedDoctor(doc.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/30 to-purple-400/30 flex items-center justify-center font-bold text-primary">
                        {doc.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-sm">{doc.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {doc.specialty}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex items-center gap-0.5 text-yellow-500">
                            {[0, 1, 2, 3, 4].map((j) => (
                              <Star
                                key={`star-${doc.id}-${j}`}
                                className={`w-3 h-3 ${j < Math.floor(doc.rating) ? "fill-yellow-500" : ""}`}
                              />
                            ))}
                            <span className="text-xs text-muted-foreground ml-1">
                              {doc.rating}
                            </span>
                          </div>
                        </div>
                        <Badge
                          className={`${doc.availColor} text-white text-xs mt-1`}
                        >
                          {doc.available}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Booking details */}
        {selectedDoctor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Call type */}
            <Card>
              <CardHeader>
                <CardTitle>Call Type</CardTitle>
              </CardHeader>
              <CardContent className="flex gap-3">
                <Button
                  variant={callType === "video" ? "default" : "outline"}
                  onClick={() => setCallType("video")}
                  className="gap-2"
                  data-ocid="book_doctor.toggle"
                >
                  <Video className="w-4 h-4" /> Video Call
                </Button>
                <Button
                  variant={callType === "audio" ? "default" : "outline"}
                  onClick={() => setCallType("audio")}
                  className="gap-2"
                  data-ocid="book_doctor.toggle"
                >
                  <Phone className="w-4 h-4" /> Audio Call
                </Button>
              </CardContent>
            </Card>

            {/* Date */}
            <Card>
              <CardHeader>
                <CardTitle>Select Date</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {DATES.map((d) => (
                  <Button
                    key={d.value}
                    variant={selectedDate === d.value ? "default" : "outline"}
                    onClick={() => setSelectedDate(d.value)}
                    data-ocid="book_doctor.button"
                  >
                    {d.label}
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Time */}
            <Card>
              <CardHeader>
                <CardTitle>Select Time Slot</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {TIME_SLOTS.map((t) => (
                  <Button
                    key={t}
                    variant={selectedTime === t ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedTime(t)}
                    data-ocid="book_doctor.button"
                  >
                    {t}
                  </Button>
                ))}
              </CardContent>
            </Card>

            <Button
              size="lg"
              onClick={handleBook}
              className="w-full sm:w-auto gap-2"
              data-ocid="book_doctor.primary_button"
            >
              <Calendar className="w-5 h-5" />
              Book Appointment
            </Button>
          </motion.div>
        )}
      </main>
      <AppFooter />
    </div>
  );
}
