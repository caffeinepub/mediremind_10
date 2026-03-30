import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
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
import { Skeleton } from "@/components/ui/skeleton";
import {
  Check,
  Clock,
  Loader2,
  Pencil,
  Pill,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Frequency } from "../backend.d";
import AppFooter from "../components/AppFooter";
import AppHeader from "../components/AppHeader";
import {
  useAddMedication,
  useDeleteMedication,
  useMedications,
  useUpdateMedication,
} from "../hooks/useQueries";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

type MedForm = {
  name: string;
  dosage: string;
  frequencyType: "Daily" | "Weekly";
  weeklyDays: number[];
  reminderTimes: string[];
  notes: string;
};

const EMPTY_FORM: MedForm = {
  name: "",
  dosage: "",
  frequencyType: "Daily",
  weeklyDays: [],
  reminderTimes: ["08:00"],
  notes: "",
};

export default function MedicationsPage() {
  const { data: meds, isLoading } = useMedications();
  const addMed = useAddMedication();
  const updateMed = useUpdateMedication();
  const deleteMed = useDeleteMedication();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<bigint | null>(null);
  const [form, setForm] = useState<MedForm>(EMPTY_FORM);
  const [deleteConfirmId, setDeleteConfirmId] = useState<bigint | null>(null);

  function openAdd() {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setDialogOpen(true);
  }

  function openEdit(med: {
    id: bigint;
    name: string;
    dosage: string;
    frequency: Frequency;
    reminderTimes: string[];
    notes?: string;
  }) {
    setEditingId(med.id);
    setForm({
      name: med.name,
      dosage: med.dosage,
      frequencyType: med.frequency.__kind__ === "Weekly" ? "Weekly" : "Daily",
      weeklyDays:
        med.frequency.__kind__ === "Weekly"
          ? med.frequency.Weekly.map(Number)
          : [],
      reminderTimes:
        med.reminderTimes.length > 0 ? med.reminderTimes : ["08:00"],
      notes: med.notes ?? "",
    });
    setDialogOpen(true);
  }

  function buildFrequency(): Frequency {
    if (form.frequencyType === "Weekly") {
      return { __kind__: "Weekly", Weekly: form.weeklyDays.map(BigInt) };
    }
    return { __kind__: "Daily", Daily: null };
  }

  async function handleSubmit() {
    const freq = buildFrequency();
    try {
      if (editingId !== null) {
        await updateMed.mutateAsync({
          id: editingId,
          name: form.name,
          dosage: form.dosage,
          frequency: freq,
          reminderTimes: form.reminderTimes,
          notes: form.notes || null,
          active: true,
        });
        toast.success("Medication updated!");
      } else {
        await addMed.mutateAsync({
          name: form.name,
          dosage: form.dosage,
          frequency: freq,
          reminderTimes: form.reminderTimes,
          notes: form.notes || null,
        });
        toast.success("Medication added!");
      }
      setDialogOpen(false);
    } catch {
      toast.error("Failed to save medication.");
    }
  }

  async function handleDelete(id: bigint) {
    try {
      await deleteMed.mutateAsync(id);
      toast.success("Medication deleted.");
      setDeleteConfirmId(null);
    } catch {
      toast.error("Failed to delete.");
    }
  }

  function toggleDay(day: number) {
    setForm((prev) => ({
      ...prev,
      weeklyDays: prev.weeklyDays.includes(day)
        ? prev.weeklyDays.filter((d) => d !== day)
        : [...prev.weeklyDays, day],
    }));
  }

  function addTime() {
    setForm((prev) => ({
      ...prev,
      reminderTimes: [...prev.reminderTimes, "12:00"],
    }));
  }

  function removeTime(i: number) {
    setForm((prev) => ({
      ...prev,
      reminderTimes: prev.reminderTimes.filter((_, idx) => idx !== i),
    }));
  }

  function updateTime(i: number, val: string) {
    setForm((prev) => {
      const times = [...prev.reminderTimes];
      times[i] = val;
      return { ...prev, reminderTimes: times };
    });
  }

  const isPending = addMed.isPending || updateMed.isPending;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppHeader />
      <main
        className="flex-1 container mx-auto px-4 py-8"
        data-ocid="medications.section"
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-extrabold text-foreground">
              My Medications
            </h1>
            <p className="text-muted-foreground mt-1">
              Manage your medication schedule
            </p>
          </div>
          <Button
            onClick={openAdd}
            className="gap-2"
            data-ocid="medications.primary_button"
          >
            <Plus className="w-4 h-4" />
            Add Medication
          </Button>
        </div>

        {isLoading ? (
          <div className="space-y-4" data-ocid="medications.loading_state">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-28 rounded-xl" />
            ))}
          </div>
        ) : !meds || meds.length === 0 ? (
          <Card data-ocid="medications.empty_state">
            <CardContent className="py-20 text-center">
              <Pill className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
              <p className="text-xl font-semibold text-muted-foreground">
                No medications yet
              </p>
              <p className="text-muted-foreground text-sm mt-2">
                Add your first medication to get started
              </p>
              <Button className="mt-6" onClick={openAdd}>
                Add Medication
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {meds.map((med, i) => (
              <Card
                key={med.id.toString()}
                className="hover:shadow-card transition-shadow"
                data-ocid={`medications.item.${i + 1}`}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Pill className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{med.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          {med.dosage}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => openEdit(med)}
                        data-ocid={`medications.edit_button.${i + 1}`}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-destructive hover:bg-destructive/10"
                        onClick={() => setDeleteConfirmId(med.id)}
                        data-ocid={`medications.delete_button.${i + 1}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0 flex flex-wrap gap-2">
                  <Badge variant="secondary">
                    {med.frequency.__kind__ === "Daily"
                      ? "Daily"
                      : `Weekly (${(med.frequency as { __kind__: "Weekly"; Weekly: bigint[] }).Weekly.map((n) => DAYS[Number(n)]).join(", ")})`}
                  </Badge>
                  {med.reminderTimes.map((t) => (
                    <Badge key={t} variant="outline" className="gap-1">
                      <Clock className="w-3 h-3" />
                      {t}
                    </Badge>
                  ))}
                  {med.active && (
                    <Badge className="bg-success/20 text-success border-0">
                      Active
                    </Badge>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg" data-ocid="medications.dialog">
          <DialogHeader>
            <DialogTitle>
              {editingId !== null ? "Edit Medication" : "Add Medication"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Name</Label>
                <Input
                  placeholder="e.g. Metformin"
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  data-ocid="medications.input"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Dosage</Label>
                <Input
                  placeholder="e.g. 500mg"
                  value={form.dosage}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, dosage: e.target.value }))
                  }
                  data-ocid="medications.input"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Frequency</Label>
              <Select
                value={form.frequencyType}
                onValueChange={(v) =>
                  setForm((p) => ({
                    ...p,
                    frequencyType: v as "Daily" | "Weekly",
                  }))
                }
              >
                <SelectTrigger data-ocid="medications.select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Daily">Daily</SelectItem>
                  <SelectItem value="Weekly">Weekly</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {form.frequencyType === "Weekly" && (
              <div className="space-y-1.5">
                <Label>Days</Label>
                <div className="flex gap-2 flex-wrap">
                  {DAYS.map((day, idx) => (
                    <button
                      type="button"
                      key={day}
                      onClick={() => toggleDay(idx)}
                      data-ocid="medications.toggle"
                      className={`w-10 h-10 rounded-full text-xs font-semibold border transition-colors ${
                        form.weeklyDays.includes(idx)
                          ? "bg-primary text-white border-primary"
                          : "border-border text-muted-foreground hover:border-primary"
                      }`}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <Label>Reminder Times</Label>
              <div className="space-y-2">
                {form.reminderTimes.map((t, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: reminder times order is meaningful
                  <div key={`time-${i}`} className="flex gap-2 items-center">
                    <Input
                      type="time"
                      value={t}
                      onChange={(e) => updateTime(i, e.target.value)}
                      data-ocid="medications.input"
                      className="flex-1"
                    />
                    {form.reminderTimes.length > 1 && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeTime(i)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={addTime}
                  className="gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Time
                </Button>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Notes (optional)</Label>
              <Input
                placeholder="Take with food, etc."
                value={form.notes}
                onChange={(e) =>
                  setForm((p) => ({ ...p, notes: e.target.value }))
                }
                data-ocid="medications.input"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDialogOpen(false)}
              data-ocid="medications.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={isPending || !form.name || !form.dosage}
              data-ocid="medications.submit_button"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Check className="w-4 h-4 mr-1" />
                  {editingId !== null ? "Update" : "Add Medication"}
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirm */}
      <Dialog
        open={deleteConfirmId !== null}
        onOpenChange={() => setDeleteConfirmId(null)}
      >
        <DialogContent data-ocid="medications.dialog">
          <DialogHeader>
            <DialogTitle>Delete Medication?</DialogTitle>
          </DialogHeader>
          <p className="text-muted-foreground">
            This will permanently delete this medication and all its dose logs.
            This cannot be undone.
          </p>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteConfirmId(null)}
              data-ocid="medications.cancel_button"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() =>
                deleteConfirmId !== null && handleDelete(deleteConfirmId)
              }
              disabled={deleteMed.isPending}
              data-ocid="medications.confirm_button"
            >
              {deleteMed.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                "Delete"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AppFooter />
    </div>
  );
}
