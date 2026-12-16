<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-dandori — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-dandori-v1`
- **Display Name**: Dandori Issue Tracking Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `dandoriIssueTrackingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `dandoriIssueTrackingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `DandoriIssue` (PK: `entityId`) — A single tracked issue compatible with Linear's data model, including identifier, title, priority, state, and estimation.
- `DandoriWorkflowState` (PK: `entityId`) — A named state in the dandori workflow, defining the lifecycle stage an issue can occupy.
- `DandoriEstimateScale` (PK: `entityId`) — A named estimation scale used to assign story-point estimates to issues.
- `DandoriSlaPolicy` (PK: `entityId`) — A service-level agreement policy governing response and resolution timeframes for issues.
- `DandoriCycle` (PK: `entityId`) — A time-bounded work cycle (sprint) that groups issues for focused delivery.
- `DandoriIngestRecord` (PK: `entityId`) — A record of a data import operation, tracking source format, row count, and validation outcome.
