import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recomputeSheet {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    columnCount: {
      displayName: 'ColumnCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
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
    lastComputedAt: {
      displayName: 'LastComputedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    rowCount: {
      displayName: 'RowCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Triggers recalculation of all formulas in the sheet and stamps the lastComputedAt timestamp.
   */
  export interface Params {
    readonly columnCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastComputedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly rowCount: ActionParam.PrimitiveType<'integer'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers recalculation of all formulas in the sheet and stamps the lastComputedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recomputeSheet.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recomputeSheet.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers recalculation of all formulas in the sheet and stamps the lastComputedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} columnCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastComputedAt]
 * @param {ActionParam.PrimitiveType<"integer">} rowCount
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recomputeSheet extends ActionDefinition<recomputeSheet.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recomputeSheet';
    description: 'Triggers recalculation of all formulas in the sheet and stamps the lastComputedAt timestamp.';
    displayName: 'Recompute Sheet';
    modifiedEntities: {
      Sheet: {
        created: true;
        modified: false;
      };
    };
    parameters: recomputeSheet.ParamsDefinition;
    rid: 'ri.action.recompute-sheet';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'recompute-sheet';

    signatures: recomputeSheet.Signatures;
  };
  apiName: 'recomputeSheet';
  type: 'action';
  unsanitizedApiName: 'recompute-sheet';
  osdkMetadata: typeof $osdkMetadata;
}

export const recomputeSheet: recomputeSheet = {
  apiName: 'recomputeSheet',
  type: 'action',
  unsanitizedApiName: 'recompute-sheet',
  osdkMetadata: $osdkMetadata,
};
