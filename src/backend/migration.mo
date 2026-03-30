import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";

module {
  // Original types

  type OldMedication = {
    id : Nat;
    name : Text;
    dosage : Text;
    frequency : {
      #Daily;
      #Weekly : [Nat];
    };
    reminderTimes : [Text];
    notes : ?Text;
    active : Bool;
  };

  type OldDoseLog = {
    id : Nat;
    medicationId : Nat;
    scheduledTime : Text;
    scheduledDate : Text;
    status : {
      #Taken;
      #Missed;
      #Skipped;
    };
    takenAt : ?Int;
    notes : ?Text;
  };

  type OldUserState = {
    var nextMedicationId : Nat;
    var nextDoseLogId : Nat;
    medications : Map.Map<Nat, OldMedication>;
    doseLogs : Map.Map<Nat, OldDoseLog>;
  };

  // Original actor type
  type OldActor = {
    userStates : Map.Map<Principal, OldUserState>;
    userProfiles : Map.Map<Principal, { displayName : Text }>;
  };

  // New types

  type NewMedication = {
    id : Nat;
    name : Text;
    dosage : Text;
    frequency : {
      #Daily;
      #Weekly : [Nat];
    };
    reminderTimes : [Text];
    notes : ?Text;
    active : Bool;
  };

  type NewDoseLog = {
    id : Nat;
    medicationId : Nat;
    scheduledTime : Text;
    scheduledDate : Text;
    status : {
      #Taken;
      #Missed;
      #Skipped;
    };
    takenAt : ?Int;
    notes : ?Text;
  };

  type NewEmergencyContact = {
    id : Nat;
    name : Text;
    phone : Text;
    relationship : Text;
  };

  type NewVitals = {
    bloodPressureSystolic : Int;
    bloodPressureDiastolic : Int;
    weight : Int;
    glucoseLevel : Int;
    heartRate : Int;
  };

  type NewHealthReport = {
    id : Nat;
    timestamp : Int;
    symptoms : [Text];
    vitals : NewVitals;
    notes : ?Text;
  };

  type NewUserState = {
    var nextMedicationId : Nat;
    var nextDoseLogId : Nat;
    var nextContactId : Nat;
    var nextReportId : Nat;
    medications : Map.Map<Nat, NewMedication>;
    doseLogs : Map.Map<Nat, NewDoseLog>;
    emergencyContacts : Map.Map<Nat, NewEmergencyContact>;
    healthReports : Map.Map<Nat, NewHealthReport>;
  };

  // New actor type
  type NewActor = {
    userStates : Map.Map<Principal, NewUserState>;
    userProfiles : Map.Map<Principal, { displayName : Text }>;
  };

  public func run(old : OldActor) : NewActor {
    let newUserStates = old.userStates.map<Principal, OldUserState, NewUserState>(
      func(_principal, oldUserState) {
        {
          var nextMedicationId = oldUserState.nextMedicationId;
          var nextDoseLogId = oldUserState.nextDoseLogId;
          var nextContactId = 0;
          var nextReportId = 0;
          medications = oldUserState.medications;
          doseLogs = oldUserState.doseLogs;
          emergencyContacts = Map.empty<Nat, NewEmergencyContact>();
          healthReports = Map.empty<Nat, NewHealthReport>();
        };
      }
    );
    {
      old with userStates = newUserStates;
    };
  };
};
