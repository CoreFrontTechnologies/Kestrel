import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2, 
  Lock, 
  Layers, 
  ArrowRight,
  UserCheck,
  Compass
} from 'lucide-react';
import { MetaHead } from '../components/MetaHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ThreePrinciples } from '../components/ThreePrinciples';
import { CtaBanner } from '../components/CtaBanner';

export const AboutPage: React.FC = () => {
  return (
    <div className="py-12 sm:py-16">
      <MetaHead 
        title="About Kestrel — Operating Model & Practice Philosophy" 
        description="Kestrel is an AI workflow and finance-operations practice dedicated to controlled automation, human approval gates, exception routes, and immutable audit logs." 
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Breadcrumbs items={[{ label: 'About Kestrel' }]} />

        {/* Hero Header */}
        <div className="mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-parchment-200 border border-ink-200 text-xs font-mono uppercase tracking-widest text-terracotta-700 font-semibold">
            <Building2 className="w-3.5 h-3.5 text-terracotta-500" />
            <span>PRACTICE PHILOSOPHY</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-ink-900 leading-tight">
            About Kestrel.
          </h1>

          <p className="text-base sm:text-lg text-ink-600 leading-relaxed font-sans max-w-3xl">
            A specialized consultancy built around one principle: automation that still stops for a person.
          </p>
        </div>

        {/* Practice Identity & Operating Model */}
        <div className="mb-12 bg-white rounded-3xl p-8 sm:p-12 border border-ink-200 shadow-sm space-y-6">
          <span className="text-xs font-mono uppercase tracking-wider text-terracotta-600 font-semibold block">
            Positioning &amp; Practice Scope
          </span>

          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-900">
            The AI workflow and finance-operations practice described on these pages.
          </h2>

          <div className="text-sm sm:text-base text-ink-700 leading-relaxed space-y-4 font-sans">
            <p>
              Kestrel is the AI workflow and finance-operations practice described across this website.
            </p>
            <p>
              Our work is workflow discovery and mapping, workflow design with approval gates, CRM and email or API integration, document and invoice assistance, procurement and contract routing, and ongoing operational monitoring.
            </p>
            <p className="p-4 rounded-2xl bg-parchment-100 border border-ink-200 font-serif italic text-ink-900 text-base">
              A model may draft a step. A person approves it, an exception has a path, and an audit log records what happened.
            </p>
            <p>
              The work does not include unattended money movement, tax filing, or legal advice.
            </p>
          </div>
        </div>

        {/* Explicit Disclosure & Boundaries Callout */}
        <div className="mb-12 p-8 sm:p-10 rounded-3xl bg-parchment-100 border border-ink-200 space-y-4 text-xs sm:text-sm text-ink-700 leading-relaxed">
          <span className="font-mono text-xs uppercase tracking-wider text-terracotta-700 font-semibold block">
            Verified Information &amp; Editorial Standards
          </span>
          <p>
            These pages do not state a founding year, a headcount, a client roster, or an industry rank. A public domain for this name is not confirmed. No client logos, testimonials, or savings figures are published.
          </p>
          <p>
            We do not fabricate corporate histories, executive headshots, or inflated customer counts. Our credibility rests entirely on the clarity of our methodology, the rigor of our engineering boundaries, and the honesty of our operational models.
          </p>
        </div>

        {/* Legal Operator & Corporate Address */}
        <div className="mb-14 bg-obsidian-900 rounded-3xl p-8 sm:p-10 border border-obsidian-750 text-parchment-100 shadow-lg space-y-6">
          <div className="flex items-center gap-2 text-terracotta-400 font-mono text-xs font-semibold uppercase tracking-wider">
            <Lock className="w-4 h-4" />
            <span>LEGAL OPERATOR &amp; CORPORATE JURISDICTION</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs sm:text-sm text-ink-300">
            <div className="space-y-3">
              <h3 className="font-serif text-xl font-semibold text-white">
                Legal Entity
              </h3>
              <p className="leading-relaxed">
                Kestrel is a commercial brand of <strong>Nxtfluencez LLC</strong>, a limited liability company registered in Delaware, United States.
              </p>
              <div className="p-3 rounded-xl bg-obsidian-850 border border-obsidian-800 text-[11px] font-mono text-ink-400">
                Registered Jurisdiction: State of Delaware, USA
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-serif text-xl font-semibold text-white flex items-center gap-2">
                <MapPin className="w-4 h-4 text-terracotta-400" />
                <span>Company Address</span>
              </h3>
              <address className="not-italic leading-relaxed font-mono text-xs text-parchment-200">
                8 The Green<br />
                STE A<br />
                Dover, DE 19901<br />
                United States
              </address>
              <p className="text-[11px] font-mono text-ink-500 italic pt-1">
                Company address supplied for the site. It is not a visitor office, and visitors cannot walk in.
              </p>
            </div>
          </div>
        </div>

        {/* Operating Principles */}
        <ThreePrinciples />

        <CtaBanner 
          title="Start with the process, not the tool."
          description="Contact Kestrel to discuss how supervised workflows can bring order, human control, and verifiable auditability to your finance operations."
        />

      </div>
    </div>
  );
};
