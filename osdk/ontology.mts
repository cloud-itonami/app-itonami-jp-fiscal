import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-jp-fiscal under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBudgetBook = defineObject({
  apiName: "BudgetBook",
  displayName: "予算帳",
  pluralDisplayName: "予算帳s",
  description: "A fiscal-year budget book published by a Japanese ministry or agency, containing line-item appropriations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fiscalYear: int(),
    issuingMinistry: str(),
    totalAppropriationYen: dbl(),
    sourceUrl: str(),
    ingestedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppropriation = defineObject({
  apiName: "Appropriation",
  displayName: "配分",
  pluralDisplayName: "配分s",
  description: "A single line-item appropriation within a budget book, representing allocated funds to a specific purpose.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lineItemCode: str(),
    allocatedAmountYen: dbl(),
    purposeDescription: str(),
    isCarriedForward: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContract = defineObject({
  apiName: "Contract",
  displayName: "契約",
  pluralDisplayName: "契約s",
  description: "A government contract or procurement agreement derived from public procurement data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractNumber: str(),
    contractedAmountYen: dbl(),
    procuringEntity: str(),
    awardDate: ts(),
    sourceAdapter: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSubsidyGrant = defineObject({
  apiName: "SubsidyGrant",
  displayName: "補助金",
  pluralDisplayName: "補助金s",
  description: "A subsidy or grant payment record from government subsidy databases.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    grantProgramCode: str(),
    grantedAmountYen: dbl(),
    recipientName: str(),
    paymentDate: ts(),
    isPubliclyDisclosed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditFinding = defineObject({
  apiName: "AuditFinding",
  displayName: "検査指摘",
  pluralDisplayName: "検査指摘s",
  description: "An audit finding from the Board of Audit (会計検査院) identifying irregularities or inefficiencies in public spending.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    findingCode: str(),
    severityLevel: int(),
    affectedAmountYen: dbl(),
    auditReportDate: ts(),
    findingSummary: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBeneficialOwner = defineObject({
  apiName: "BeneficialOwner",
  displayName: "受益者",
  pluralDisplayName: "受益者s",
  description: "An entity or individual identified as a beneficial owner of government funds through contracts or subsidies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ownerName: str(),
    registrationNumber: str(),
    ownerType: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBudgetBookContainsAppropriation = defineLink({
  apiName: "budgetBookContainsAppropriation",
  one: {
    object: objBudgetBook,
    metadata: {
      apiName: "appropriations",
      displayName: "appropriations",
      pluralDisplayName: "appropriations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppropriation,
    metadata: {
      apiName: "budgetBook",
      displayName: "budgetBook",
      pluralDisplayName: "budgetBook",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppropriationFundsContract = defineLink({
  apiName: "appropriationFundsContract",
  one: {
    object: objAppropriation,
    metadata: {
      apiName: "fundedContracts",
      displayName: "fundedContracts",
      pluralDisplayName: "fundedContracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContract,
    metadata: {
      apiName: "fundingAppropriation",
      displayName: "fundingAppropriation",
      pluralDisplayName: "fundingAppropriation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppropriationFundsSubsidyGrant = defineLink({
  apiName: "appropriationFundsSubsidyGrant",
  one: {
    object: objAppropriation,
    metadata: {
      apiName: "fundedSubsidyGrants",
      displayName: "fundedSubsidyGrants",
      pluralDisplayName: "fundedSubsidyGrants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubsidyGrant,
    metadata: {
      apiName: "fundingAppropriation",
      displayName: "fundingAppropriation",
      pluralDisplayName: "fundingAppropriation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractIdentifiesBeneficialOwner = defineLink({
  apiName: "contractIdentifiesBeneficialOwner",
  one: {
    object: objContract,
    metadata: {
      apiName: "beneficialOwners",
      displayName: "beneficialOwners",
      pluralDisplayName: "beneficialOwners",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBeneficialOwner,
    metadata: {
      apiName: "contract",
      displayName: "contract",
      pluralDisplayName: "contract",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSubsidyGrantIdentifiesBeneficialOwner = defineLink({
  apiName: "subsidyGrantIdentifiesBeneficialOwner",
  one: {
    object: objSubsidyGrant,
    metadata: {
      apiName: "beneficialOwners",
      displayName: "beneficialOwners",
      pluralDisplayName: "beneficialOwners",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBeneficialOwner,
    metadata: {
      apiName: "subsidyGrant",
      displayName: "subsidyGrant",
      pluralDisplayName: "subsidyGrant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIngestBudgetBook = defineCreateObjectAction({
  objectType: objBudgetBook,
  apiName: "ingest-budget-book",
  displayName: "予算帳取込",
  description: "Ingest a new budget book record from a government open-data source, normalizing fiscal year and ministry fields.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fiscalYear: reqInt(),
    issuingMinistry: reqStr(),
    totalAppropriationYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLinkAppropriationToContract = defineCreateObjectAction({
  objectType: objAppropriation,
  apiName: "link-appropriation-to-contract",
  displayName: "配分と契約の紐付け",
  description: "Establish a funding link between an appropriation line-item and a contract awarded under that appropriation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lineItemCode: reqStr(),
    allocatedAmountYen: reqDbl(),
    purposeDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagAuditFindingSeverity = defineCreateObjectAction({
  objectType: objAuditFinding,
  apiName: "flag-audit-finding-severity",
  displayName: "検査指摘重大度設定",
  description: "Set or update the severity level of an audit finding based on the affected amount and nature of irregularity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    findingCode: reqStr(),
    severityLevel: reqInt(),
    affectedAmountYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyBeneficialOwner = defineCreateObjectAction({
  objectType: objBeneficialOwner,
  apiName: "verify-beneficial-owner",
  displayName: "受益者確認",
  description: "Mark a beneficial owner record as verified against the National Tax Agency corporate registry (法人番号).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ownerName: reqStr(),
    registrationNumber: reqStr(),
    ownerType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSubsidyGrantDisclosure = defineCreateObjectAction({
  objectType: objSubsidyGrant,
  apiName: "publish-subsidy-grant-disclosure",
  displayName: "補助金公表",
  description: "Mark a subsidy grant record as publicly disclosed in accordance with government transparency obligations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    grantProgramCode: reqStr(),
    grantedAmountYen: reqDbl(),
    recipientName: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
