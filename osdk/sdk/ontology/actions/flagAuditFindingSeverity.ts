import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagAuditFindingSeverity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    affectedAmountYen: {
      displayName: 'AffectedAmountYen';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    auditReportDate: {
      displayName: 'AuditReportDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    findingCode: {
      displayName: 'FindingCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    findingSummary: {
      displayName: 'FindingSummary';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    severityLevel: {
      displayName: 'SeverityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Set or update the severity level of an audit finding based on the affected amount and nature of irregularity.
   */
  export interface Params {
    readonly affectedAmountYen: ActionParam.PrimitiveType<'double'>;

    readonly auditReportDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingCode: ActionParam.PrimitiveType<'string'>;

    readonly findingSummary?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly severityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Set or update the severity level of an audit finding based on the affected amount and nature of irregularity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagAuditFindingSeverity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagAuditFindingSeverity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Set or update the severity level of an audit finding based on the affected amount and nature of irregularity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} affectedAmountYen
 * @param {ActionParam.PrimitiveType<"timestamp">} [auditReportDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} findingCode
 * @param {ActionParam.PrimitiveType<"string">} [findingSummary]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} severityLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagAuditFindingSeverity extends ActionDefinition<flagAuditFindingSeverity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagAuditFindingSeverity';
    description: 'Set or update the severity level of an audit finding based on the affected amount and nature of irregularity.';
    displayName: '検査指摘重大度設定';
    modifiedEntities: {
      AuditFinding: {
        created: true;
        modified: false;
      };
    };
    parameters: flagAuditFindingSeverity.ParamsDefinition;
    rid: 'ri.action.flag-audit-finding-severity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-audit-finding-severity';

    signatures: flagAuditFindingSeverity.Signatures;
  };
  apiName: 'flagAuditFindingSeverity';
  type: 'action';
  unsanitizedApiName: 'flag-audit-finding-severity';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagAuditFindingSeverity: flagAuditFindingSeverity = {
  apiName: 'flagAuditFindingSeverity',
  type: 'action',
  unsanitizedApiName: 'flag-audit-finding-severity',
  osdkMetadata: $osdkMetadata,
};
