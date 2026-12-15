export const REPO_FULL_NAME = "cloud-itonami/app-itonami-slides" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-slides-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamislidesworkspace" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSlides" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Slides Workspace Ontology" as const;
export const ONTOLOGY_SUMMARY = "A Palantir Foundry ontology for the Itonami slides workspace graph, modeling decks, scenes, documents, sheets, and their inter-linkages as EDN-native artifacts." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-slides-workspace-osdk/1" as const;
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
  "reorder-scene": {
    "objectType": "Scene",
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
  "archive-workspace": {
    "objectType": "Workspace",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
