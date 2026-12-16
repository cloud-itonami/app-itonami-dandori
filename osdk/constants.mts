export const REPO_FULL_NAME = "cloud-itonami/app-itonami-dandori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-dandori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dandoriissuetracking" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiDandori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Dandori Issue Tracking Ontology" as const;
export const ONTOLOGY_SUMMARY = "A browser-local, Linear-compatible issue tracking ontology for the itonami dapp, governing issue lifecycle, workflow states, estimation scales, SLA policies, and data ingest/export round-trip integrit" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "dandoriIssueTrackingToRepositoryAnchor",
    "fromObject": "DandoriIssue",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "dandoriIssueTrackingToCanonicalParent",
    "fromObject": "DandoriIssue",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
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
  "DandoriEstimateScale": "entityId",
  "DandoriSlaPolicy": "entityId",
  "DandoriCycle": "entityId",
  "DandoriIngestRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "transition-issue-state": {
    "objectType": "DandoriIssue",
    "primaryKey": "entityId"
  },
  "assign-issue-to-cycle": {
    "objectType": "DandoriIssue",
    "primaryKey": "entityId"
  },
  "activate-estimate-scale": {
    "objectType": "DandoriEstimateScale",
    "primaryKey": "entityId"
  },
  "export-linear-format": {
    "objectType": "DandoriIngestRecord",
    "primaryKey": "entityId"
  },
  "import-linear-export": {
    "objectType": "DandoriIngestRecord",
    "primaryKey": "entityId"
  },
  "verify-roundtrip-parity": {
    "objectType": "DandoriIngestRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
