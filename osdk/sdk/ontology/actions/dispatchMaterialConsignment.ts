import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchMaterialConsignment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consignmentStatus: {
      displayName: 'ConsignmentStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationCode: {
      displayName: 'DestinationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    royaltyAmount: {
      displayName: 'RoyaltyAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    shipmentTimestamp: {
      displayName: 'ShipmentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    shipmentWeightTonnes: {
      displayName: 'ShipmentWeightTonnes';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Create and dispatch a consignment shipment of processed mineral material to a destination.
   */
  export interface Params {
    readonly consignmentStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly royaltyAmount: ActionParam.PrimitiveType<'double'>;

    readonly shipmentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly shipmentWeightTonnes: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create and dispatch a consignment shipment of processed mineral material to a destination.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchMaterialConsignment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchMaterialConsignment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create and dispatch a consignment shipment of processed mineral material to a destination.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [consignmentStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} royaltyAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [shipmentTimestamp]
 * @param {ActionParam.PrimitiveType<"double">} shipmentWeightTonnes
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchMaterialConsignment extends ActionDefinition<dispatchMaterialConsignment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchMaterialConsignment';
    description: 'Create and dispatch a consignment shipment of processed mineral material to a destination.';
    displayName: 'Dispatch Material Consignment';
    modifiedEntities: {
      MaterialConsignment: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchMaterialConsignment.ParamsDefinition;
    rid: 'ri.action.dispatch-material-consignment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-material-consignment';

    signatures: dispatchMaterialConsignment.Signatures;
  };
  apiName: 'dispatchMaterialConsignment';
  type: 'action';
  unsanitizedApiName: 'dispatch-material-consignment';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchMaterialConsignment: dispatchMaterialConsignment = {
  apiName: 'dispatchMaterialConsignment',
  type: 'action',
  unsanitizedApiName: 'dispatch-material-consignment',
  osdkMetadata: $osdkMetadata,
};
