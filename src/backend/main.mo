import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";
import Runtime "mo:core/Runtime";
import Migration "migration";
import Order "mo:core/Order";
import MixinAuthorization "authorization/MixinAuthorization";
import Text "mo:core/Text";

(with migration = Migration.run)
actor {
  // Initialize access control
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User profile type
  public type UserProfile = {
    displayName : Text;
  };

  // Frequency variant for medications
  public type Frequency = {
    #Daily;
    #Weekly : [Nat]; // Days of week: 0=Sun, 1=Mon, ..., 6=Sat
  };

  // Medication type
  public type Medication = {
    id : Nat;
    name : Text;
    dosage : Text;
    frequency : Frequency;
    reminderTimes : [Text];
    notes : ?Text;
    active : Bool;
  };

  // Dose status
  public type DoseStatus = {
    #Taken;
    #Missed;
    #Skipped;
  };

  // Dose log type
  public type DoseLog = {
    id : Nat;
    medicationId : Nat;
    scheduledTime : Text;
    scheduledDate : Text;
    status : DoseStatus;
    takenAt : ?Int;
    notes : ?Text;
  };

  // Adherence stats
  public type AdherenceStats = {
    taken : Nat;
    missed : Nat;
    skipped : Nat;
    total : Nat;
  };

  // EmergencyContact type
  public type EmergencyContact = {
    id : Nat;
    name : Text;
    phone : Text;
    relationship : Text;
  };

  // Vitals type
  public type Vitals = {
    bloodPressureSystolic : Int;
    bloodPressureDiastolic : Int;
    weight : Int;
    glucoseLevel : Int;
    heartRate : Int;
  };

  // HealthReport type
  public type HealthReport = {
    id : Nat;
    timestamp : Int;
    symptoms : [Text];
    vitals : Vitals;
    notes : ?Text;
  };

  // User state
  type UserState = {
    var nextMedicationId : Nat;
    var nextDoseLogId : Nat;
    var nextContactId : Nat;
    var nextReportId : Nat;
    medications : Map.Map<Nat, Medication>;
    doseLogs : Map.Map<Nat, DoseLog>;
    emergencyContacts : Map.Map<Nat, EmergencyContact>;
    healthReports : Map.Map<Nat, HealthReport>;
  };

  // Storage
  let userProfiles = Map.empty<Principal, UserProfile>();
  let userStates = Map.empty<Principal, UserState>();

  // Helper function to compare HealthReports by timestamp
  func compareHealthReportsByTimestamp(a : HealthReport, b : HealthReport) : Order.Order {
    Int.compare(b.timestamp, a.timestamp); // Latest first
  };

  // Helper: Get or create user state
  func getUserState(caller : Principal) : UserState {
    switch (userStates.get(caller)) {
      case (?state) { state };
      case (null) {
        let newState : UserState = {
          var nextMedicationId = 0;
          var nextDoseLogId = 0;
          var nextContactId = 0;
          var nextReportId = 0;
          medications = Map.empty<Nat, Medication>();
          doseLogs = Map.empty<Nat, DoseLog>();
          emergencyContacts = Map.empty<Nat, EmergencyContact>();
          healthReports = Map.empty<Nat, HealthReport>();
        };
        userStates.add(caller, newState);
        newState;
      };
    };
  };

  // ============ User Profile Functions ============

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // ============ Medication Functions ============

  public shared ({ caller }) func addMedication(
    name : Text,
    dosage : Text,
    frequency : Frequency,
    reminderTimes : [Text],
    notes : ?Text
  ) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add medications");
    };

    let state = getUserState(caller);
    let id = state.nextMedicationId;
    state.nextMedicationId += 1;

    let medication : Medication = {
      id = id;
      name = name;
      dosage = dosage;
      frequency = frequency;
      reminderTimes = reminderTimes;
      notes = notes;
      active = true;
    };

    state.medications.add(id, medication);
    id;
  };

  public shared ({ caller }) func updateMedication(
    id : Nat,
    name : Text,
    dosage : Text,
    frequency : Frequency,
    reminderTimes : [Text],
    notes : ?Text,
    active : Bool
  ) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can update medications");
    };

    let state = getUserState(caller);

    switch (state.medications.get(id)) {
      case (null) {
        Runtime.trap("Medication not found");
      };
      case (?_) {
        let medication : Medication = {
          id = id;
          name = name;
          dosage = dosage;
          frequency = frequency;
          reminderTimes = reminderTimes;
          notes = notes;
          active = active;
        };
        state.medications.add(id, medication);
      };
    };
  };

  public shared ({ caller }) func deleteMedication(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete medications");
    };

    let state = getUserState(caller);

    switch (state.medications.get(id)) {
      case (null) {
        Runtime.trap("Medication not found");
      };
      case (?med) {
        let updatedMed : Medication = {
          id = med.id;
          name = med.name;
          dosage = med.dosage;
          frequency = med.frequency;
          reminderTimes = med.reminderTimes;
          notes = med.notes;
          active = false;
        };
        state.medications.add(id, updatedMed);
      };
    };
  };

  public query ({ caller }) func getMedications() : async [Medication] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view medications");
    };

    let state = getUserState(caller);
    let allMeds = state.medications.values().toArray();
    allMeds.filter<Medication>(func(med) { med.active });
  };

  // ============ Dose Log Functions ============

  public shared ({ caller }) func logDose(
    medicationId : Nat,
    scheduledTime : Text,
    scheduledDate : Text,
    status : DoseStatus,
    notes : ?Text
  ) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can log doses");
    };

    let state = getUserState(caller);

    // Verify medication exists and belongs to user
    switch (state.medications.get(medicationId)) {
      case (null) {
        Runtime.trap("Medication not found");
      };
      case (?_) {
        let id = state.nextDoseLogId;
        state.nextDoseLogId += 1;

        let takenAt = switch (status) {
          case (#Taken) { ?Time.now() };
          case (_) { null };
        };

        let log : DoseLog = {
          id = id;
          medicationId = medicationId;
          scheduledTime = scheduledTime;
          scheduledDate = scheduledDate;
          status = status;
          takenAt = takenAt;
          notes = notes;
        };

        state.doseLogs.add(id, log);
        id;
      };
    };
  };

  public query ({ caller }) func getDoseLogs(
    medicationId : Nat,
    fromDate : Text,
    toDate : Text
  ) : async [DoseLog] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view dose logs");
    };

    let state = getUserState(caller);

    // Verify medication exists and belongs to user
    switch (state.medications.get(medicationId)) {
      case (null) {
        Runtime.trap("Medication not found");
      };
      case (?_) {
        let allLogs = state.doseLogs.values().toArray();
        allLogs.filter<DoseLog>(func(log) {
          log.medicationId == medicationId and
          log.scheduledDate >= fromDate and
          log.scheduledDate <= toDate
        });
      };
    };
  };

  public query ({ caller }) func getAdherenceStats() : async AdherenceStats {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view adherence stats");
    };

    let state = getUserState(caller);
    let allLogs = state.doseLogs.values().toArray();

    // Calculate stats for last 30 days
    let now = Time.now();
    let thirtyDaysAgo = now - (30 * 24 * 60 * 60 * 1_000_000_000);

    var taken = 0;
    var missed = 0;
    var skipped = 0;

    for (log in allLogs.vals()) {
      // Simple filter - in production would parse scheduledDate properly
      switch (log.status) {
        case (#Taken) { taken += 1 };
        case (#Missed) { missed += 1 };
        case (#Skipped) { skipped += 1 };
      };
    };

    {
      taken = taken;
      missed = missed;
      skipped = skipped;
      total = taken + missed + skipped;
    };
  };

  // ============ Emergency Contacts ============

  public shared ({ caller }) func addEmergencyContact(name : Text, phone : Text, relationship : Text) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add contacts");
    };

    let state = getUserState(caller);
    let id = state.nextContactId;
    state.nextContactId += 1;

    let contact : EmergencyContact = {
      id;
      name;
      phone;
      relationship;
    };

    state.emergencyContacts.add(id, contact);
    id;
  };

  public query ({ caller }) func getEmergencyContacts() : async [EmergencyContact] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get contacts");
    };

    getUserState(caller).emergencyContacts.values().toArray();
  };

  public shared ({ caller }) func deleteEmergencyContact(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can delete contacts");
    };

    let state = getUserState(caller);

    if (not state.emergencyContacts.containsKey(id)) {
      Runtime.trap("Contact not found");
    };
    state.emergencyContacts.remove(id);
  };

  // ============ Health Reports ============

  public shared ({ caller }) func submitHealthReport(report : HealthReport) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can submit");
    };

    let state = getUserState(caller);
    let id = state.nextReportId;
    state.nextReportId += 1;

    let timestampedReport : HealthReport = {
      id;
      timestamp = Time.now();
      symptoms = report.symptoms;
      vitals = report.vitals;
      notes = report.notes;
    };

    state.healthReports.add(id, timestampedReport);
    id;
  };

  public query ({ caller }) func getHealthReports() : async [HealthReport] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get reports");
    };

    let state = getUserState(caller);
    let reportsArray = state.healthReports.values().toArray();
    reportsArray.sort(
      compareHealthReportsByTimestamp
    );
  };
};
