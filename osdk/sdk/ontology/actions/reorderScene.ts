import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reorderScene {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hasVisuals: {
      displayName: 'HasVisuals';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    orderIndex: {
      displayName: 'OrderIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    speakerNotes: {
      displayName: 'SpeakerNotes';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Updates the orderIndex of a scene within its parent deck to reflect a new presentation sequence.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasVisuals?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly orderIndex: ActionParam.PrimitiveType<'integer'>;

    readonly speakerNotes: ActionParam.PrimitiveType<'string'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the orderIndex of a scene within its parent deck to reflect a new presentation sequence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reorderScene.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reorderScene.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the orderIndex of a scene within its parent deck to reflect a new presentation sequence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasVisuals]
 * @param {ActionParam.PrimitiveType<"integer">} orderIndex
 * @param {ActionParam.PrimitiveType<"string">} speakerNotes
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reorderScene extends ActionDefinition<reorderScene.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reorderScene';
    description: 'Updates the orderIndex of a scene within its parent deck to reflect a new presentation sequence.';
    displayName: 'Reorder Scene';
    modifiedEntities: {
      Scene: {
        created: true;
        modified: false;
      };
    };
    parameters: reorderScene.ParamsDefinition;
    rid: 'ri.action.reorder-scene';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'reorder-scene';

    signatures: reorderScene.Signatures;
  };
  apiName: 'reorderScene';
  type: 'action';
  unsanitizedApiName: 'reorder-scene';
  osdkMetadata: typeof $osdkMetadata;
}

export const reorderScene: reorderScene = {
  apiName: 'reorderScene',
  type: 'action',
  unsanitizedApiName: 'reorder-scene',
  osdkMetadata: $osdkMetadata,
};
