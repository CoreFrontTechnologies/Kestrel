import { UseCaseItem } from '../types';

export const useCasesData: UseCaseItem[] = [
  {
    id: 'finance-teams',
    title: 'In-house finance teams',
    targetAudience: 'Controllers, Accounts Payable Managers, & Finance Directors',
    challenge: 'High transaction volume across recurring supplier invoices, credit notes, and bank reconciliation statements. Manual data entry consumes days each month, but blind automation risks incorrect payments, duplicate disbursements, or undetected fraudulent vendor adjustments.',
    workflowDesign: 'Document ingestion extracts header and line-item data, runs algorithmic 2-way and 3-way matching against purchase orders, and pre-populates reconciliation drafts. The pipeline halts at a formal approval gate where a designated finance controller examines discrepancies before any entry is committed to the general ledger.',
    boundaryRule: 'Operational support only. Kestrel does not provide statutory accounting, tax advisory, or financial auditing services. The workflow does not execute unattended banking transfers, release payments, or autonomously close financial books.'
  },
  {
    id: 'professional-services',
    title: 'Professional services firms',
    targetAudience: 'Managing Partners, Practice Leaders, & Operations Directors',
    challenge: 'Complex billing arrangements, milestone deliverables, subcontractor disbursements, and client engagement letters that require cross-referencing against project management logs and signed statements of work.',
    workflowDesign: 'Supervised document parsing collates time entries, expense receipts, and subcontractor deliverables into structured billing drafts. Invoices are queued with side-by-side evidence packages for project lead sign-off. Ambiguous charges or out-of-scope line items are routed to an exception review queue.',
    boundaryRule: 'The firm retains sole legal and commercial responsibility for client billing and financial disclosures. Models assist in assembling documentation; partners approve the bill.'
  },
  {
    id: 'sales-operations',
    title: 'Sales and account operations',
    targetAudience: 'Revenue Operations Leaders & Commercial Managers',
    challenge: 'Critical customer changes, renewal terms, and contract amendments get lost in email threads or inconsistently keyed into CRM systems, leading to conflicting records between commercial teams and billing systems.',
    workflowDesign: 'Monitored email communications and signature notifications trigger automated extraction of renewal terms, discount approvals, and billing contacts. Proposed modifications appear in an approval queue as staged diffs. An account manager or RevOps specialist explicitly validates the diff before the CRM system of record is updated.',
    boundaryRule: 'Least-privilege API boundaries prevent automated deletion or bulk updates. Every field change requires human confirmation, ensuring CRM integrity is never compromised by unvetted automated writes.'
  },
  {
    id: 'procurement-teams',
    title: 'Procurement & vendor management',
    targetAudience: 'Heads of Procurement & Vendor Management Officers',
    challenge: 'Inbound vendor questionnaires, insurance certificates, non-disclosure agreements, and statements of work create severe bottlenecks when tracked through ad-hoc email forwards without ownership logs or stage gates.',
    workflowDesign: 'Standardized intake routes vendor submissions through automated completeness checks. Missing certificates or non-standard indemnity clauses trigger immediate exception flags. Clean submissions proceed to budget holder verification, then to designated internal legal reviewers with highlighted delta summaries.',
    boundaryRule: 'Kestrel does not provide legal advice or statutory regulatory compliance reviews. Legal and compliance review remains strictly with qualified personnel designated by the client organization.'
  }
];
