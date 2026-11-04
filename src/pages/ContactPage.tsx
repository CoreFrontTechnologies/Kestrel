import React from 'react';
import { Mail, MapPin, ShieldCheck, Lock, Clock, Info } from 'lucide-react';
import { MetaHead } from '../components/MetaHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactForm } from '../components/ContactForm';

export const ContactPage: React.FC = () => {
  return (
    <div className="py-12 sm:py-16">
      <MetaHead 
        title="Map an automation opportunity — Contact Kestrel" 
        description="Describe your finance or operations workflow, existing systems, and the decisions a person must still make. We map the real path before proposing automation." 
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Breadcrumbs items={[{ label: 'Contact & Opportunity Map' }]} />

        {/* Hero Header */}
        <div className="mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-parchment-200 border border-ink-200 text-xs font-mono uppercase tracking-widest text-terracotta-700 font-semibold">
            <Mail className="w-3.5 h-3.5 text-terracotta-500" />
            <span>DIRECT ENGAGEMENT INQUIRY</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-ink-900 leading-tight">
            Map an automation opportunity.
          </h1>

          <p className="text-base sm:text-lg text-ink-600 leading-relaxed font-sans max-w-3xl">
            Describe the process, the systems it already touches, and the decision a person must still make. We want to understand the actual workflow before suggesting an automation.
          </p>
        </div>

        {/* Two-Column Grid: Form + Operational Context */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          
          {/* Main Form */}
          <div className="lg:col-span-8">
            <ContactForm />
          </div>

          {/* Sidebar: Operational Context & Address */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* What to Expect */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-ink-200 shadow-sm space-y-4 text-xs text-ink-700">
              <span className="font-mono text-[10px] uppercase tracking-wider text-terracotta-600 font-semibold block">
                How Kestrel Evaluates Inquiries
              </span>
              <h3 className="font-serif text-lg font-semibold text-ink-900">
                What we look for in a process description
              </h3>
              <ul className="space-y-2.5 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-terracotta-500 mt-1.5 shrink-0" />
                  <span><strong>Repetitive Volume:</strong> Clear, high-frequency transactions with predictable document inputs.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-terracotta-500 mt-1.5 shrink-0" />
                  <span><strong>Named Reviewer:</strong> An identified team member accountable for approving drafts.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-terracotta-500 mt-1.5 shrink-0" />
                  <span><strong>Known Exceptions:</strong> Awareness of what currently breaks the flow and where it goes.</span>
                </li>
              </ul>
            </div>

            {/* Strict Operational Boundaries */}
            <div className="bg-parchment-50 rounded-3xl p-6 sm:p-7 border border-ink-200 space-y-3 text-xs text-ink-700">
              <div className="flex items-center gap-2 text-terracotta-700 font-mono text-[11px] font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>ENGAGEMENT BOUNDARIES</span>
              </div>
              <p className="leading-relaxed">
                Kestrel does not offer unpaid audits, and does not commit to answering inside a fixed number of hours. A first conversation is a conversation; a written plan occurs only when both parties agree to that scope.
              </p>
              <p className="leading-relaxed font-medium text-ink-900">
                No software designed by Kestrel will independently disburse funds, execute banking transfers, or close statutory financial records.
              </p>
            </div>

            {/* Legal Operator & Physical Address */}
            <div className="bg-obsidian-900 rounded-3xl p-6 sm:p-7 border border-obsidian-750 text-parchment-200 space-y-3 text-xs">
              <span className="font-mono text-[10px] uppercase tracking-wider text-terracotta-400 font-semibold block">
                Legal Operator &amp; Address
              </span>
              <p className="font-serif text-sm font-semibold text-white">
                Nxtfluencez LLC
              </p>
              <address className="not-italic leading-relaxed font-mono text-[11px] text-ink-400">
                8 The Green<br />
                STE A<br />
                Dover, DE 19901<br />
                United States
              </address>
              <p className="text-[10px] text-ink-500 italic pt-1 border-t border-obsidian-800">
                Company address supplied for the site. Not a visitor office.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
