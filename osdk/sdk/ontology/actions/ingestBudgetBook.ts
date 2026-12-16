import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace ingestBudgetBook {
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
    fiscalYear: {
      displayName: 'FiscalYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ingestedAt: {
      displayName: 'IngestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isProvisional: {
      displayName: 'IsProvisional';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuingMinistry: {
      displayName: 'IssuingMinistry';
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
    totalBudgetAmount: {
      displayName: 'TotalBudgetAmount';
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
   * Ingest a new budget book from a ministry or agency public source, normalizing fiscal year and amount fields.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fiscalYear: ActionParam.PrimitiveType<'integer'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ingestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isProvisional?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuingMinistry: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalBudgetAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a new budget book from a ministry or agency public source, normalizing fiscal year and amount fields.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: ingestBudgetBook.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<ingestBudgetBook.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest a new budget book from a ministry or agency public source, normalizing fiscal year and amount fields.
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
 * @param {ActionParam.PrimitiveType<"integer">} fiscalYear
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [ingestedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [isProvisional]
 * @param {ActionParam.PrimitiveType<"string">} issuingMinistry
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} [sourceUrl]
 * @param {ActionParam.PrimitiveType<"double">} totalBudgetAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface ingestBudgetBook extends ActionDefinition<ingestBudgetBook.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'ingestBudgetBook';
    description: 'Ingest a new budget book from a ministry or agency public source, normalizing fiscal year and amount fields.';
    displayName: 'Ingest Budget Book';
    modifiedEntities: {
      BudgetBook: {
        created: true;
        modified: false;
      };
    };
    parameters: ingestBudgetBook.ParamsDefinition;
    rid: 'ri.action.ingest-budget-book';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ingest-budget-book';

    signatures: ingestBudgetBook.Signatures;
  };
  apiName: 'ingestBudgetBook';
  type: 'action';
  unsanitizedApiName: 'ingest-budget-book';
  osdkMetadata: typeof $osdkMetadata;
}

export const ingestBudgetBook: ingestBudgetBook = {
  apiName: 'ingestBudgetBook',
  type: 'action',
  unsanitizedApiName: 'ingest-budget-book',
  osdkMetadata: $osdkMetadata,
};
