import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { DoseStatus, Frequency, HealthReport } from "../backend.d";
import { useActor } from "./useActor";

export function useMedications() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["medications"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMedications();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTodaysMedications() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["todaysMedications"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMedications();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 60_000,
  });
}

export function useAdherenceStats() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["adherenceStats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getAdherenceStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useDoseLogs(
  medicationId: bigint | null,
  fromDate: string,
  toDate: string,
) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["doseLogs", medicationId?.toString(), fromDate, toDate],
    queryFn: async () => {
      if (!actor || medicationId === null) return [];
      return actor.getDoseLogs(medicationId, fromDate, toDate);
    },
    enabled: !!actor && !isFetching && medicationId !== null,
  });
}

export function useAllDoseLogs(fromDate: string, toDate: string) {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["allDoseLogs", fromDate, toDate],
    queryFn: async () => {
      if (!actor) return [];
      const meds = await actor.getMedications();
      const logs = await Promise.all(
        meds.map((m) => actor.getDoseLogs(m.id, fromDate, toDate)),
      );
      return logs.flat();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUserProfile() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["userProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddMedication() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      dosage: string;
      frequency: Frequency;
      reminderTimes: string[];
      notes: string | null;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addMedication(
        data.name,
        data.dosage,
        data.frequency,
        data.reminderTimes,
        data.notes,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["medications"] });
      qc.invalidateQueries({ queryKey: ["todaysMedications"] });
    },
  });
}

export function useUpdateMedication() {
  const { actor } = useActor();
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
      if (!actor) throw new Error("Not connected");
      return actor.updateMedication(
        data.id,
        data.name,
        data.dosage,
        data.frequency,
        data.reminderTimes,
        data.notes,
        data.active,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["medications"] });
      qc.invalidateQueries({ queryKey: ["todaysMedications"] });
    },
  });
}

export function useDeleteMedication() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteMedication(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["medications"] });
      qc.invalidateQueries({ queryKey: ["todaysMedications"] });
    },
  });
}

export function useLogDose() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      medicationId: bigint;
      scheduledTime: string;
      scheduledDate: string;
      status: DoseStatus;
      notes: string | null;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.logDose(
        data.medicationId,
        data.scheduledTime,
        data.scheduledDate,
        data.status,
        data.notes,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["todaysMedications"] });
      qc.invalidateQueries({ queryKey: ["allDoseLogs"] });
      qc.invalidateQueries({ queryKey: ["adherenceStats"] });
    },
  });
}

export function useSaveProfile() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (displayName: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.saveCallerUserProfile({ displayName });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["userProfile"] });
    },
  });
}

// Emergency Contacts
export function useEmergencyContacts() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["emergencyContacts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getEmergencyContacts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddEmergencyContact() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      phone: string;
      relationship: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addEmergencyContact(
        data.name,
        data.phone,
        data.relationship,
      );
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["emergencyContacts"] });
    },
  });
}

export function useDeleteEmergencyContact() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteEmergencyContact(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["emergencyContacts"] });
    },
  });
}

// Health Reports
export function useHealthReports() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["healthReports"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getHealthReports();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitHealthReport() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (report: HealthReport) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitHealthReport(report);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["healthReports"] });
    },
  });
}
