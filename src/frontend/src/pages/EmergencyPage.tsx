import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AlertTriangle, Phone, Plus, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import AppFooter from "../components/AppFooter";
import AppHeader from "../components/AppHeader";
import {
  useAddEmergencyContact,
  useDeleteEmergencyContact,
  useEmergencyContacts,
} from "../hooks/useQueries";

const GLOBAL_NUMBERS = [
  { label: "911", desc: "USA", color: "bg-red-500" },
  { label: "999", desc: "UK", color: "bg-blue-600" },
  { label: "112", desc: "Europe", color: "bg-yellow-500" },
  { label: "108", desc: "India", color: "bg-orange-500" },
];

export default function EmergencyPage() {
  const { data: contacts = [], isLoading } = useEmergencyContacts();
  const addContact = useAddEmergencyContact();
  const deleteContact = useDeleteEmergencyContact();
  const [sosOpen, setSosOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [relationship, setRelationship] = useState("");

  async function handleAdd() {
    if (!name || !phone || !relationship) {
      toast.error("Please fill all fields");
      return;
    }
    try {
      await addContact.mutateAsync({ name, phone, relationship });
      toast.success("Contact added!");
      setName("");
      setPhone("");
      setRelationship("");
    } catch {
      toast.error("Failed to add contact");
    }
  }

  async function handleDelete(id: bigint) {
    try {
      await deleteContact.mutateAsync(id);
      toast.success("Contact removed");
    } catch {
      toast.error("Failed to delete contact");
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppHeader />
      <main className="flex-1 container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <Phone className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <h1 className="text-3xl font-extrabold text-foreground">
                Emergency Contacts
              </h1>
              <p className="text-muted-foreground text-sm">
                Quick access to your emergency network
              </p>
            </div>
            <Badge className="bg-red-600 text-white text-sm px-3">911</Badge>
          </div>

          {/* SOS Button */}
          <Dialog open={sosOpen} onOpenChange={setSosOpen}>
            <DialogTrigger asChild>
              <Button
                data-ocid="emergency.open_modal_button"
                className="bg-red-600 hover:bg-red-700 text-white font-black text-xl px-8 py-6 rounded-2xl shadow-lg animate-pulse"
              >
                🆘 SOS
              </Button>
            </DialogTrigger>
            <DialogContent data-ocid="emergency.dialog">
              <DialogHeader>
                <DialogTitle className="text-red-600 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" /> Emergency Contacts
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-3 mt-2">
                {GLOBAL_NUMBERS.map((n) => (
                  <a
                    key={n.label}
                    href={`tel:${n.label}`}
                    className="flex items-center gap-3 p-3 rounded-lg border border-red-200 hover:bg-red-50 transition-colors"
                  >
                    <span
                      className={`${n.color} text-white font-bold px-3 py-1 rounded-full text-sm`}
                    >
                      {n.label}
                    </span>
                    <span className="font-medium">{n.desc} Emergency</span>
                    <Phone className="w-4 h-4 text-red-500 ml-auto" />
                  </a>
                ))}
                {contacts.map((c) => (
                  <a
                    key={c.id.toString()}
                    href={`tel:${c.phone}`}
                    className="flex items-center gap-3 p-3 rounded-lg border border-border hover:bg-accent transition-colors"
                  >
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold text-sm">
                      {c.name[0]}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{c.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {c.phone} · {c.relationship}
                      </p>
                    </div>
                    <Phone className="w-4 h-4 text-primary ml-auto" />
                  </a>
                ))}
              </div>
            </DialogContent>
          </Dialog>
        </motion.div>

        {/* Global emergency numbers */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              Global Emergency Numbers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {GLOBAL_NUMBERS.map((n) => (
                <a
                  key={n.label}
                  href={`tel:${n.label}`}
                  className={`${n.color} text-white font-bold px-5 py-3 rounded-xl flex items-center gap-2 shadow hover:opacity-90 transition-opacity`}
                  data-ocid="emergency.button"
                >
                  <Phone className="w-4 h-4" />
                  {n.label}{" "}
                  <span className="font-normal text-sm opacity-90">
                    ({n.desc})
                  </span>
                </a>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Add Contact Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="w-5 h-5" /> Add Emergency Contact
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1">
                <Label>Full Name</Label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="John Doe"
                  data-ocid="emergency.input"
                />
              </div>
              <div className="space-y-1">
                <Label>Phone Number</Label>
                <Input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 555 000 0000"
                  data-ocid="emergency.input"
                />
              </div>
              <div className="space-y-1">
                <Label>Relationship</Label>
                <Select value={relationship} onValueChange={setRelationship}>
                  <SelectTrigger data-ocid="emergency.select">
                    <SelectValue placeholder="Select..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Family">Family</SelectItem>
                    <SelectItem value="Friend">Friend</SelectItem>
                    <SelectItem value="Doctor">Doctor</SelectItem>
                    <SelectItem value="Hospital">Hospital</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <Button
              className="mt-4 gap-2"
              onClick={handleAdd}
              disabled={addContact.isPending}
              data-ocid="emergency.submit_button"
            >
              <Plus className="w-4 h-4" />
              Add Contact
            </Button>
          </CardContent>
        </Card>

        {/* Contacts List */}
        <Card>
          <CardHeader>
            <CardTitle>My Emergency Contacts</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <p
                className="text-muted-foreground text-sm"
                data-ocid="emergency.loading_state"
              >
                Loading contacts...
              </p>
            ) : contacts.length === 0 ? (
              <div
                className="text-center py-8 text-muted-foreground"
                data-ocid="emergency.empty_state"
              >
                <Phone className="w-10 h-10 mx-auto mb-2 opacity-30" />
                <p>No emergency contacts added yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {contacts.map((c, i) => (
                  <motion.div
                    key={c.id.toString()}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center justify-between p-4 rounded-xl border border-border bg-card"
                    data-ocid={`emergency.item.${i + 1}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
                        {c.name[0]}
                      </div>
                      <div>
                        <p className="font-semibold">{c.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {c.phone}
                        </p>
                      </div>
                      <Badge variant="outline">{c.relationship}</Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <a href={`tel:${c.phone}`}>
                        <Button
                          size="icon"
                          variant="outline"
                          className="text-green-600 border-green-200 hover:bg-green-50"
                        >
                          <Phone className="w-4 h-4" />
                        </Button>
                      </a>
                      <Button
                        size="icon"
                        variant="outline"
                        className="text-red-500 border-red-200 hover:bg-red-50"
                        onClick={() => handleDelete(c.id)}
                        data-ocid={`emergency.delete_button.${i + 1}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
      <AppFooter />
    </div>
  );
}
