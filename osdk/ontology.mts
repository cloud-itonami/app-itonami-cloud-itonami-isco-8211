import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objAssemblyLineSchedule = defineObject({
  apiName: "AssemblyLineSchedule",
  displayName: "Assembly Line Schedule",
  pluralDisplayName: "Assembly Line Schedules",
  description: "A time-bounded schedule for a mechanical machinery assembly line, produced by the scheduling advisor and committed by the governor.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    lineDesignation: str(),
    startTimestamp: ts(),
    endTimestamp: ts(),
    totalWorkstations: int(),
    governorApprovalRequired: bool(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewTaskRecord = defineObject({
  apiName: "CrewTaskRecord",
  displayName: "Crew Task Record",
  pluralDisplayName: "Crew Task Records",
  description: "An individual task assigned to a mechanical machinery assembler crew member, tracked through the actor state graph.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    assignedAssemblerId: str(),
    taskDescription: str(),
    estimatedDurationMinutes: int(),
    completionStatus: str(),
    lastUpdated: ts(),
    scheduleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyCoordinationOrder = defineObject({
  apiName: "SupplyCoordinationOrder",
  displayName: "Supply Coordination Order",
  pluralDisplayName: "Supply Coordination Orders",
  description: "A logistics order coordinating parts and materials delivery to the assembly line, managed by the supply-coordination robot.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    partNumber: str(),
    quantityRequired: int(),
    deliveryWindowStart: ts(),
    deliveryWindowEnd: ts(),
    logisticsPriority: dbl(),
    taskId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record in the audit ledger capturing a state transition or decision made by the governor-gated actor.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    actorNodeId: str(),
    decisionOutcome: str(),
    governorSignature: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    scheduleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMechAssemblyCoordGovernorPolicy = defineObject({
  apiName: "MechAssemblyCoordGovernorPolicy",
  displayName: "Governor Policy",
  pluralDisplayName: "Governor Policys",
  description: "A policy document enforced by the MechAssemblyCoordGovernor to gate actor decisions and ensure compliance with worker-safety and industrial-continuity requirements.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    policyName: str(),
    workerSafetyThreshold: dbl(),
    industrialContinuityFloor: int(),
    enforcementLevel: str(),
    lastModified: ts(),
    measurementId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysaiMeasurementRecord = defineObject({
  apiName: "PhysaiMeasurementRecord",
  displayName: "Physai Measurement Record",
  pluralDisplayName: "Physai Measurement Records",
  description: "A physical-AI measurement captured by the physai_measure.py script, providing empirical data for governor evaluation.",
  primaryKeyPropertyApiName: "measurementId",
  titlePropertyApiName: "measurementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    measurementId: str(),
    sensorNodeId: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    capturedAt: ts(),
    isCalibrated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkScheduleContainsTask = defineLink({
  apiName: "scheduleContainsTask",
  one: {
    object: objAssemblyLineSchedule,
    metadata: {
      apiName: "tasks",
      displayName: "tasks",
      pluralDisplayName: "tasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewTaskRecord,
    metadata: {
      apiName: "schedule",
      displayName: "schedule",
      pluralDisplayName: "schedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scheduleId",
});

export const linkTaskRequiresSupply = defineLink({
  apiName: "taskRequiresSupply",
  one: {
    object: objCrewTaskRecord,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyCoordinationOrder,
    metadata: {
      apiName: "task",
      displayName: "task",
      pluralDisplayName: "task",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "taskId",
});

export const linkGovernorPolicyGatesSchedule = defineLink({
  apiName: "governorPolicyGatesSchedule",
  one: {
    object: objMechAssemblyCoordGovernorPolicy,
    metadata: {
      apiName: "gatedSchedules",
      displayName: "gatedSchedules",
      pluralDisplayName: "gatedSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssemblyLineSchedule,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkActorNodeProducesLedgerEntry = defineLink({
  apiName: "actorNodeProducesLedgerEntry",
  one: {
    object: objAssemblyLineSchedule,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceSchedule",
      displayName: "sourceSchedule",
      pluralDisplayName: "sourceSchedule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scheduleId",
});

export const linkPhysaiMeasurementInformsGovernor = defineLink({
  apiName: "physaiMeasurementInformsGovernor",
  one: {
    object: objPhysaiMeasurementRecord,
    metadata: {
      apiName: "informingMeasurements",
      displayName: "informingMeasurements",
      pluralDisplayName: "informingMeasurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMechAssemblyCoordGovernorPolicy,
    metadata: {
      apiName: "governedPolicy",
      displayName: "governedPolicy",
      pluralDisplayName: "governedPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "measurementId",
});

export const actionCommitAssemblyLineSchedule = defineCreateObjectAction({
  objectType: objAssemblyLineSchedule,
  apiName: "commit-assembly-line-schedule",
  displayName: "Commit Assembly Line Schedule",
  description: "Commits a proposed assembly line schedule after governor approval, transitioning the schedule state to :committed in the actor graph.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    lineDesignation: reqStr(),
    startTimestamp: reqTs(),
    endTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewTask = defineCreateObjectAction({
  objectType: objCrewTaskRecord,
  apiName: "assign-crew-task",
  displayName: "Assign Crew Task",
  description: "Assigns a specific assembler to a crew task record and sets the completion status to in-progress.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    assignedAssemblerId: reqStr(),
    taskDescription: reqStr(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEscalateSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyCoordinationOrder,
  apiName: "escalate-supply-order",
  displayName: "Escalate Supply Order",
  description: "Flags a supply coordination order for governor review when delivery windows are at risk of violation.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    partNumber: reqStr(),
    quantityRequired: reqInt(),
    deliveryWindowStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Applies an immutable seal to an audit ledger entry, preventing further modification and recording the governor signature.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    actorNodeId: reqStr(),
    decisionOutcome: reqStr(),
    governorSignature: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGovernorPolicy = defineCreateObjectAction({
  objectType: objMechAssemblyCoordGovernorPolicy,
  apiName: "update-governor-policy",
  displayName: "Update Governor Policy",
  description: "Updates worker-safety thresholds or industrial-continuity floors in a governor policy, triggering re-evaluation of active schedules.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    policyName: reqStr(),
    workerSafetyThreshold: reqDbl(),
    industrialContinuityFloor: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordPhysaiMeasurement = defineCreateObjectAction({
  objectType: objPhysaiMeasurementRecord,
  apiName: "record-physai-measurement",
  displayName: "Record Physai Measurement",
  description: "Ingests a new physical-AI measurement from the physai_measure.py script into the ontology for governor evaluation.",
  status: "active",
  parameterConfiguration: {
    measurementId: reqStr(),
    sensorNodeId: reqStr(),
    measuredValue: reqDbl(),
    unitOfMeasure: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
