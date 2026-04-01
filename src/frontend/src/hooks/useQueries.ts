import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  DoseLog,
  DoseStatus,
  EmergencyContact,
  Frequency,
  HealthReport,
  Medication,
  UserProfile,
} from "../backend.d";

// localStorage helpers
function ls<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function lsSet(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value));
}

function nextId(items: { id: string }[]): string {
  const max = items.reduce((m, i) => Math.max(m, Number(i.id)), 0);
  return String(max + 1);
}

// Stored types (string ids for JSON serialization)
type StoredMed = {
  id: string;
  name: string;
  dosage: string;
  frequency: Frequency;
  reminderTimes: string[];
  notes?: string;
  active: boolean;
};

type StoredDoseLog = {
  id: string;
  medicationId: string;
  scheduledTime: string;
  scheduledDate: string;
  status: string;
  takenAt?: string;
  notes?: string;
};

type StoredContact = {
  id: string;
  name: string;
  phone: string;
  relationship: string;
};

type StoredReport = {
  id: string;
  timestamp: string;
  symptoms: string[];
  vitals: {
    weight: string;
    glucoseLevel: string;
    heartRate: string;
    bloodPressureDiastolic: string;
    bloodPressureSystolic: string;
  };
  notes?: string;
};

// Converters: stored -> typed
function toMed(m: StoredMed): Medication {
  return { ...m, id: BigInt(m.id), reminderTimes: m.reminderTimes ?? [] };
}

function toDoseLog(d: StoredDoseLog): DoseLog {
  return {
    id: BigInt(d.id),
    medicationId: BigInt(d.medicationId),
    scheduledTime: d.scheduledTime,
    scheduledDate: d.scheduledDate,
    status: d.status as DoseStatus,
    takenAt: d.takenAt ? BigInt(d.takenAt) : undefined,
    notes: d.notes,
  };
}

function toContact(c: StoredContact): EmergencyContact {
  return { ...c, id: BigInt(c.id) };
}

function toReport(r: StoredReport): HealthReport {
  return {
    id: BigInt(r.id),
    timestamp: BigInt(r.timestamp),
    symptoms: r.symptoms,
    vitals: {
      weight: BigInt(r.vitals.weight),
      glucoseLevel: BigInt(r.vitals.glucoseLevel),
      heartRate: BigInt(r.vitals.heartRate),
      bloodPressureDiastolic: BigInt(r.vitals.bloodPressureDiastolic),
      bloodPressureSystolic: BigInt(r.vitals.bloodPressureSystolic),
    },
    notes: r.notes,
  };
}

const KEYS = {
  meds: "mr_medications",
  doseLogs: "mr_dose_logs",
  contacts: "mr_emergency_contacts",
  reports: "mr_health_reports",
  profile: "mr_profile",
};

// Medications
export function useMedications() {
  return useQuery({
    queryKey: ["medications"],
    queryFn: () => ls<StoredMed[]>(KEYS.meds, []).map(toMed),
  });
}

export function useTodaysMedications() {
  return useQuery({
    queryKey: ["todaysMedications"],
    queryFn: () =>
      ls<StoredMed[]>(KEYS.meds, [])
        .filter((m) => m.active)
        .map(toMed),
    refetchInterval: 60_000,
  });
}

export function useAddMedication() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      dosage: string;
      frequency: Frequency;
      reminderTimes: string[];
      notes: string | null;
    }) => {
      const meds = ls<StoredMed[]>(KEYS.meds, []);
      const newMed: StoredMed = {
        id: nextId(meds),
        name: data.name,
        dosage: data.dosage,
        frequency: data.frequency,
        reminderTimes: data.reminderTimes,
        notes: data.notes ?? undefined,
        active: true,
      };
      lsSet(KEYS.meds, [...meds, newMed]);
      return BigInt(newMed.id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["medications"] });
      qc.invalidateQueries({ queryKey: ["todaysMedications"] });
    },
  });
}

export function useUpdateMedication() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      id: bigint;
      name: string;
      dosage: string;
      frequency: Frequency;
      reminderTimes: string[];
      notes: string | null;
      active: boolean;
    }) => {
      const meds = ls<StoredMed[]>(KEYS.meds, []);
      const updated = meds.map((m) =>
        m.id === data.id.toString()
          ? {
              ...m,
              name: data.name,
              dosage: data.dosage,
              frequency: data.frequency,
              reminderTimes: data.reminderTimes,
              notes: data.notes ?? undefined,
              active: data.active,
            }
          : m,
      );
      lsSet(KEYS.meds, updated);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["medications"] });
      qc.invalidateQueries({ queryKey: ["todaysMedications"] });
    },
  });
}

export function useDeleteMedication() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      const meds = ls<StoredMed[]>(KEYS.meds, []).filter(
        (m) => m.id !== id.toString(),
      );
      lsSet(KEYS.meds, meds);
      const logs = ls<StoredDoseLog[]>(KEYS.doseLogs, []).filter(
        (d) => d.medicationId !== id.toString(),
      );
      lsSet(KEYS.doseLogs, logs);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["medications"] });
      qc.invalidateQueries({ queryKey: ["todaysMedications"] });
      qc.invalidateQueries({ queryKey: ["allDoseLogs"] });
    },
  });
}

// Dose Logs
export function useDoseLogs(
  medicationId: bigint | null,
  fromDate: string,
  toDate: string,
) {
  return useQuery({
    queryKey: ["doseLogs", medicationId?.toString(), fromDate, toDate],
    queryFn: () => {
      if (medicationId === null) return [];
      return ls<StoredDoseLog[]>(KEYS.doseLogs, [])
        .filter(
          (d) =>
            d.medicationId === medicationId.toString() &&
            d.scheduledDate >= fromDate &&
            d.scheduledDate <= toDate,
        )
        .map(toDoseLog);
    },
    enabled: medicationId !== null,
  });
}

export function useAllDoseLogs(fromDate: string, toDate: string) {
  return useQuery({
    queryKey: ["allDoseLogs", fromDate, toDate],
    queryFn: () =>
      ls<StoredDoseLog[]>(KEYS.doseLogs, [])
        .filter((d) => d.scheduledDate >= fromDate && d.scheduledDate <= toDate)
        .map(toDoseLog),
  });
}

export function useAdherenceStats() {
  return useQuery({
    queryKey: ["adherenceStats"],
    queryFn: () => {
      const logs = ls<StoredDoseLog[]>(KEYS.doseLogs, []);
      const taken = BigInt(logs.filter((d) => d.status === "Taken").length);
      const skipped = BigInt(logs.filter((d) => d.status === "Skipped").length);
      const missed = BigInt(logs.filter((d) => d.status === "Missed").length);
      const total = taken + skipped + missed;
      return { taken, skipped, missed, total };
    },
  });
}

export function useLogDose() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      medicationId: bigint;
      scheduledTime: string;
      scheduledDate: string;
      status: DoseStatus;
      notes: string | null;
    }) => {
      const logs = ls<StoredDoseLog[]>(KEYS.doseLogs, []);
      const newLog: StoredDoseLog = {
        id: nextId(logs),
        medicationId: data.medicationId.toString(),
        scheduledTime: data.scheduledTime,
        scheduledDate: data.scheduledDate,
        status: data.status,
        takenAt: Date.now().toString(),
        notes: data.notes ?? undefined,
      };
      lsSet(KEYS.doseLogs, [...logs, newLog]);
      return BigInt(newLog.id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["todaysMedications"] });
      qc.invalidateQueries({ queryKey: ["allDoseLogs"] });
      qc.invalidateQueries({ queryKey: ["adherenceStats"] });
    },
  });
}

// Profile
export function useUserProfile() {
  return useQuery({
    queryKey: ["userProfile"],
    queryFn: (): UserProfile | null =>
      ls<UserProfile | null>(KEYS.profile, null),
  });
}

export function useSaveProfile() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (displayName: string) => {
      lsSet(KEYS.profile, { displayName });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["userProfile"] });
    },
  });
}

// Emergency Contacts
export function useEmergencyContacts() {
  return useQuery({
    queryKey: ["emergencyContacts"],
    queryFn: () => ls<StoredContact[]>(KEYS.contacts, []).map(toContact),
  });
}

export function useAddEmergencyContact() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      phone: string;
      relationship: string;
    }) => {
      const contacts = ls<StoredContact[]>(KEYS.contacts, []);
      const newContact: StoredContact = { id: nextId(contacts), ...data };
      lsSet(KEYS.contacts, [...contacts, newContact]);
      return BigInt(newContact.id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["emergencyContacts"] });
    },
  });
}

export function useDeleteEmergencyContact() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      const contacts = ls<StoredContact[]>(KEYS.contacts, []).filter(
        (c) => c.id !== id.toString(),
      );
      lsSet(KEYS.contacts, contacts);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["emergencyContacts"] });
    },
  });
}

// Health Reports
export function useHealthReports() {
  return useQuery({
    queryKey: ["healthReports"],
    queryFn: () => ls<StoredReport[]>(KEYS.reports, []).map(toReport),
  });
}

export function useSubmitHealthReport() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (report: HealthReport) => {
      const reports = ls<StoredReport[]>(KEYS.reports, []);
      const stored: StoredReport = {
        id: nextId(reports),
        timestamp: Date.now().toString(),
        symptoms: report.symptoms,
        vitals: {
          weight: report.vitals.weight.toString(),
          glucoseLevel: report.vitals.glucoseLevel.toString(),
          heartRate: report.vitals.heartRate.toString(),
          bloodPressureDiastolic:
            report.vitals.bloodPressureDiastolic.toString(),
          bloodPressureSystolic: report.vitals.bloodPressureSystolic.toString(),
        },
        notes: report.notes,
      };
      lsSet(KEYS.reports, [stored, ...reports]);
      return BigInt(stored.id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["healthReports"] });
    },
  });
}
