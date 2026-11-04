import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ShieldCheck, 
  GitBranch, 
  FileCheck2, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  ExternalLink,
  ChevronRight,
  Layers,
  Sparkles
} from 'lucide-react';
import { MetaHead } from '../components/MetaHead';
import { SupervisedWorkflowHero } from '../components/SupervisedWorkflowHero';
import { ThreePrinciples } from '../components/ThreePrinciples';
import { FourStageApproach } from '../components/FourStageApproach';
import { AudienceGrid } from '../components/AudienceGrid';
import { InteractiveInvoiceCalculator } from '../components/InteractiveInvoiceCalculator';
import { CtaBanner } from '../components/CtaBanner';
import { servicesData } from '../data/servicesData';
import { insightsData } from '../data/insightsData';

export const HomePage: React.FC = () => {
  return (
    <div className="space-y-0">
      <MetaHead 
        title="Kestrel — Automation that still stops for a person" 
        description="Kestrel helps teams map repetitive finance and operations work, then design workflows a model may draft and a person must approve. Exception paths and audit logs included." 
      />

      {/* SECTION 1: Premium Split-Screen Hero */}
      <section className="relative pt-8 pb-20 lg:pt-14 lg:pb-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            
            {/* Left Side: Typography & CTAs */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Eyebrow */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-parchment-200 border border-ink-200/80 text-[11px] font-mono tracking-widest uppercase text-terracotta-700 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-terracotta-500" />
                <span>AI WORKFLOW &amp; FINANCE OPERATIONS</span>
              </div>

              {/* Main Headline */}
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-tight text-ink-900 leading-[1.12]">
                Automation that still stops for a person.
              </h1>

              {/* Supporting Copy */}
              <p className="text-base sm:text-lg text-ink-600 leading-relaxed font-sans max-w-xl">
                Kestrel helps teams map repetitive finance and operations work, then design workflows a model may draft and a person must approve. Exception paths and audit logs are part of the design.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
                <Link
                  to="/contact"
                  className="px-6 py-3.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white text-sm font-medium tracking-wide shadow-sm hover:shadow transition-all inline-flex items-center justify-center gap-2 group"
                >
                  <span>Map an automation opportunity</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>

                <Link
                  to="/work"
                  className="px-6 py-3.5 rounded-full bg-white/90 hover:bg-white border border-ink-200 text-ink-800 text-sm font-medium transition-all inline-flex items-center justify-center gap-2 shadow-xs"
                >
                  <span>See an illustrative scenario</span>
                  <span className="text-[10px] font-mono text-ink-500 px-1.5 py-0.5 rounded bg-parchment-100">Fictional model</span>
                </Link>
              </div>

              {/* Trust & Boundary Indicators */}
              <div className="pt-4 border-t border-ink-200/60 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-ink-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-terracotta-600 shrink-0" />
                  <span>No unattended money movement</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-terracotta-600 shrink-0" />
                  <span>Explicit exception routing</span>
                </div>
              </div>

            </div>

            {/* Right Side: Signature Supervised Workflow Illustration */}
            <div className="lg:col-span-6">
              <SupervisedWorkflowHero />
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: Strong Positioning Statement */}
      <section className="py-20 bg-white border-y border-ink-200/70 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-5">
              <span className="text-xs font-mono uppercase tracking-widest text-terracotta-600 font-semibold block mb-2">
                THE REALITY OF UNCONTROLLED TOOLS
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink-900 leading-snug">
                Automation is only useful when the decision remains accountable.
              </h2>
            </div>

            <div className="lg:col-span-7 bg-parchment-100 rounded-3xl p-8 sm:p-10 border border-ink-200 space-y-5 text-sm sm:text-base text-ink-700 leading-relaxed font-sans">
              <p>
                Teams add tools and still maintain an inbox for invoices, vendor requests, contracts, and operational questions that the automation cannot finish.
              </p>
              <p className="border-l-2 border-terracotta-500 pl-4 text-ink-900 font-medium">
                That side channel often has no clear owner, no exception rule, and no record of who last approved something.
              </p>
              <p>
                Kestrel maps the real process, designs the decision points, and gives exceptions and records a defined place in the workflow.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 3: Who Kestrel Works With */}
      <AudienceGrid />

      {/* SECTION 4: Services Overview */}
      <section className="py-20 bg-white border-b border-ink-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-terracotta-600 font-semibold block mb-2">
                OUR PRACTICES
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink-900 leading-snug">
                Design the workflow before choosing the automation.
              </h2>
              <p className="text-base text-ink-600 mt-3 leading-relaxed">
                Six specialized service areas focused on clarity, boundaries, and responsible execution across finance and operations.
              </p>
            </div>
            <div>
              <Link 
                to="/services"
                className="inline-flex items-center gap-2 text-xs font-semibold text-terracotta-600 hover:text-terracotta-700 font-mono tracking-wide uppercase"
              >
                <span>View all 6 services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesData.map((service, index) => (
              <div 
                key={service.id}
                className="rounded-2xl p-7 border border-ink-200 bg-parchment-50/70 hover:bg-white hover:border-terracotta-300 transition-all shadow-xs flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs font-bold text-terracotta-600 bg-terracotta-50 px-2 py-0.5 rounded border border-terracotta-200">
                      0{index + 1}
                    </span>
                    <span className="text-[11px] font-mono text-ink-400">
                      SERVICE SPEC
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-ink-900 mb-2 group-hover:text-terracotta-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs text-ink-600 leading-relaxed mb-4">
                    {service.shortDescription}
                  </p>

                  <div className="p-3 rounded-xl bg-white border border-ink-100 text-xs text-ink-700 space-y-1 mb-4">
                    <span className="text-[10px] uppercase font-mono tracking-wider text-ink-400 block font-semibold">
                      The Operational Problem
                    </span>
                    <p className="line-clamp-2 leading-relaxed">
                      {service.problem}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-ink-100 flex items-center justify-between">
                  <span className="text-[11px] text-ink-500 font-mono">
                    {service.scopeDeliverables.length} Key Deliverables
                  </span>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-xs font-semibold text-terracotta-600 hover:text-terracotta-700 inline-flex items-center gap-1 group/link"
                  >
                    <span>Inspect</span>
                    <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 5: The Kestrel Method */}
      <FourStageApproach />

      {/* SECTION 6: Three Operating Principles */}
      <ThreePrinciples />

      {/* SECTION 7: Industries and Use Cases Teaser */}
      <section className="py-20 bg-parchment-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-terracotta-600 font-semibold block mb-2">
              TARGET ENVIRONMENTS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink-900 leading-snug">
              Where supervised workflows make sense.
            </h2>
            <p className="text-sm sm:text-base text-ink-600 mt-2 leading-relaxed">
              These are situations our offerings are specifically designed for—not claims of completed projects in every industry.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-ink-200 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono uppercase text-terracotta-600 font-medium">Domain 01</span>
                <h3 className="font-serif text-lg font-semibold text-ink-900 mt-1 mb-2">In-house finance teams</h3>
                <p className="text-xs text-ink-600 leading-relaxed">
                  Invoice intake, matching, and reconciliation assistance where a person still accepts the result. Operations support, not an accounting or tax practice.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-ink-100 text-[11px] font-mono text-ink-500">
                No unattended payments
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-ink-200 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono uppercase text-terracotta-600 font-medium">Domain 02</span>
                <h3 className="font-serif text-lg font-semibold text-ink-900 mt-1 mb-2">Professional services</h3>
                <p className="text-xs text-ink-600 leading-relaxed">
                  Recurring billing documents and client paperwork that need a route, a reviewer, and a record. The firm remains responsible for the bill.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-ink-100 text-[11px] font-mono text-ink-500">
                Document packaging only
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-ink-200 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono uppercase text-terracotta-600 font-medium">Domain 03</span>
                <h3 className="font-serif text-lg font-semibold text-ink-900 mt-1 mb-2">Sales &amp; account ops</h3>
                <p className="text-xs text-ink-600 leading-relaxed">
                  CRM and email handoffs where a change is proposed into the system of record and a person confirms it before it is treated as final.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-ink-100 text-[11px] font-mono text-ink-500">
                Staged diff confirmations
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-ink-200 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono uppercase text-terracotta-600 font-medium">Domain 04</span>
                <h3 className="font-serif text-lg font-semibold text-ink-900 mt-1 mb-2">Procurement teams</h3>
                <p className="text-xs text-ink-600 leading-relaxed">
                  Vendor requests and contracts that need an approver, a stop rule, and a decision log. Legal review stays with client-named counsel.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-ink-100 text-[11px] font-mono text-ink-500">
                No legal advice
              </div>
            </div>
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/industries"
              className="inline-flex items-center gap-2 text-xs font-semibold text-terracotta-600 hover:text-terracotta-700 font-mono tracking-wide uppercase"
            >
              <span>Explore full industry use-case architectures</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* SECTION 8: Illustrative Work Model */}
      <section className="py-20 bg-white border-y border-ink-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-xs font-mono mb-3">
              <AlertCircle className="w-3.5 h-3.5 text-amber-700" />
              <span>THEORETICAL ARITHMETIC DEMO</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink-900 leading-snug">
              See how a supervised workflow can be structured.
            </h2>
            <p className="text-sm sm:text-base text-ink-600 mt-2 leading-relaxed">
              This example demonstrates how a human approval gate, an exception route, and an audit log can be included in a workflow model. It is not an achieved client saving or a guarantee.
            </p>
          </div>

          <InteractiveInvoiceCalculator compact={true} />

          <div className="mt-8 text-center">
            <Link
              to="/work"
              className="px-6 py-3 rounded-full bg-ink-900 hover:bg-black text-white text-xs font-medium tracking-wide transition-all inline-flex items-center gap-2"
            >
              <span>Explore the complete illustrative scenario and evidence criteria</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </section>

      {/* SECTION 9: Insights */}
      <section className="py-20 bg-parchment-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-widest text-terracotta-600 font-semibold block mb-2">
                PRACTICAL ESSAYS
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink-900 leading-snug">
                Practical thinking about controlled automation.
              </h2>
              <p className="text-sm sm:text-base text-ink-600 mt-2 leading-relaxed">
                Straightforward essays addressing the reality of approval mechanics, exceptions, and operational hygiene.
              </p>
            </div>
            <div>
              <Link 
                to="/insights"
                className="inline-flex items-center gap-2 text-xs font-semibold text-terracotta-600 hover:text-terracotta-700 font-mono tracking-wide uppercase"
              >
                <span>Browse Insights</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {insightsData.map((article) => (
              <article 
                key={article.id}
                className="bg-white rounded-3xl p-8 sm:p-9 border border-ink-200 shadow-xs hover:border-terracotta-300 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-ink-500 mb-4">
                    <span className="px-2.5 py-1 rounded bg-parchment-100 text-terracotta-700 font-semibold">
                      ESSAY {article.id}
                    </span>
                    <span>{article.readTime}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-ink-900 mb-3 group-hover:text-terracotta-600 transition-colors leading-snug">
                    {article.title}
                  </h3>

                  <p className="text-xs sm:text-sm font-mono text-terracotta-700 mb-4 font-medium">
                    "{article.coreMessage}"
                  </p>

                  <p className="text-xs sm:text-sm text-ink-600 leading-relaxed line-clamp-3">
                    {article.abstract}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-ink-100 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-ink-400">
                    Kestrel Editorial
                  </span>
                  <Link
                    to={`/insights/${article.slug}`}
                    className="text-xs font-semibold text-terracotta-600 hover:text-terracotta-700 inline-flex items-center gap-1.5"
                  >
                    <span>Read complete essay</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 10: Final CTA */}
      <CtaBanner />

    </div>
  );
};
