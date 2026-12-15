import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-dandori under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDandoriIssue = defineObject({
  apiName: "DandoriIssue",
  displayName: "Issue",
  pluralDisplayName: "Issues",
  description: "A single tracked work item compatible with Linear's issue data model, including identifier, title, state, priority, estimate, and cycle assignment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    linearIdentifier: str(),
    title: str(),
    stateName: str(),
    priorityLevel: int(),
    estimatePoints: dbl(),
    isArchived: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDandoriWorkflowState = defineObject({
  apiName: "DandoriWorkflowState",
  displayName: "Workflow State",
  pluralDisplayName: "Workflow States",
  description: "A named state in the dandori workflow type, defining the lifecycle stage an issue can occupy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stateName: str(),
    sortOrder: int(),
    isTerminal: bool(),
    isDefault: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDandoriCycle = defineObject({
  apiName: "DandoriCycle",
  displayName: "Cycle",
  pluralDisplayName: "Cycles",
  description: "A time-bounded work cycle used to group issues and track progress toward completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cycleName: str(),
    startDate: ts(),
    endDate: ts(),
    isActive: bool(),
    progressPercent: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDandoriSlaPolicy = defineObject({
  apiName: "DandoriSlaPolicy",
  displayName: "SLA Policy",
  pluralDisplayName: "SLA Policys",
  description: "A service-level agreement policy defining response or resolution time targets for issues at a given priority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    targetPriority: int(),
    responseHours: int(),
    resolutionHours: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDandoriIngestRecord = defineObject({
  apiName: "DandoriIngestRecord",
  displayName: "Ingest Record",
  pluralDisplayName: "Ingest Records",
  description: "A record of a data ingestion event from Linear CSV or GraphQL JSON export, tracking provenance and validation status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceFormat: str(),
    sourceFilename: str(),
    ingestedAt: ts(),
    recordCount: int(),
    hasErrors: bool(),
    isParityVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDandoriEstimateScale = defineObject({
  apiName: "DandoriEstimateScale",
  displayName: "Estimate Scale",
  pluralDisplayName: "Estimate Scales",
  description: "A defined estimate scale used to interpret story point values on issues.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scaleName: str(),
    scaleValues: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIssueAssignedToCycle = defineLink({
  apiName: "issueAssignedToCycle",
  one: {
    object: objDandoriIssue,
    metadata: {
      apiName: "cycleIssues",
      displayName: "cycleIssues",
      pluralDisplayName: "cycleIssues",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDandoriCycle,
    metadata: {
      apiName: "issueCycles",
      displayName: "issueCycles",
      pluralDisplayName: "issueCycles",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIssueInWorkflowState = defineLink({
  apiName: "issueInWorkflowState",
  one: {
    object: objDandoriIssue,
    metadata: {
      apiName: "stateIssues",
      displayName: "stateIssues",
      pluralDisplayName: "stateIssues",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDandoriWorkflowState,
    metadata: {
      apiName: "issueStates",
      displayName: "issueStates",
      pluralDisplayName: "issueStates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIssueCoveredBySla = defineLink({
  apiName: "issueCoveredBySla",
  one: {
    object: objDandoriIssue,
    metadata: {
      apiName: "policyIssues",
      displayName: "policyIssues",
      pluralDisplayName: "policyIssues",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDandoriSlaPolicy,
    metadata: {
      apiName: "issueSlaPolicies",
      displayName: "issueSlaPolicies",
      pluralDisplayName: "issueSlaPolicies",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIngestRecordProducedIssues = defineLink({
  apiName: "ingestRecordProducedIssues",
  one: {
    object: objDandoriIngestRecord,
    metadata: {
      apiName: "sourceIssues",
      displayName: "sourceIssues",
      pluralDisplayName: "sourceIssues",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDandoriIssue,
    metadata: {
      apiName: "ingestRecords",
      displayName: "ingestRecords",
      pluralDisplayName: "ingestRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIssueUsesEstimateScale = defineLink({
  apiName: "issueUsesEstimateScale",
  one: {
    object: objDandoriIssue,
    metadata: {
      apiName: "scaleIssues",
      displayName: "scaleIssues",
      pluralDisplayName: "scaleIssues",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDandoriEstimateScale,
    metadata: {
      apiName: "issueEstimateScales",
      displayName: "issueEstimateScales",
      pluralDisplayName: "issueEstimateScales",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionImportLinearExport = defineCreateObjectAction({
  objectType: objDandoriIngestRecord,
  apiName: "import-linear-export",
  displayName: "Import Linear Export",
  description: "Ingest a Linear CSV or GraphQL JSON export file, creating an ingest record and populating issues.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceFormat: reqStr(),
    sourceFilename: reqStr(),
    ingestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionIssueState = defineCreateObjectAction({
  objectType: objDandoriIssue,
  apiName: "transition-issue-state",
  displayName: "Transition Issue State",
  description: "Move an issue to a new workflow state, validating the transition against dandori core rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    linearIdentifier: reqStr(),
    title: reqStr(),
    stateName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignIssueToCycle = defineCreateObjectAction({
  objectType: objDandoriIssue,
  apiName: "assign-issue-to-cycle",
  displayName: "Assign Issue to Cycle",
  description: "Assign an issue to a specific cycle for progress tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    linearIdentifier: reqStr(),
    title: reqStr(),
    stateName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExportLinearFormat = defineCreateObjectAction({
  objectType: objDandoriIngestRecord,
  apiName: "export-linear-format",
  displayName: "Export Linear Format",
  description: "Export current issues back to Linear-compatible CSV or GraphQL JSON format.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceFormat: reqStr(),
    sourceFilename: reqStr(),
    ingestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyRoundtripParity = defineCreateObjectAction({
  objectType: objDandoriIngestRecord,
  apiName: "verify-roundtrip-parity",
  displayName: "Verify Round-Trip Parity",
  description: "Run a round-trip test to verify that export matches the original import format.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceFormat: reqStr(),
    sourceFilename: reqStr(),
    ingestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateEstimateScale = defineCreateObjectAction({
  objectType: objDandoriEstimateScale,
  apiName: "activate-estimate-scale",
  displayName: "Activate Estimate Scale",
  description: "Set an estimate scale as the active scale for interpreting issue estimates.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scaleName: reqStr(),
    scaleValues: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
