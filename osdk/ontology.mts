import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objDandoriIssue = defineObject({
  apiName: "DandoriIssue",
  displayName: "Issue",
  pluralDisplayName: "Issues",
  description: "A single tracked issue compatible with Linear's data model, including identifier, title, priority, state, and estimation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    linearIdentifier: str(),
    title: str(),
    priority: int(),
    stateName: str(),
    estimatePoints: dbl(),
    isArchived: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDandoriWorkflowState = defineObject({
  apiName: "DandoriWorkflowState",
  displayName: "Workflow State",
  pluralDisplayName: "Workflow States",
  description: "A named state in the dandori workflow, defining the lifecycle stage an issue can occupy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stateName: str(),
    sortOrder: int(),
    isTerminal: bool(),
    isDefault: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDandoriEstimateScale = defineObject({
  apiName: "DandoriEstimateScale",
  displayName: "Estimate Scale",
  pluralDisplayName: "Estimate Scales",
  description: "A named estimation scale used to assign story-point estimates to issues.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scaleName: str(),
    scaleValues: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDandoriSlaPolicy = defineObject({
  apiName: "DandoriSlaPolicy",
  displayName: "SLA Policy",
  pluralDisplayName: "SLA Policys",
  description: "A service-level agreement policy governing response and resolution timeframes for issues.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    responseHours: int(),
    resolutionHours: int(),
    appliesToPriority: int(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDandoriCycle = defineObject({
  apiName: "DandoriCycle",
  displayName: "Cycle",
  pluralDisplayName: "Cycles",
  description: "A time-bounded work cycle (sprint) that groups issues for focused delivery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cycleName: str(),
    startDate: ts(),
    endDate: ts(),
    completedCount: int(),
    totalPoints: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDandoriIngestRecord = defineObject({
  apiName: "DandoriIngestRecord",
  displayName: "Ingest Record",
  pluralDisplayName: "Ingest Records",
  description: "A record of a data import operation, tracking source format, row count, and validation outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceFormat: str(),
    rowCount: int(),
    ingestedAt: ts(),
    hasErrors: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIssueAssignedToCycle = defineLink({
  apiName: "issueAssignedToCycle",
  one: {
    object: objDandoriIssue,
    metadata: {
      apiName: "cycle",
      displayName: "cycle",
      pluralDisplayName: "cycle",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDandoriCycle,
    metadata: {
      apiName: "issues",
      displayName: "issues",
      pluralDisplayName: "issues",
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
      apiName: "workflowState",
      displayName: "workflowState",
      pluralDisplayName: "workflowState",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDandoriWorkflowState,
    metadata: {
      apiName: "issues",
      displayName: "issues",
      pluralDisplayName: "issues",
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
      apiName: "estimateScale",
      displayName: "estimateScale",
      pluralDisplayName: "estimateScale",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDandoriEstimateScale,
    metadata: {
      apiName: "issues",
      displayName: "issues",
      pluralDisplayName: "issues",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSlaPolicyAppliesToIssue = defineLink({
  apiName: "slaPolicyAppliesToIssue",
  one: {
    object: objDandoriSlaPolicy,
    metadata: {
      apiName: "policy",
      displayName: "policy",
      pluralDisplayName: "policy",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDandoriIssue,
    metadata: {
      apiName: "coveredIssues",
      displayName: "coveredIssues",
      pluralDisplayName: "coveredIssues",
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
      apiName: "ingestRecord",
      displayName: "ingestRecord",
      pluralDisplayName: "ingestRecord",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDandoriIssue,
    metadata: {
      apiName: "producedIssues",
      displayName: "producedIssues",
      pluralDisplayName: "producedIssues",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "dandoriIssueTrackingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "dandoriIssueTrackingGovernedRecords",
      displayName: "dandoriIssueTrackingGovernedRecords",
      pluralDisplayName: "dandoriIssueTrackingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDandoriIssue,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "dandoriIssueTrackingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "dandoriIssueTrackingDomainItems",
      displayName: "dandoriIssueTrackingDomainItems",
      pluralDisplayName: "dandoriIssueTrackingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDandoriIssue,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionTransitionIssueState = defineCreateObjectAction({
  objectType: objDandoriIssue,
  apiName: "transition-issue-state",
  displayName: "Transition Issue State",
  description: "Move an issue to a new workflow state, enforcing valid state transitions and updating the updatedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    linearIdentifier: reqStr(),
    title: reqStr(),
    priority: reqInt(),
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
  description: "Link an issue to a specific cycle, updating cycle progress counters accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    linearIdentifier: reqStr(),
    title: reqStr(),
    priority: reqInt(),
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
  description: "Set an estimate scale as the active scale, deactivating any previously active scale.",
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

export const actionExportLinearFormat = defineCreateObjectAction({
  objectType: objDandoriIngestRecord,
  apiName: "export-linear-format",
  displayName: "Export Linear Format",
  description: "Generate a Linear-compatible CSV or GraphQL JSON export from current issue data, recording the export digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceFormat: reqStr(),
    rowCount: reqInt(),
    ingestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionImportLinearExport = defineCreateObjectAction({
  objectType: objDandoriIngestRecord,
  apiName: "import-linear-export",
  displayName: "Import Linear Export",
  description: "Ingest a Linear CSV or GraphQL JSON payload, validating rows and creating or updating issues accordingly.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceFormat: reqStr(),
    rowCount: reqInt(),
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
  displayName: "Verify Roundtrip Parity",
  description: "Compare a previously ingested payload against a re-exported version to confirm data fidelity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceFormat: reqStr(),
    rowCount: reqInt(),
    ingestedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
