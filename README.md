# Kestrel — Supervised AI Workflows & Finance Operations

> **"Automation that still stops for a person."**

Kestrel is an AI workflow and finance-operations consultancy that helps organizations map repetitive processes, design supervised workflows where a model may draft and an authorized person must approve, and integrate immutable audit logs and exception routes into business systems.

---

## Brand Positioning & Methodology

Kestrel is not an ordinary AI agency, a generic chatbot vendor, or an autonomous software platform promising to replace personnel or make financial decisions. 

Kestrel's differentiation is its commitment to controlled automation:
- **A person decides:** Approval is a named, authenticated step. A model never approves its own draft or releases disbursements.
- **Exceptions are designed:** Edge cases leave the happy path and route directly to a designated human owner.
- **The log is part of the work:** Every action, evidence pack, reviewer ID, and timestamp is immutably logged.
- **Zero unattended money movement:** Strict operational boundaries prevent autonomous execution of payments or closing of books.

---

## Design System & Theme

Inspired by the editorial, craft-first aesthetic of [Mailwright](https://mailwright.tech/):
- **Background:** Warm ivory parchment (`#FAF7F2`) with subtle architectural drafting paper grid lines.
- **Typography:**
  - Headlines: Modern editorial serif (`Newsreader`).
  - Interface & Body: Clean, high-legibility sans-serif (`Plus Jakarta Sans`).
  - System Annotations & Code: Monospaced typography (`JetBrains Mono`).
- **Color Palette:**
  - Primary Accent: Warm terracotta / burnt sienna (`#BA5424`, hover `#A3481D`).
  - Dark Demo Card: Deep espresso / warm obsidian (`#161311`), with pill tags, live reactive simulation, and immutable audit log display.
  - Borders & Cards: Subtle warm dividers (`#E6DFD5`) and generous editorial whitespace.

---

## Information Architecture & Pages

The website includes 18 complete, production-grade routes:

1. **Home (`/`)**: Hero with interactive supervised workflow simulator (`MODEL PREPARES. PERSON DECIDES.`), positioning statement, audience segments, practices overview, four-stage method, three principles, use-cases preview, and theoretical scenario teaser.
2. **Services Overview (`/services`)**: Comprehensive overview of all six operational practices.
3. **Workflow Discovery and Mapping (`/services/workflow-discovery-and-mapping`)**: In-depth practice specification for current-state mapping and shadow inbox audits.
4. **AI Workflow Design with Approval Gates (`/services/ai-workflow-design-with-approval-gates`)**: Bounded drafting, halt states, and reviewer checklists.
5. **CRM, Email, and API Integration (`/services/crm-email-and-api-integration`)**: Least-privilege scoping, single-record verification, and zero silent drops.
6. **Document Intake, Invoice & Reconciliation Assistance (`/services/document-intake-invoice-reconciliation`)**: 2-way and 3-way matching assistance with mandatory human acceptance.
7. **Procurement and Contract Routing (`/services/procurement-and-contract-routing`)**: Vendor request intake and routing without legal advice warranties.
8. **Monitoring, Exceptions, and Maintenance (`/services/monitoring-exceptions-and-maintenance`)**: Queue health tracking and version-controlled rule changes.
9. **Industries & Use Cases (`/industries`)**: Detailed operational scenarios for in-house finance teams, professional services, sales ops, and procurement.
10. **Our Approach (`/approach`)**: The four-stage method (Map the real path, Place the gates, Connect only what was agreed, Keep the log and exceptions) with interactive topology diagram.
11. **Work — Illustrative Scenario (`/work`)**: Transparent walkthrough of the 300-invoice, 20-hour theoretical arithmetic model with interactive volume explorer and mandatory disclaimers.
12. **Insights Overview (`/insights`)**: Practical essays on controlled automation.
13. **Essay 1 (`/insights/approval-gates-stop-the-workflow`)**: "An approval gate has to stop the workflow" — Hard halt states vs passive notification feeds.
14. **Essay 2 (`/insights/write-the-exceptions-before-you-time-the-happy-path`)**: "Write the exceptions before you time the happy path" — Why exception architecture comes before happy-path timing.
15. **About Kestrel (`/about`)**: Practice philosophy, operating model, legal entity disclosure (Nxtfluencez LLC), and physical address notice.
16. **Frequently Asked Questions (`/faqs`)**: Accessible accordions addressing service scope, money movement, audit policies, and starting engagements.
17. **Contact & Opportunity Map (`/contact`)**: 10-field structured process questionnaire, critical privacy warnings, and truthful connection status notice.
18. **Privacy & Legal Notice (`/legal`)**: Corporate entity details (Nxtfluencez LLC, Dover DE), operational boundaries, and disclaimers.

---

## Technical Stack

- **Framework:** React 18 + TypeScript + Vite 5
- **Styling:** Tailwind CSS with custom theme extensions
- **Routing:** React Router v6 with scroll restoration
- **Icons:** Lucide React
- **Typography:** Google Fonts (`Newsreader`, `Plus Jakarta Sans`, `JetBrains Mono`)
- **Accessibility:** WCAG 2.2 AA compliant focus management, keyboard navigation, and reduced-motion support
- **SEO:** Dynamic head metadata, Schema.org JSON-LD (`ProfessionalService`, `Organization`), `sitemap.xml`, and `robots.txt`

---

## Getting Started

### Prerequisites
- Node.js 18+ (tested on Node v20.16.0)
- npm 9+

### Installation & Development
```bash
# Clone the repository
git clone https://github.com/CoreFrontTechnologies/Kestrel.git
cd Kestrel

# Install dependencies
npm install

# Start development server
npm run dev
```

### Production Build
```bash
# Compile TypeScript and bundle assets
npm run build

# Preview production build locally
npm run preview
```

---

## Legal & Operational Notice

Kestrel is a commercial brand of **Nxtfluencez LLC**, a limited liability company registered in Delaware, United States.

**Company Address:**  
8 The Green, STE A, Dover, DE 19901, United States  
*(Company address supplied for official records; not a visitor office)*

Kestrel does not provide statutory accounting, tax preparation, or legal advice. Software workflows designed by Kestrel do not execute autonomous payments, banking transfers, or unattended book-closing.
