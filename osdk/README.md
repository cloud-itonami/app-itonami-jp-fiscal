<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-jp-fiscal — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-jp-fiscal-v1`
- **Display Name**: Japanese Public Fiscal Data Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `jpFiscalToRepositoryAnchor` -> `gov.RepositoryAnchor`, `jpFiscalToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BudgetBook` (PK: `entityId`) — A fiscal-year budget book published by a Japanese ministry or agency, containing line-item appropriations.
- `Appropriation` (PK: `entityId`) — A single budget line-item (appropriation) within a budget book, representing authorized spending for a specific purpose.
- `Contract` (PK: `entityId`) — A government contract awarded by a ministry or agency, derived from EDINET or ministry procurement portals.
- `SubsidyGrant` (PK: `entityId`) — A subsidy or grant payment made by a government entity to a recipient, as published in subsidy disclosure databases.
- `AuditFinding` (PK: `entityId`) — An audit finding issued by the Board of Audit (Kaishiken-in) regarding irregularities or inefficiencies in government spending.
- `BeneficialOwner` (PK: `entityId`) — A beneficial owner identified through Legal Affairs Bureau (Homusho) corporate registry disclosures linked to government contracts or subsidies.
