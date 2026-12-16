import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyBeneficialOwner {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    ownerName: {
      displayName: 'OwnerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ownershipPercentage: {
      displayName: 'OwnershipPercentage';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    registryNumber: {
      displayName: 'RegistryNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Verify a beneficial owner record against the Legal Affairs Bureau corporate registry and update verification status.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly ownerName: ActionParam.PrimitiveType<'string'>;

    readonly ownershipPercentage: ActionParam.PrimitiveType<'double'>;

    readonly registryNumber: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verify a beneficial owner record against the Legal Affairs Bureau corporate registry and update verification status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyBeneficialOwner.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyBeneficialOwner.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verify a beneficial owner record against the Legal Affairs Bureau corporate registry and update verification status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} ownerName
 * @param {ActionParam.PrimitiveType<"double">} ownershipPercentage
 * @param {ActionParam.PrimitiveType<"string">} registryNumber
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface verifyBeneficialOwner extends ActionDefinition<verifyBeneficialOwner.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyBeneficialOwner';
    description: 'Verify a beneficial owner record against the Legal Affairs Bureau corporate registry and update verification status.';
    displayName: 'Verify Beneficial Owner';
    modifiedEntities: {
      BeneficialOwner: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyBeneficialOwner.ParamsDefinition;
    rid: 'ri.action.verify-beneficial-owner';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-beneficial-owner';

    signatures: verifyBeneficialOwner.Signatures;
  };
  apiName: 'verifyBeneficialOwner';
  type: 'action';
  unsanitizedApiName: 'verify-beneficial-owner';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyBeneficialOwner: verifyBeneficialOwner = {
  apiName: 'verifyBeneficialOwner',
  type: 'action',
  unsanitizedApiName: 'verify-beneficial-owner',
  osdkMetadata: $osdkMetadata,
};
