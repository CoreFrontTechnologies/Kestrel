import { ServiceItem } from '../types';

export const servicesData: ServiceItem[] = [
  {
    id: '01',
    slug: 'workflow-discovery-and-mapping',
    title: 'Workflow discovery and mapping',
    shortDescription: 'Write down how the work actually moves before anyone proposes a tool or a model.',
    problem: 'Teams add tools while still running an unrecorded shadow inbox for exceptions, edge cases, and manual overrides. Without an honest map of the real path, any automation will automate errors or stall silently.',
    workInvolved: [
      'In-depth operational stakeholder interviews across finance and operations teams.',
      'Current-state workflow mapping documenting every touchpoint, system, and spreadsheet.',
      'Identification of manual handoffs, side-channel communications, and undocumented decision steps.',
      'Cataloging of existing systems, field definitions, and data movement dependencies.',
      'Analysis of operational bottlenecks, high-volume repetitive tasks, and stall points.',
      'Systematic exception identification: what breaks the flow and where it currently goes.',
      'Clarification of existing ownership, delegation rules, and approval authority.'
    ],
    scopeDeliverables: [
      'Current-State Workflow Map: Visual and written documentation of the actual operational path.',
      'Handoff and Ownership Matrix: Explicit catalog of every handoff between humans and software.',
      'Exception Inventory: Comprehensive register of edge cases, failure states, and resolution owners.',
      'Workflow Opportunity Note: Objective appraisal of where drafting assistance is safe and where manual control is mandatory.'
    ],
    outsideScope: [
      'Predetermined technology recommendations or software sales pitches.',
      'Guaranteed operational speedup or cost-reduction metrics prior to baseline measurement.',
      'Replacing human organizational roles or eliminating operational headcount.'
    ],
    howJudged: 'Progress is judged by the completeness and fidelity of the process map—specifically whether frontline operators confirm that the document captures the messy exceptions that standard diagrams ignore.',
    relatedServiceSlugs: ['ai-workflow-design-with-approval-gates', 'monitoring-exceptions-and-maintenance']
  },
  {
    id: '02',
    slug: 'ai-workflow-design-with-approval-gates',
    title: 'AI workflow design with approval gates',
    shortDescription: 'Decide where a model may draft, where a person must decide, and what is written down either way.',
    problem: 'Unsupervised AI systems make silent errors, while completely manual processes create unbearable backlogs. Teams need a formal boundary where models prepare drafts and named humans retain sole decision authority.',
    workInvolved: [
      'Defining bounded model tasks: extraction, summarization, categorization, and draft generation.',
      'Designing strict human review gates before any state change is committed to systems of record.',
      'Assigning explicit named decision owners and designated escalation deputies.',
      'Specifying deterministic approval, rejection, and modification states.',
      'Architecting exception diversion queues for low-confidence or non-standard inputs.',
      'Drafting immutable audit-log specifications capturing model inputs, confidence signals, reviewer identity, timestamp, and final judgment.',
      'Configuring confidence thresholds solely as review signals, never as permission for unattended execution.'
    ],
    scopeDeliverables: [
      'Supervised Workflow Architecture: Flow specification with highlighted human approval checkpoints.',
      'Approval Gate Specification: Required evidence, reviewer checklists, and decision state transitions.',
      'Audit Trail Schema: Immutable log format recording who acted, what changed, and the reviewer note.',
      'Confidence & Review Policy: Operational rules defining when human scrutiny must escalate.'
    ],
    outsideScope: [
      'Unattended money movement, automated payments, or autonomous contract execution.',
      'Allowing an AI model to approve its own draft or bypass human review.',
      'Treating high statistical confidence as a replacement for human sign-off.'
    ],
    howJudged: 'Judged by whether every automated branch reliably halts at an accountable human checkpoint and whether the workflow halts cleanly when required data is missing.',
    relatedServiceSlugs: ['workflow-discovery-and-mapping', 'crm-email-and-api-integration']
  },
  {
    id: '03',
    slug: 'crm-email-and-api-integration',
    title: 'CRM, email, and API integration',
    shortDescription: 'Connect only the systems the workflow is allowed to read or write, and record what each connection must not do.',
    problem: 'Integrations often grant excessive permissions, run untracked scripts, and silently drop failed API calls, leaving teams unaware of dropped records or corrupted datasets.',
    workInvolved: [
      'System and integration discovery across ERP, accounting, CRM, and email services.',
      'Strict field-by-field schema mapping and bidirectional data validation rules.',
      'Enforcing least-privilege access: read-only access where possible, tightly scoped write permissions.',
      'Designing resilient API call handling with deterministic retry limits and failure alerts.',
      'Configuring email and CRM handoffs with visible draft tags before transmission.',
      'Mandatory single test record validation prior to wider workflow activation.',
      'Routing every failed API call directly into an exception queue rather than a silent skip.'
    ],
    scopeDeliverables: [
      'Integration Permission Map: Documented read/write boundaries for every connected tool.',
      'Field Mapping & Transformation Specification: Strict schema definition for all data movement.',
      'Failure & Exception Circuit Design: Error handling that stops and logs rather than failing silently.',
      'Test Record Verification Report: Validated single-record execution audit prior to production use.'
    ],
    outsideScope: [
      'Guaranteeing compatibility with legacy systems lacking documented APIs or webhooks.',
      'Storing client financial credentials or sensitive API secrets outside client-owned vaults.',
      'Silent failure fallbacks or unverified bulk data migrations.'
    ],
    howJudged: 'Judged by zero silent failures: 100% of failed network calls or schema mismatches must generate a logged exception with an assigned human owner.',
    relatedServiceSlugs: ['document-intake-invoice-reconciliation', 'monitoring-exceptions-and-maintenance']
  },
  {
    id: '04',
    slug: 'document-intake-invoice-reconciliation',
    title: 'Document intake, invoice, and reconciliation assistance',
    shortDescription: 'Take in the documents you define, prepare invoice checks, and line records up for a person to accept or reject.',
    problem: 'Finance teams drown in manual data entry for supplier invoices and purchase orders, but handing payment execution to software introduces unacceptable risk of fraudulent or incorrect payouts.',
    workInvolved: [
      'Structuring secure document intake from monitored mailboxes, supplier portals, and file drops.',
      'Configuring model-assisted field extraction (vendor name, invoice date, line items, PO number, tax, totals).',
      'Two-way and three-way matching assistance against purchase orders and goods receipt notes.',
      'Algorithmic missing-information checks (missing VAT numbers, unclear terms, unregistered bank details).',
      'Mismatch and variance detection flagging any price discrepancy exceeding configured tolerances.',
      'Preparing side-by-side reconciliation draft views for finance controller inspection.',
      'Routing flagged discrepancies, duplicate submissions, and unreadable files directly to the exception queue.'
    ],
    scopeDeliverables: [
      'Intake & Extraction Pipeline Specification: Parsing rules with required human verification stages.',
      'Matching Logic & Tolerance Schema: Clear boundaries for matching criteria and variance alerts.',
      'Controller Review Interface Specification: Split-screen draft presentation for rapid human verification.',
      'Discrepancy & Exception Queue Protocol: Escalation pathways for unmatched invoices.'
    ],
    outsideScope: [
      'Unattended payment release, automated wire transfers, or direct banking withdrawals.',
      'Statutory accounting, tax filing, audit certification, or formal tax advice.',
      'Autonomous reconciliation closing the financial books without human approval.'
    ],
    howJudged: 'Judged by controller review efficiency on valid documents and 100% interception of variances or unverified vendor details at the human approval gate.',
    relatedServiceSlugs: ['procurement-and-contract-routing', 'workflow-discovery-and-mapping']
  },
  {
    id: '05',
    slug: 'procurement-and-contract-routing',
    title: 'Procurement and contract routing',
    shortDescription: 'Give vendor requests and contracts a route, an approver, and a record of the decision.',
    problem: 'Procurement requests and vendor agreements circulate indefinitely via informal chat threads and forwarded emails, lacking clear stage gates, audit trails, and authorized sign-offs.',
    workInvolved: [
      'Standardizing intake questionnaires for new vendor requests and contract renewal notices.',
      'Designing routing trees based on contract value, department, and category risk thresholds.',
      'Establishing sequential approval stages: budget holder review, security check, legal handoff.',
      'Extracting key contract covenants, renewal dates, and payment milestones for human review.',
      'Creating immutable decision records capturing who approved, the approved terms, and the timestamp.',
      'Managing contract exception routing when terms depart from approved company playbooks.',
      'Ensuring legal review remains strictly with qualified legal personnel designated by the client.'
    ],
    scopeDeliverables: [
      'Procurement Routing Matrix: Multi-stage flow chart with defined threshold levels and approvers.',
      'Contract Clause Extraction Checklist: Standardized summary template for human legal reviewers.',
      'Decision Audit Log Schema: Non-repudiable log of internal procurement approvals.',
      'Vendor Onboarding Handoff Specification: Clean interface connecting approved vendors to finance.'
    ],
    outsideScope: [
      'Providing legal advice, statutory contract interpretation, or legal warranties.',
      'Automated signing of legal agreements on behalf of the client organization.',
      'Bypassing named executive or legal approvers based on model confidence.'
    ],
    howJudged: 'Judged by the clarity of ownership: every contract and procurement ticket has exactly one active human owner and a verifiable audit trail of every stage transition.',
    relatedServiceSlugs: ['ai-workflow-design-with-approval-gates', 'document-intake-invoice-reconciliation']
  },
  {
    id: '06',
    slug: 'monitoring-exceptions-and-maintenance',
    title: 'Monitoring, exceptions, and maintenance',
    shortDescription: 'Watch the workflow after it is in use, keep the exception queue owned, and update rules only with a record.',
    problem: 'Workflows degrade over time when API endpoints change, document layouts evolve, or team members change roles. Without ongoing monitoring and exception tracking, automations decay into silent liabilities.',
    workInvolved: [
      'Ongoing telemetry tracking of workflow throughput, error rates, and queue latency.',
      'Supervising the exception queue to verify that edge cases are promptly claimed and resolved.',
      'Detecting upstream API schema updates, deprecations, and authentication token expirations.',
      'Periodic audits of human approval gates to verify adherence to internal controls.',
      'Managing rule updates and prompt refinement under rigorous version-controlled change management.',
      'Documenting every system modification with an auditable change log explaining the rationale.',
      'Conducting quarterly reviews of exception root causes to inform deliberate workflow refinements.'
    ],
    scopeDeliverables: [
      'Workflow Health & Exception Dashboard Schema: Operational visibility into active queues.',
      'Exception Management SLA & Protocol: Clear ownership rules for items leaving the happy path.',
      'Versioned Rule Change Log: Historical documentation of all threshold or prompt alterations.',
      'Quarterly Operational Review Template: Structured framework for evaluating workflow reliability.'
    ],
    outsideScope: [
      'Continuous 24/7 real-time monitoring or guaranteed response times unless agreed under separate SLA.',
      'Making unrecorded production adjustments without client authorization.',
      'Assuming legal or operational liability for client-side business delays.'
    ],
    howJudged: 'Judged by exception resolution velocity, zero undocumented rule changes, and consistent audit trail integrity across the entire operational lifecycle.',
    relatedServiceSlugs: ['workflow-discovery-and-mapping', 'crm-email-and-api-integration']
  }
];
