export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0891" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-089-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.chemmineralminingops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0891" as const;
export const ONTOLOGY_DISPLAY_NAME = "Chemical & Fertilizer Mineral Mining Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 0891 chemical and fertilizer mineral mining operations covering extraction intake, regulatory assessment, material processing, and consignment shipment." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/chem-mineral-mining-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ExtractionIntake": "entityId",
  "RegulatoryAssessment": "entityId",
  "MaterialConsignment": "entityId",
  "ProcessingBatch": "entityId",
  "MiningOperation": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-extraction-intake": {
    "objectType": "ExtractionIntake",
    "primaryKey": "entityId"
  },
  "submit-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "initiate-processing-batch": {
    "objectType": "ProcessingBatch",
    "primaryKey": "entityId"
  },
  "dispatch-material-consignment": {
    "objectType": "MaterialConsignment",
    "primaryKey": "entityId"
  },
  "record-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "activate-mining-operation": {
    "objectType": "MiningOperation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
