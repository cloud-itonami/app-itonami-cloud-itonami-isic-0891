import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateMiningOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeStatus: {
      displayName: 'ActiveStatus';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    establishedDate: {
      displayName: 'EstablishedDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    governorKeyword: {
      displayName: 'GovernorKeyword';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isicCode: {
      displayName: 'IsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationName: {
      displayName: 'OperationName';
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
   * Set a mining operation to active status, enabling extraction, processing, and shipment workflows.
   */
  export interface Params {
    readonly activeStatus: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly establishedDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorKeyword?: ActionParam.PrimitiveType<'string'> | null;

    readonly isicCode: ActionParam.PrimitiveType<'string'>;

    readonly operationName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Set a mining operation to active status, enabling extraction, processing, and shipment workflows.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateMiningOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateMiningOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Set a mining operation to active status, enabling extraction, processing, and shipment workflows.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} activeStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [establishedDate]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorKeyword]
 * @param {ActionParam.PrimitiveType<"string">} isicCode
 * @param {ActionParam.PrimitiveType<"string">} operationName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateMiningOperation extends ActionDefinition<activateMiningOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateMiningOperation';
    description: 'Set a mining operation to active status, enabling extraction, processing, and shipment workflows.';
    displayName: 'Activate Mining Operation';
    modifiedEntities: {
      MiningOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: activateMiningOperation.ParamsDefinition;
    rid: 'ri.action.activate-mining-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-mining-operation';

    signatures: activateMiningOperation.Signatures;
  };
  apiName: 'activateMiningOperation';
  type: 'action';
  unsanitizedApiName: 'activate-mining-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateMiningOperation: activateMiningOperation = {
  apiName: 'activateMiningOperation',
  type: 'action',
  unsanitizedApiName: 'activate-mining-operation',
  osdkMetadata: $osdkMetadata,
};
