import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishSubsidyGrantDisclosure {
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
    grantedAmountYen: {
      displayName: 'GrantedAmountYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    grantProgramCode: {
      displayName: 'GrantProgramCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPubliclyDisclosed: {
      displayName: 'IsPubliclyDisclosed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    paymentDate: {
      displayName: 'PaymentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    recipientName: {
      displayName: 'RecipientName';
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
   * Mark a subsidy grant record as publicly disclosed in accordance with government transparency obligations.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantedAmountYen: ActionParam.PrimitiveType<'double'>;

    readonly grantProgramCode: ActionParam.PrimitiveType<'string'>;

    readonly isPubliclyDisclosed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly paymentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly recipientName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a subsidy grant record as publicly disclosed in accordance with government transparency obligations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishSubsidyGrantDisclosure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishSubsidyGrantDisclosure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a subsidy grant record as publicly disclosed in accordance with government transparency obligations.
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
 * @param {ActionParam.PrimitiveType<"double">} grantedAmountYen
 * @param {ActionParam.PrimitiveType<"string">} grantProgramCode
 * @param {ActionParam.PrimitiveType<"boolean">} [isPubliclyDisclosed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [paymentDate]
 * @param {ActionParam.PrimitiveType<"string">} recipientName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishSubsidyGrantDisclosure extends ActionDefinition<publishSubsidyGrantDisclosure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishSubsidyGrantDisclosure';
    description: 'Mark a subsidy grant record as publicly disclosed in accordance with government transparency obligations.';
    displayName: '補助金公表';
    modifiedEntities: {
      SubsidyGrant: {
        created: true;
        modified: false;
      };
    };
    parameters: publishSubsidyGrantDisclosure.ParamsDefinition;
    rid: 'ri.action.publish-subsidy-grant-disclosure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-subsidy-grant-disclosure';

    signatures: publishSubsidyGrantDisclosure.Signatures;
  };
  apiName: 'publishSubsidyGrantDisclosure';
  type: 'action';
  unsanitizedApiName: 'publish-subsidy-grant-disclosure';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishSubsidyGrantDisclosure: publishSubsidyGrantDisclosure = {
  apiName: 'publishSubsidyGrantDisclosure',
  type: 'action',
  unsanitizedApiName: 'publish-subsidy-grant-disclosure',
  osdkMetadata: $osdkMetadata,
};
