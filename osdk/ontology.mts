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

export const objExtractionIntake = defineObject({
  apiName: "ExtractionIntake",
  displayName: "Extraction Intake Record",
  pluralDisplayName: "Extraction Intake Records",
  description: "A record of raw mineral extraction intake at a chemical or fertilizer mineral site, tracking volume, grade, and origin.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteCode: str(),
    intakeVolumeTonnes: dbl(),
    mineralGrade: str(),
    intakeTimestamp: ts(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "Per-jurisdiction mine-safety and explosives-blast-safety regulatory assessment for a mining operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    safetyRating: str(),
    blastSafetyScore: int(),
    assessmentDate: ts(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialConsignment = defineObject({
  apiName: "MaterialConsignment",
  displayName: "Material Consignment",
  pluralDisplayName: "Material Consignments",
  description: "A consignment shipment of processed chemical or fertilizer mineral material to a downstream destination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    destinationCode: str(),
    shipmentWeightTonnes: dbl(),
    royaltyAmount: dbl(),
    shipmentTimestamp: ts(),
    consignmentStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessingBatch = defineObject({
  apiName: "ProcessingBatch",
  displayName: "Processing Batch",
  pluralDisplayName: "Processing Batchs",
  description: "A batch of raw mineral material undergoing chemical processing or fertilizer blending.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    inputVolumeTonnes: dbl(),
    outputVolumeTonnes: dbl(),
    processingStart: ts(),
    processingEnd: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMiningOperation = defineObject({
  apiName: "MiningOperation",
  displayName: "Mining Operation",
  pluralDisplayName: "Mining Operations",
  description: "A chemical or fertilizer mineral mining operation entity that encompasses extraction, processing, and regulatory compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationName: str(),
    isicCode: str(),
    activeStatus: bool(),
    establishedDate: ts(),
    governorKeyword: str(),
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
  description: "An immutable audit ledger entry recording a governed action or state transition within the mining operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorIdentity: str(),
    entryTimestamp: ts(),
    payloadHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperationHasIntake = defineLink({
  apiName: "operationHasIntake",
  one: {
    object: objMiningOperation,
    metadata: {
      apiName: "intakeRecords",
      displayName: "intakeRecords",
      pluralDisplayName: "intakeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objExtractionIntake,
    metadata: {
      apiName: "parentOperation",
      displayName: "parentOperation",
      pluralDisplayName: "parentOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperationHasAssessment = defineLink({
  apiName: "operationHasAssessment",
  one: {
    object: objMiningOperation,
    metadata: {
      apiName: "assessmentRecords",
      displayName: "assessmentRecords",
      pluralDisplayName: "assessmentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "parentOperation",
      displayName: "parentOperation",
      pluralDisplayName: "parentOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIntakeFeedsBatch = defineLink({
  apiName: "intakeFeedsBatch",
  one: {
    object: objExtractionIntake,
    metadata: {
      apiName: "downstreamBatches",
      displayName: "downstreamBatches",
      pluralDisplayName: "downstreamBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessingBatch,
    metadata: {
      apiName: "sourceIntake",
      displayName: "sourceIntake",
      pluralDisplayName: "sourceIntake",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchProducesConsignment = defineLink({
  apiName: "batchProducesConsignment",
  one: {
    object: objProcessingBatch,
    metadata: {
      apiName: "outputConsignments",
      displayName: "outputConsignments",
      pluralDisplayName: "outputConsignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialConsignment,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperationHasLedgerEntry = defineLink({
  apiName: "operationHasLedgerEntry",
  one: {
    object: objMiningOperation,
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
      apiName: "parentOperation",
      displayName: "parentOperation",
      pluralDisplayName: "parentOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterExtractionIntake = defineCreateObjectAction({
  objectType: objExtractionIntake,
  apiName: "register-extraction-intake",
  displayName: "Register Extraction Intake",
  description: "Create a new extraction intake record for a mining operation, capturing volume, grade, and operator identity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteCode: reqStr(),
    intakeVolumeTonnes: reqDbl(),
    mineralGrade: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "submit-regulatory-assessment",
  displayName: "Submit Regulatory Assessment",
  description: "File a new mine-safety and explosives-blast-safety regulatory assessment for a jurisdiction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    safetyRating: reqStr(),
    blastSafetyScore: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateProcessingBatch = defineCreateObjectAction({
  objectType: objProcessingBatch,
  apiName: "initiate-processing-batch",
  displayName: "Initiate Processing Batch",
  description: "Start a new processing batch from available extraction intake material.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    inputVolumeTonnes: reqDbl(),
    outputVolumeTonnes: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchMaterialConsignment = defineCreateObjectAction({
  objectType: objMaterialConsignment,
  apiName: "dispatch-material-consignment",
  displayName: "Dispatch Material Consignment",
  description: "Create and dispatch a consignment shipment of processed mineral material to a destination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    destinationCode: reqStr(),
    shipmentWeightTonnes: reqDbl(),
    royaltyAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-ledger-entry",
  displayName: "Record Audit Ledger Entry",
  description: "Append an immutable audit entry to the operation's ledger for any governed state transition.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionType: reqStr(),
    actorIdentity: reqStr(),
    entryTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateMiningOperation = defineCreateObjectAction({
  objectType: objMiningOperation,
  apiName: "activate-mining-operation",
  displayName: "Activate Mining Operation",
  description: "Set a mining operation to active status, enabling extraction, processing, and shipment workflows.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationName: reqStr(),
    isicCode: reqStr(),
    activeStatus: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
