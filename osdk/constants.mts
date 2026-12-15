export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8211" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-821-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mechassemblylinecoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8211" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mechanical Machinery Assembly Line Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 8211 (Mechanical Machinery Assemblers): governs assembly-line scheduling, crew task records, supply coordination, and audit-ledger compliance under a governor-gated actor pattern." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mech-assembly-line-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AssemblyLineSchedule": "scheduleId",
  "CrewTaskRecord": "taskId",
  "SupplyCoordinationOrder": "orderId",
  "AuditLedgerEntry": "ledgerEntryId",
  "MechAssemblyCoordGovernorPolicy": "policyId",
  "PhysaiMeasurementRecord": "measurementId"
} as const;
export const ACTION_BINDINGS = {
  "commit-assembly-line-schedule": {
    "objectType": "AssemblyLineSchedule",
    "primaryKey": "scheduleId"
  },
  "assign-crew-task": {
    "objectType": "CrewTaskRecord",
    "primaryKey": "taskId"
  },
  "escalate-supply-order": {
    "objectType": "SupplyCoordinationOrder",
    "primaryKey": "orderId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "update-governor-policy": {
    "objectType": "MechAssemblyCoordGovernorPolicy",
    "primaryKey": "policyId"
  },
  "record-physai-measurement": {
    "objectType": "PhysaiMeasurementRecord",
    "primaryKey": "measurementId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
