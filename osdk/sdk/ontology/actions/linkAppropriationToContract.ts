import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace linkAppropriationToContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allocatedAmountYen: {
      displayName: 'AllocatedAmountYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isCarriedForward: {
      displayName: 'IsCarriedForward';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lineItemCode: {
      displayName: 'LineItemCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    purposeDescription: {
      displayName: 'PurposeDescription';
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
   * Establish a funding link between an appropriation line-item and a contract awarded under that appropriation.
   */
  export interface Params {
    readonly allocatedAmountYen: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCarriedForward?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lineItemCode: ActionParam.PrimitiveType<'string'>;

    readonly purposeDescription: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Establish a funding link between an appropriation line-item and a contract awarded under that appropriation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: linkAppropriationToContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<linkAppropriationToContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Establish a funding link between an appropriation line-item and a contract awarded under that appropriation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} allocatedAmountYen
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCarriedForward]
 * @param {ActionParam.PrimitiveType<"string">} lineItemCode
 * @param {ActionParam.PrimitiveType<"string">} purposeDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface linkAppropriationToContract extends ActionDefinition<linkAppropriationToContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'linkAppropriationToContract';
    description: 'Establish a funding link between an appropriation line-item and a contract awarded under that appropriation.';
    displayName: '配分と契約の紐付け';
    modifiedEntities: {
      Appropriation: {
        created: true;
        modified: false;
      };
    };
    parameters: linkAppropriationToContract.ParamsDefinition;
    rid: 'ri.action.link-appropriation-to-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'link-appropriation-to-contract';

    signatures: linkAppropriationToContract.Signatures;
  };
  apiName: 'linkAppropriationToContract';
  type: 'action';
  unsanitizedApiName: 'link-appropriation-to-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const linkAppropriationToContract: linkAppropriationToContract = {
  apiName: 'linkAppropriationToContract',
  type: 'action',
  unsanitizedApiName: 'link-appropriation-to-contract',
  osdkMetadata: $osdkMetadata,
};
