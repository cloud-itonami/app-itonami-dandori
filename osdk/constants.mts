export const REPO_FULL_NAME = "cloud-itonami/app-itonami-dandori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-dandori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dandoriissuetracking" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDandori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Dandori Issue Tracking Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for dandori, a browser-local Linear-compatible issue tracker that ingests CSV/GraphQL exports and manages issues, workflows, priorities, estimates, cycles, and SLAs entirely actor-side." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/dandori-issue-tracking-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "DandoriIssue": "entityId",
  "DandoriWorkflowState": "entityId",
  "DandoriCycle": "entityId",
  "DandoriSlaPolicy": "entityId",
  "DandoriIngestRecord": "entityId",
  "DandoriEstimateScale": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "import-linear-export": {
    "objectType": "DandoriIngestRecord",
    "primaryKey": "entityId"
  },
  "transition-issue-state": {
    "objectType": "DandoriIssue",
    "primaryKey": "entityId"
  },
  "assign-issue-to-cycle": {
    "objectType": "DandoriIssue",
    "primaryKey": "entityId"
  },
  "export-linear-format": {
    "objectType": "DandoriIngestRecord",
    "primaryKey": "entityId"
  },
  "verify-roundtrip-parity": {
    "objectType": "DandoriIngestRecord",
    "primaryKey": "entityId"
  },
  "activate-estimate-scale": {
    "objectType": "DandoriEstimateScale",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
