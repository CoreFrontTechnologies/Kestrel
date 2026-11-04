import React from 'react';
import { ShieldCheck, Lock, AlertTriangle, Building2, MapPin, CheckCircle2 } from 'lucide-react';
import { MetaHead } from '../components/MetaHead';
import { Breadcrumbs } from '../components/Breadcrumbs';

export const LegalPrivacyPage: React.FC = () => {
  return (
    <div className="py-12 sm:py-16">
      <MetaHead 
        title="Privacy & Legal Notice — Kestrel" 
        description="Legal operator disclosures, privacy notice, and core operational boundaries for Kestrel, a brand of Nxtfluencez LLC." 
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Breadcrumbs items={[{ label: 'Privacy & Legal Notice' }]} />

        {/* Hero Header */}
        <div className="mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-parchment-200 border border-ink-200 text-xs font-mono uppercase tracking-widest text-terracotta-700 font-semibold">
            <Lock className="w-3.5 h-3.5 text-terracotta-500" />
            <span>DISCLOSURE &amp; COMPLIANCE BOUNDARIES</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-ink-900 leading-tight">
            Privacy &amp; Legal Notice.
          </h1>

          <p className="text-base sm:text-lg text-ink-600 leading-relaxed font-sans">
            Legal entity identification, data handling boundaries, and operational disclaimers governing the Kestrel website and practices.
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-ink-200 shadow-sm space-y-10 text-xs sm:text-sm text-ink-800 leading-relaxed font-sans">
          
          {/* Section 1: Legal Operator */}
          <section className="space-y-3 pb-8 border-b border-ink-100">
            <h2 className="font-serif text-2xl font-semibold text-ink-900">
              1. Legal Entity &amp; Corporate Information
            </h2>
            <p>
              Kestrel is a commercial brand and trading name of <strong>Nxtfluencez LLC</strong>, a limited liability company organized and registered under the laws of the State of Delaware, United States.
            </p>
            <div className="p-4 rounded-2xl bg-parchment-100 border border-ink-200 text-xs font-mono text-ink-800 space-y-1">
              <span className="text-[10px] uppercase text-ink-500 block font-sans font-semibold">Company Registered Address:</span>
              <p>8 The Green</p>
              <p>STE A</p>
              <p>Dover, DE 19901</p>
              <p>United States</p>
              <span className="text-[10px] text-ink-500 italic block pt-1 font-sans">
                Notice: The above address is the company address supplied for corporate records. It is not a retail or visitor office, and visitors cannot be received without prior written arrangement.
              </span>
            </div>
            <p className="text-xs text-ink-600">
              Note on corporate disclosures: This site does not publish a founding year, employee headcount, client roster, formal certifications, or regulatory licenses. A public domain for this brand name is not confirmed.
            </p>
          </section>

          {/* Section 2: Core Operational Boundaries & Disclaimers */}
          <section className="space-y-4 pb-8 border-b border-ink-100">
            <h2 className="font-serif text-2xl font-semibold text-ink-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-terracotta-600" />
              <span>2. Mandatory Operational Boundaries</span>
            </h2>
            <p>
              Kestrel designs supervised automation workflows for finance and operations. Across all services, architectures, and client communications, the following operational principles apply strictly:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <li className="p-3 bg-parchment-50 rounded-xl border border-ink-150 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0 mt-0.5" />
                <span><strong>A Person Approves:</strong> A model may draft or prepare information; a person must approve.</span>
              </li>
              <li className="p-3 bg-parchment-50 rounded-xl border border-ink-150 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0 mt-0.5" />
                <span><strong>No Self-Approval:</strong> The workflow must not approve its own work.</span>
              </li>
              <li className="p-3 bg-parchment-50 rounded-xl border border-ink-150 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0 mt-0.5" />
                <span><strong>No Money Movement:</strong> No unattended money movement, payment release, or bank transfers.</span>
              </li>
              <li className="p-3 bg-parchment-50 rounded-xl border border-ink-150 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0 mt-0.5" />
                <span><strong>No Unattended Closing:</strong> No automated closing of books without explicit human verification.</span>
              </li>
              <li className="p-3 bg-parchment-50 rounded-xl border border-ink-150 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0 mt-0.5" />
                <span><strong>Exceptions Have an Owner:</strong> Exceptions must have an assigned route and designated owner.</span>
              </li>
              <li className="p-3 bg-parchment-50 rounded-xl border border-ink-150 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0 mt-0.5" />
                <span><strong>Audit Log Required:</strong> Immutable audit logs are mandatory parts of every design.</span>
              </li>
              <li className="p-3 bg-parchment-50 rounded-xl border border-ink-150 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0 mt-0.5" />
                <span><strong>Least-Privilege APIs:</strong> Integrations must follow agreed read/write permissions.</span>
              </li>
              <li className="p-3 bg-parchment-50 rounded-xl border border-ink-150 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0 mt-0.5" />
                <span><strong>No Silent Skips:</strong> A failed integration call becomes an exception rather than a silent skip.</span>
              </li>
            </ul>
          </section>

          {/* Section 3: Professional & Advisory Disclaimers */}
          <section className="space-y-3 pb-8 border-b border-ink-100">
            <h2 className="font-serif text-2xl font-semibold text-ink-900">
              3. Professional &amp; Legal Disclaimers
            </h2>
            <p>
              <strong>Not an Accounting Practice:</strong> Kestrel provides workflow discovery, mapping, and technical integration assistance. Kestrel is not a certified public accounting firm, does not provide statutory tax advice, does not file tax returns, and does not conduct financial audits.
            </p>
            <p>
              <strong>Not Legal Advice:</strong> Contract routing and document extraction services assist human legal and procurement teams in organizing paperwork. Kestrel does not provide legal advice, legal opinions, or statutory regulatory certifications. All legal determinations remain exclusively with client-designated counsel.
            </p>
            <p>
              <strong>No Guaranteed Outcomes:</strong> Kestrel makes no representations or warranties regarding guaranteed financial savings, payroll reductions, headcount changes, or operational outcome figures.
            </p>
          </section>

          {/* Section 4: Privacy & Website Data Handling */}
          <section className="space-y-3 pb-8 border-b border-ink-100">
            <h2 className="font-serif text-2xl font-semibold text-ink-900">
              4. Website Privacy Notice &amp; Form Handling
            </h2>
            <p>
              <strong>Website Contact Form:</strong> The contact form on this website currently operates as an in-browser validation tool. Submitting the form validates that required fields are filled in. It is not connected to a live email server or receiving inbox, and does not transmit your entries to an inbox unless a verified backend connection is subsequently configured.
            </p>
            <p>
              <strong>Sensitive Financial Data Prohibition:</strong> Users are strictly instructed not to submit confidential financial documents, bank account details, routing numbers, customer records, or confidential proprietary documents through website forms.
            </p>
            <p>
              <strong>Cookies &amp; Tracking:</strong> This website does not deploy third-party advertising cookies, cross-site trackers, or commercial fingerprinting scripts. Technical storage is limited to necessary browser session state.
            </p>
          </section>

          {/* Section 5: Status of Work Page & Theoretical Models */}
          <section className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-ink-900">
              5. Illustrative Scenario &amp; Work Model Notice
            </h2>
            <p>
              The invoice handling scenario presented on the Work page of this website is an invented, fictional calculation developed solely to illustrate the Kestrel design methodology.
            </p>
            <p>
              The 300-invoice monthly count, the 6-minute manual baseline, the 2-minute supervised happy path, and the resulting 20-hour theoretical difference do not represent a real client engagement, an empirical audit, or a saving achieved by any organization.
            </p>
          </section>

        </div>

      </div>
    </div>
  );
};
