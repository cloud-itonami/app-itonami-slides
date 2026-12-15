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
  description: "Common governed interface for cloud-itonami/app-itonami-slides under ADR-2608130100 and ADR-0093.",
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

export const objWorkspace = defineObject({
  apiName: "Workspace",
  displayName: "Workspace",
  pluralDisplayName: "Workspaces",
  description: "A top-level EDN-native workspace container that holds items of various kinds (decks, docs, sheets) and their inter-linkages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workspaceSlug: str(),
    displayName: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeck = defineObject({
  apiName: "Deck",
  displayName: "Deck",
  pluralDisplayName: "Decks",
  description: "A presentation deck composed of ordered scenes, speaker notes, and publishing metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    sceneCount: int(),
    publishedAt: ts(),
    isPublished: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objScene = defineObject({
  apiName: "Scene",
  displayName: "Scene",
  pluralDisplayName: "Scenes",
  description: "An individual scene or slide within a deck, containing visual and narrative content.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    orderIndex: int(),
    speakerNotes: str(),
    hasVisuals: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocument = defineObject({
  apiName: "Document",
  displayName: "Document",
  pluralDisplayName: "Documents",
  description: "A narrative document, outline, or decision record within the workspace graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    wordCount: int(),
    lastModifiedAt: ts(),
    isDraft: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSheet = defineObject({
  apiName: "Sheet",
  displayName: "Sheet",
  pluralDisplayName: "Sheets",
  description: "A tabular data artifact containing ranges, formulas, and facts within the workspace.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    rowCount: int(),
    columnCount: int(),
    lastComputedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArtifactLink = defineObject({
  apiName: "ArtifactLink",
  displayName: "Artifact Link",
  pluralDisplayName: "Artifact Links",
  description: "An edge in the workspace graph connecting two artifacts (e.g., a deck uses a document, a deck embeds a sheet).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    linkKind: str(),
    sourceRef: str(),
    targetRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeckContainsScene = defineLink({
  apiName: "deckContainsScene",
  one: {
    object: objDeck,
    metadata: {
      apiName: "scenes",
      displayName: "scenes",
      pluralDisplayName: "scenes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScene,
    metadata: {
      apiName: "parentDeck",
      displayName: "parentDeck",
      pluralDisplayName: "parentDeck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeckUsesDocument = defineLink({
  apiName: "deckUsesDocument",
  one: {
    object: objDeck,
    metadata: {
      apiName: "referencedDocuments",
      displayName: "referencedDocuments",
      pluralDisplayName: "referencedDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocument,
    metadata: {
      apiName: "referencingDecks",
      displayName: "referencingDecks",
      pluralDisplayName: "referencingDecks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeckEmbedsSheet = defineLink({
  apiName: "deckEmbedsSheet",
  one: {
    object: objDeck,
    metadata: {
      apiName: "embeddedSheets",
      displayName: "embeddedSheets",
      pluralDisplayName: "embeddedSheets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSheet,
    metadata: {
      apiName: "embeddingDecks",
      displayName: "embeddingDecks",
      pluralDisplayName: "embeddingDecks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkspaceContainsDeck = defineLink({
  apiName: "workspaceContainsDeck",
  one: {
    object: objWorkspace,
    metadata: {
      apiName: "decks",
      displayName: "decks",
      pluralDisplayName: "decks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeck,
    metadata: {
      apiName: "parentWorkspace",
      displayName: "parentWorkspace",
      pluralDisplayName: "parentWorkspace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkspaceContainsDocument = defineLink({
  apiName: "workspaceContainsDocument",
  one: {
    object: objWorkspace,
    metadata: {
      apiName: "documents",
      displayName: "documents",
      pluralDisplayName: "documents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocument,
    metadata: {
      apiName: "parentWorkspace",
      displayName: "parentWorkspace",
      pluralDisplayName: "parentWorkspace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPublishDeck = defineCreateObjectAction({
  objectType: objDeck,
  apiName: "publish-deck",
  displayName: "Publish Deck",
  description: "Marks a deck as published, stamps the publishedAt timestamp, and triggers rendering to the host surface.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    sceneCount: reqInt(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReorderScene = defineCreateObjectAction({
  objectType: objScene,
  apiName: "reorder-scene",
  displayName: "Reorder Scene",
  description: "Updates the orderIndex of a scene within its parent deck to reflect a new presentation sequence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    orderIndex: reqInt(),
    speakerNotes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteDocument = defineCreateObjectAction({
  objectType: objDocument,
  apiName: "promote-document",
  displayName: "Promote Document",
  description: "Transitions a draft document out of draft state, making it available for linking from decks and sheets.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    wordCount: reqInt(),
    lastModifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecomputeSheet = defineCreateObjectAction({
  objectType: objSheet,
  apiName: "recompute-sheet",
  displayName: "Recompute Sheet",
  description: "Triggers recalculation of all formulas in the sheet and stamps the lastComputedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    rowCount: reqInt(),
    columnCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveWorkspace = defineCreateObjectAction({
  objectType: objWorkspace,
  apiName: "archive-workspace",
  displayName: "Archive Workspace",
  description: "Sets isActive to false on a workspace, preventing further item additions while preserving the graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workspaceSlug: reqStr(),
    displayName: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
