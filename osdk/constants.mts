export const REPO_FULL_NAME = "cloud-itonami/app-itonami-jp-fiscal" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-jp-fiscal-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.jpfiscal" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiJpFiscal" as const;
export const ONTOLOGY_DISPLAY_NAME = "Japanese Public Fiscal Data Flow" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking the flow of public funds from budget appropriation through contracts and subsidy grants to audit findings, sourced exclusively from Japanese government open-data portals." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/jp-fiscal-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BudgetBook": "entityId",
  "Appropriation": "entityId",
  "Contract": "entityId",
  "SubsidyGrant": "entityId",
  "AuditFinding": "entityId",
  "BeneficialOwner": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "ingest-budget-book": {
    "objectType": "BudgetBook",
    "primaryKey": "entityId"
  },
  "link-appropriation-to-contract": {
    "objectType": "Appropriation",
    "primaryKey": "entityId"
  },
  "flag-audit-finding-severity": {
    "objectType": "AuditFinding",
    "primaryKey": "entityId"
  },
  "verify-beneficial-owner": {
    "objectType": "BeneficialOwner",
    "primaryKey": "entityId"
  },
  "publish-subsidy-grant-disclosure": {
    "objectType": "SubsidyGrant",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
