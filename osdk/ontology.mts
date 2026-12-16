import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBudgetBook = defineObject({
  apiName: "BudgetBook",
  displayName: "Budget Book",
  pluralDisplayName: "Budget Books",
  description: "A fiscal-year budget book published by a Japanese ministry or agency, containing line-item appropriations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fiscalYear: int(),
    issuingMinistry: str(),
    totalBudgetAmount: dbl(),
    sourceUrl: str(),
    ingestedAt: ts(),
    isProvisional: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAppropriation = defineObject({
  apiName: "Appropriation",
  displayName: "Appropriation",
  pluralDisplayName: "Appropriations",
  description: "A single budget line-item (appropriation) within a budget book, representing authorized spending for a specific purpose.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lineItemCode: str(),
    allocatedAmount: dbl(),
    purposeDescription: str(),
    spendingCategory: str(),
    ingestedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContract = defineObject({
  apiName: "Contract",
  displayName: "Contract",
  pluralDisplayName: "Contracts",
  description: "A government contract awarded by a ministry or agency, derived from EDINET or ministry procurement portals.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    contractNumber: str(),
    awardingEntity: str(),
    contractAmount: dbl(),
    contractType: str(),
    awardedAt: ts(),
    sourceUrl: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSubsidyGrant = defineObject({
  apiName: "SubsidyGrant",
  displayName: "Subsidy Grant",
  pluralDisplayName: "Subsidy Grants",
  description: "A subsidy or grant payment made by a government entity to a recipient, as published in subsidy disclosure databases.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    grantProgramName: str(),
    recipientName: str(),
    grantAmount: dbl(),
    grantingEntity: str(),
    disclosedAt: ts(),
    isPublished: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditFinding = defineObject({
  apiName: "AuditFinding",
  displayName: "Audit Finding",
  pluralDisplayName: "Audit Findings",
  description: "An audit finding issued by the Board of Audit (Kaishiken-in) regarding irregularities or inefficiencies in government spending.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    findingCode: str(),
    severityLevel: str(),
    affectedAmount: dbl(),
    findingDescription: str(),
    reportedAt: ts(),
    isResolved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBeneficialOwner = defineObject({
  apiName: "BeneficialOwner",
  displayName: "Beneficial Owner",
  pluralDisplayName: "Beneficial Owners",
  description: "A beneficial owner identified through Legal Affairs Bureau (Homusho) corporate registry disclosures linked to government contracts or subsidies.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ownerName: str(),
    ownershipPercentage: dbl(),
    registryNumber: str(),
    verifiedAt: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
      apiName: "contracts",
      displayName: "contracts",
      pluralDisplayName: "contracts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContract,
    metadata: {
      apiName: "appropriation",
      displayName: "appropriation",
      pluralDisplayName: "appropriation",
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
      apiName: "subsidyGrants",
      displayName: "subsidyGrants",
      pluralDisplayName: "subsidyGrants",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubsidyGrant,
    metadata: {
      apiName: "appropriation",
      displayName: "appropriation",
      pluralDisplayName: "appropriation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractHasBeneficialOwner = defineLink({
  apiName: "contractHasBeneficialOwner",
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

export const linkAuditFindingReferencesAppropriation = defineLink({
  apiName: "auditFindingReferencesAppropriation",
  one: {
    object: objAuditFinding,
    metadata: {
      apiName: "referencedAppropriations",
      displayName: "referencedAppropriations",
      pluralDisplayName: "referencedAppropriations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAppropriation,
    metadata: {
      apiName: "auditFinding",
      displayName: "auditFinding",
      pluralDisplayName: "auditFinding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "jpFiscalToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "jpFiscalGovernedRecords",
      displayName: "jpFiscalGovernedRecords",
      pluralDisplayName: "jpFiscalGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBudgetBook,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "jpFiscalToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "jpFiscalDomainItems",
      displayName: "jpFiscalDomainItems",
      pluralDisplayName: "jpFiscalDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBudgetBook,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionIngestBudgetBook = defineCreateObjectAction({
  objectType: objBudgetBook,
  apiName: "ingest-budget-book",
  displayName: "Ingest Budget Book",
  description: "Ingest a new budget book from a ministry or agency public source, normalizing fiscal year and amount fields.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fiscalYear: reqInt(),
    issuingMinistry: reqStr(),
    totalBudgetAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLinkAppropriationToContract = defineCreateObjectAction({
  objectType: objContract,
  apiName: "link-appropriation-to-contract",
  displayName: "Link Appropriation to Contract",
  description: "Create a link between an appropriation and a contract, establishing the fund-flow trace from budget to procurement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    contractNumber: reqStr(),
    awardingEntity: reqStr(),
    contractAmount: reqDbl(),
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
  displayName: "Publish Subsidy Grant Disclosure",
  description: "Mark a subsidy grant record as published in the official disclosure database and set the disclosure timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    grantProgramName: reqStr(),
    recipientName: reqStr(),
    grantAmount: reqDbl(),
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
  displayName: "Verify Beneficial Owner",
  description: "Verify a beneficial owner record against the Legal Affairs Bureau corporate registry and update verification status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ownerName: reqStr(),
    ownershipPercentage: reqDbl(),
    registryNumber: reqStr(),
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
  displayName: "Flag Audit Finding Severity",
  description: "Update the severity level of an audit finding based on the Board of Audit classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    findingCode: reqStr(),
    severityLevel: reqStr(),
    affectedAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
