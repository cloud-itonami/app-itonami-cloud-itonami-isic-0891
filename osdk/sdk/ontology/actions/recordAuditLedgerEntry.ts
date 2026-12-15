import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordAuditLedgerEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionType: {
      displayName: 'ActionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorIdentity: {
      displayName: 'ActorIdentity';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    entryTimestamp: {
      displayName: 'EntryTimestamp';
      multiplicity: false;
      nullable: false;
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
    payloadHash: {
      displayName: 'PayloadHash';
      multiplicity: false;
      nullable: true;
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
   * Append an immutable audit entry to the operation's ledger for any governed state transition.
   */
  export interface Params {
    readonly actionType: ActionParam.PrimitiveType<'string'>;

    readonly actorIdentity: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly payloadHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Append an immutable audit entry to the operation's ledger for any governed state transition.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordAuditLedgerEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordAuditLedgerEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Append an immutable audit entry to the operation's ledger for any governed state transition.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionType
 * @param {ActionParam.PrimitiveType<"string">} actorIdentity
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} entryTimestamp
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [payloadHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordAuditLedgerEntry extends ActionDefinition<recordAuditLedgerEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordAuditLedgerEntry';
    description: "Append an immutable audit entry to the operation's ledger for any governed state transition.";
    displayName: 'Record Audit Ledger Entry';
    modifiedEntities: {
      AuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: recordAuditLedgerEntry.ParamsDefinition;
    rid: 'ri.action.record-audit-ledger-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-audit-ledger-entry';

    signatures: recordAuditLedgerEntry.Signatures;
  };
  apiName: 'recordAuditLedgerEntry';
  type: 'action';
  unsanitizedApiName: 'record-audit-ledger-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordAuditLedgerEntry: recordAuditLedgerEntry = {
  apiName: 'recordAuditLedgerEntry',
  type: 'action',
  unsanitizedApiName: 'record-audit-ledger-entry',
  osdkMetadata: $osdkMetadata,
};
