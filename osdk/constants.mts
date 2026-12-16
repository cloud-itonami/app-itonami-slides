export const REPO_FULL_NAME = "cloud-itonami/app-itonami-slides" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-slides-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.slidesworkspace" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSlides" as const;
export const ONTOLOGY_DISPLAY_NAME = "Slides Workspace Ontology" as const;
export const ONTOLOGY_SUMMARY = "GFTD workspace surface ontology for decks, scenes, documents, sheets, and artifact links managed via the slides CLJC model." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "slidesWorkspaceToRepositoryAnchor",
    "fromObject": "Workspace",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "slidesWorkspaceToCanonicalParent",
    "fromObject": "Workspace",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/slides-workspace-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Workspace": "entityId",
  "Deck": "entityId",
  "Scene": "entityId",
  "Document": "entityId",
  "Sheet": "entityId",
  "ArtifactLink": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "publish-deck": {
    "objectType": "Deck",
    "primaryKey": "entityId"
  },
  "archive-workspace": {
    "objectType": "Workspace",
    "primaryKey": "entityId"
  },
  "promote-document": {
    "objectType": "Document",
    "primaryKey": "entityId"
  },
  "recompute-sheet": {
    "objectType": "Sheet",
    "primaryKey": "entityId"
  },
  "reorder-scene": {
    "objectType": "Scene",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
