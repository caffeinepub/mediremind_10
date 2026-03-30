import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface DoseLog {
    id: bigint;
    status: DoseStatus;
    scheduledDate: string;
    scheduledTime: string;
    medicationId: bigint;
    takenAt?: bigint;
    notes?: string;
}
export interface Vitals {
    weight: bigint;
    glucoseLevel: bigint;
    heartRate: bigint;
    bloodPressureDiastolic: bigint;
    bloodPressureSystolic: bigint;
}
export interface EmergencyContact {
    id: bigint;
    relationship: string;
    name: string;
    phone: string;
}
export interface HealthReport {
    id: bigint;
    notes?: string;
    timestamp: bigint;
    symptoms: Array<string>;
    vitals: Vitals;
}
export interface AdherenceStats {
    taken: bigint;
    total: bigint;
    skipped: bigint;
    missed: bigint;
}
export type Frequency = {
    __kind__: "Weekly";
    Weekly: Array<bigint>;
} | {
    __kind__: "Daily";
    Daily: null;
};
export interface UserProfile {
    displayName: string;
}
export interface Medication {
    id: bigint;
    active: boolean;
    dosage: string;
    name: string;
    reminderTimes: Array<string>;
    notes?: string;
    frequency: Frequency;
}
export enum DoseStatus {
    Skipped = "Skipped",
    Missed = "Missed",
    Taken = "Taken"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addEmergencyContact(name: string, phone: string, relationship: string): Promise<bigint>;
    addMedication(name: string, dosage: string, frequency: Frequency, reminderTimes: Array<string>, notes: string | null): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteEmergencyContact(id: bigint): Promise<void>;
    deleteMedication(id: bigint): Promise<void>;
    getAdherenceStats(): Promise<AdherenceStats>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getDoseLogs(medicationId: bigint, fromDate: string, toDate: string): Promise<Array<DoseLog>>;
    getEmergencyContacts(): Promise<Array<EmergencyContact>>;
    getHealthReports(): Promise<Array<HealthReport>>;
    getMedications(): Promise<Array<Medication>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    logDose(medicationId: bigint, scheduledTime: string, scheduledDate: string, status: DoseStatus, notes: string | null): Promise<bigint>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitHealthReport(report: HealthReport): Promise<bigint>;
    updateMedication(id: bigint, name: string, dosage: string, frequency: Frequency, reminderTimes: Array<string>, notes: string | null, active: boolean): Promise<void>;
}
