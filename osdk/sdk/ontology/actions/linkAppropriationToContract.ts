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
    awardedAt: {
      displayName: 'AwardedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    awardingEntity: {
      displayName: 'AwardingEntity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    contractAmount: {
      displayName: 'ContractAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    contractNumber: {
      displayName: 'ContractNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contractType: {
      displayName: 'ContractType';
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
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
   * Create a link between an appropriation and a contract, establishing the fund-flow trace from budget to procurement.
   */
  export interface Params {
    readonly awardedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly awardingEntity: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly contractAmount: ActionParam.PrimitiveType<'double'>;

    readonly contractNumber: ActionParam.PrimitiveType<'string'>;

    readonly contractType?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a link between an appropriation and a contract, establishing the fund-flow trace from budget to procurement.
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
 * Create a link between an appropriation and a contract, establishing the fund-flow trace from budget to procurement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [awardedAt]
 * @param {ActionParam.PrimitiveType<"string">} awardingEntity
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} contractAmount
 * @param {ActionParam.PrimitiveType<"string">} contractNumber
 * @param {ActionParam.PrimitiveType<"string">} [contractType]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [sourceUrl]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface linkAppropriationToContract extends ActionDefinition<linkAppropriationToContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'linkAppropriationToContract';
    description: 'Create a link between an appropriation and a contract, establishing the fund-flow trace from budget to procurement.';
    displayName: 'Link Appropriation to Contract';
    modifiedEntities: {
      Contract: {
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
