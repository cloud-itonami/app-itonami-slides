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

export const objWorkspace = defineObject({
  apiName: "Workspace",
  displayName: "Workspace",
  pluralDisplayName: "Workspaces",
  description: "Top-level GFTD workspace container that aggregates decks, documents, and sheets into a single EDN-native graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workspaceName: str(),
    workspaceSlug: str(),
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

export const objDeck = defineObject({
  apiName: "Deck",
  displayName: "Deck",
  pluralDisplayName: "Decks",
  description: "A presentation deck composed of ordered scenes, speaker notes, and embedded artifacts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deckTitle: str(),
    deckVersion: int(),
    sceneCount: int(),
    lastModifiedAt: ts(),
    isPublished: bool(),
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

export const objScene = defineObject({
  apiName: "Scene",
  displayName: "Scene",
  pluralDisplayName: "Scenes",
  description: "An individual slide or scene within a deck, containing visual and narrative content.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sceneTitle: str(),
    sceneOrder: int(),
    speakerNotes: str(),
    renderedAt: ts(),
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

export const objDocument = defineObject({
  apiName: "Document",
  displayName: "Document",
  pluralDisplayName: "Documents",
  description: "A standalone document or memo within the workspace, supporting outlines and decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentTitle: str(),
    documentFormat: str(),
    wordCount: int(),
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

export const objSheet = defineObject({
  apiName: "Sheet",
  displayName: "Sheet",
  pluralDisplayName: "Sheets",
  description: "A tabular data surface within the workspace supporting ranges, formulas, and facts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sheetTitle: str(),
    rowCount: int(),
    columnCount: int(),
    lastComputedAt: ts(),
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

export const objArtifactLink = defineObject({
  apiName: "ArtifactLink",
  displayName: "Artifact Link",
  pluralDisplayName: "Artifact Links",
  description: "A typed relationship between two workspace artifacts (e.g., deck uses document, deck embeds sheet).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    linkType: str(),
    linkWeight: dbl(),
    linkedAt: ts(),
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
      apiName: "workspace",
      displayName: "workspace",
      pluralDisplayName: "workspace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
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
      apiName: "deck",
      displayName: "deck",
      pluralDisplayName: "deck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeckReferencesDocument = defineLink({
  apiName: "deckReferencesDocument",
  one: {
    object: objDeck,
    metadata: {
      apiName: "referencingDecks",
      displayName: "referencingDecks",
      pluralDisplayName: "referencingDecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDocument,
    metadata: {
      apiName: "document",
      displayName: "document",
      pluralDisplayName: "document",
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
      apiName: "embeddingDecks",
      displayName: "embeddingDecks",
      pluralDisplayName: "embeddingDecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSheet,
    metadata: {
      apiName: "sheet",
      displayName: "sheet",
      pluralDisplayName: "sheet",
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
      apiName: "workspace",
      displayName: "workspace",
      pluralDisplayName: "workspace",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "slidesWorkspaceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "slidesWorkspaceGovernedRecords",
      displayName: "slidesWorkspaceGovernedRecords",
      pluralDisplayName: "slidesWorkspaceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkspace,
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
  apiName: "slidesWorkspaceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "slidesWorkspaceDomainItems",
      displayName: "slidesWorkspaceDomainItems",
      pluralDisplayName: "slidesWorkspaceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkspace,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishDeck = defineCreateObjectAction({
  objectType: objDeck,
  apiName: "publish-deck",
  displayName: "Publish Deck",
  description: "Marks a deck as published, making it available for rendering and distribution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deckTitle: reqStr(),
    deckVersion: reqInt(),
    sceneCount: reqInt(),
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
  description: "Deactivates a workspace and archives all contained artifacts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workspaceName: reqStr(),
    workspaceSlug: reqStr(),
    isActive: reqBool(),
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
  description: "Promotes a document from draft status to active within the workspace.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentTitle: reqStr(),
    documentFormat: reqStr(),
    wordCount: reqInt(),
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
  description: "Triggers formula recomputation across all ranges in the sheet.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sheetTitle: reqStr(),
    rowCount: reqInt(),
    columnCount: reqInt(),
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
  description: "Changes the positional order of a scene within its parent deck.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sceneTitle: reqStr(),
    sceneOrder: reqInt(),
    speakerNotes: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
