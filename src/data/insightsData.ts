import { InsightArticle } from '../types';

export const insightsData: InsightArticle[] = [
  {
    id: '01',
    slug: 'approval-gates-stop-the-workflow',
    title: 'An approval gate has to stop the workflow',
    coreMessage: 'If a person is supposed to decide, the flow has to wait and the log has to record the decision.',
    readTime: '6 min read',
    abstract: 'Many so-called human-in-the-loop workflows are actually notification feeds with an auto-advance timer. When an AI workflow proceeds without explicit, authenticated human consent, accountability is an illusion. A genuine approval gate must halt execution until a named person signs off.',
    paragraphs: [
      'There is a widespread design failure in contemporary automation: the assumption that sending an alert to a human satisfies the requirement for human oversight.',
      'In practice, a notification that does not physically block downstream execution is merely a broadcast. If a model drafts an invoice allocation, flags a contract clause, or queues a vendor update, and the system proceeds if nobody clicks within twenty minutes, that is not supervised automation. That is unattended automation with an alibi.',
      'A genuine approval gate introduces a hard state boundary: PENDING_APPROVAL. In this state, the workflow cannot emit an API write call, cannot update the system of record, and cannot close the ticket. The pipeline pauses.',
      'Crucially, the gate must name the reviewer. Generic team inboxes where "anyone can click approve" produce diffusion of responsibility. The system must know which individual had the authority, which credentials were authenticated, and what evidence was presented on screen at the moment of approval.',
      'What happens when nobody responds? The answer must not be auto-approval. An unhandled gate is an exception. It triggers an escalation timeout that re-routes the task to a designated secondary reviewer or flags the backlog to operations leadership.',
      'Furthermore, AI confidence scores are mathematical estimates of token likelihood, not warranties of operational correctness. An LLM reporting 98% confidence on an invoice match has not checked whether the vendor bank account changed last Tuesday. Statistical confidence can inform priority in the queue, but it must never be treated as a license to bypass human review.',
      'Finally, the approval event is recorded into an immutable audit log. The record stores the input document, the model-prepared draft, the reviewer identifier, the decision (approved, amended, or rejected), and the precise timestamp. If a decision cannot be audited six months later, the approval gate was never truly built.'
    ]
  },
  {
    id: '02',
    slug: 'write-the-exceptions-before-you-time-the-happy-path',
    title: 'Write the exceptions before you time the happy path',
    coreMessage: 'The minutes people hope to shorten are the easy items. The design lives in the ones that do not match.',
    readTime: '7 min read',
    abstract: 'Operational ROI models routinely project dramatic time savings by measuring only the happy path—the clean invoices, the standard contracts, the perfect records. In real business operations, handling exceptions consumes the vast majority of time. Designing the exception architecture first is the only way to build resilient systems.',
    paragraphs: [
      'Every finance and operations leader has seen the seductive spreadsheet: "Task X currently takes 10 minutes. An AI model can draft it in 30 seconds. Therefore, we will save 9.5 minutes per transaction across 5,000 monthly transactions."',
      'These calculations almost invariably collapse within weeks of deployment. Why? Because they measure only the happy path—the pristine PDF, the registered vendor, the exact purchase order match, the unambiguous request.',
      'In reality, the happy path represents the easy minority of operational cognitive load. The real expenditure of human judgment, cross-departmental communication, and tedious investigation happens in the exceptions:',
      '• The vendor invoice that includes freight charges not listed on the original purchase order.\n• The subcontractor whose tax registration ID changed between milestone payments.\n• The PDF invoice submitted as a scanned mobile phone photograph where digits are illegible.\n• The API call to the accounting platform that returned an unhandled 503 gateway timeout.\n• The contract renewal with a custom indemnification clause buried in Exhibit D.',
      'When an automation pipeline encounters an unhandled edge case without an explicit exception path, one of two disastrous outcomes occurs: the system forces the record through with corrupted data, or the transaction silently disappears into an unmonitored limbo.',
      'Before a single minute is subtracted from a baseline forecast, the engineering team must map the exception routing: Who owns unmatched records? What is the specific escalation queue? How are missing fields requested from the sender? What is the maximum acceptable queue latency?',
      'An exception queue is not a technical failure—it is the central safety mechanism of responsible automation. Teams that write their exception rules first build durable systems that protect business continuity. Teams that focus solely on the happy path end up spending more time untangling automation errors than they ever spent doing the work manually.'
    ]
  }
];
