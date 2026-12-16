<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-slides — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-slides-v1`
- **Display Name**: Slides Workspace Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `slidesWorkspaceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `slidesWorkspaceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Workspace` (PK: `entityId`) — Top-level GFTD workspace container that aggregates decks, documents, and sheets into a single EDN-native graph.
- `Deck` (PK: `entityId`) — A presentation deck composed of ordered scenes, speaker notes, and embedded artifacts.
- `Scene` (PK: `entityId`) — An individual slide or scene within a deck, containing visual and narrative content.
- `Document` (PK: `entityId`) — A standalone document or memo within the workspace, supporting outlines and decisions.
- `Sheet` (PK: `entityId`) — A tabular data surface within the workspace supporting ranges, formulas, and facts.
- `ArtifactLink` (PK: `entityId`) — A typed relationship between two workspace artifacts (e.g., deck uses document, deck embeds sheet).
