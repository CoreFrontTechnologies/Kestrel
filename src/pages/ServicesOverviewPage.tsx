import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, CheckCircle2, ShieldCheck, Layers, FileCode, GitFork, UserCheck } from 'lucide-react';
import { MetaHead } from '../components/MetaHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CtaBanner } from '../components/CtaBanner';
import { servicesData } from '../data/servicesData';

export const ServicesOverviewPage: React.FC = () => {
  return (
    <div className="py-12 sm:py-16">
      <MetaHead 
        title="Services Overview — Supervised AI Workflows" 
        description="Explore Kestrel's six core practices: workflow discovery, AI workflow design with approval gates, least-privilege integrations, document intake, procurement routing, and exception monitoring." 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Breadcrumbs items={[{ label: 'Services' }]} />

        {/* Hero Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-parchment-200 border border-ink-200 text-xs font-mono uppercase tracking-widest text-terracotta-700 font-semibold">
            <Layers className="w-3.5 h-3.5 text-terracotta-500" />
            <span>SPECIALIZED PRACTICES</span>
          </div>
          
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-ink-900 leading-tight">
            Design the workflow before choosing the automation.
          </h1>

          <p className="text-base sm:text-lg text-ink-600 leading-relaxed font-sans">
            Every engagement begins by understanding the real path of the work. We identify where a model can safely assist with drafting, establish strict human approval gates, map exception queues, and specify immutable audit records.
          </p>

          <div className="pt-2 flex items-center gap-3 text-xs font-mono text-ink-500">
            <span>6 Dedicated Service Modules</span>
            <span>&bull;</span>
            <span>Zero Unattended Money Movement</span>
          </div>
        </div>

        {/* Services List Grid */}
        <div className="space-y-12 mb-20">
          {servicesData.map((service, idx) => (
            <div 
              key={service.id} 
              id={service.slug}
              className="bg-white rounded-3xl p-8 sm:p-10 border border-ink-200 shadow-sm hover:border-terracotta-300 transition-all grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left Column: Number, Title, Overview */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold text-terracotta-600 px-2.5 py-1 rounded bg-terracotta-50 border border-terracotta-200">
                    PRACTICE {service.id}
                  </span>
                  <span className="text-xs font-mono text-ink-400">SPECIFICATION</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-900 leading-snug">
                  {service.title}
                </h2>

                <p className="text-sm font-medium text-terracotta-800 leading-relaxed">
                  {service.shortDescription}
                </p>

                <div className="p-4 rounded-2xl bg-parchment-100 border border-ink-200/80 text-xs text-ink-700 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-ink-500 font-semibold block">
                    The Operational Problem
                  </span>
                  <p className="leading-relaxed">
                    {service.problem}
                  </p>
                </div>

                <div className="pt-3">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink-900 hover:bg-black text-white text-xs font-medium tracking-wide transition-colors group"
                  >
                    <span>Read dedicated practice specification</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Work Involved & Scope Boundaries */}
              <div className="lg:col-span-7 bg-parchment-50 rounded-2xl p-6 sm:p-7 border border-ink-150 space-y-6">
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-ink-500 font-semibold mb-3">
                    What The Work Can Include
                  </h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-ink-700">
                    {service.workInvolved.slice(0, 4).map((item, iIdx) => (
                      <li key={iIdx} className="flex items-start gap-2 bg-white p-2.5 rounded-xl border border-ink-100">
                        <CheckCircle2 className="w-3.5 h-3.5 text-terracotta-500 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-ink-200/60 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-ink-500 font-semibold block mb-1">
                      Deliverables Provided
                    </span>
                    <p className="text-ink-600 line-clamp-2">
                      {service.scopeDeliverables.map(d => d.split(':')[0]).join(' &middot; ')}
                    </p>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-red-700 font-semibold block mb-1">
                      Strictly Outside Scope
                    </span>
                    <p className="text-ink-600 line-clamp-2">
                      {service.outsideScope[0]}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-ink-200/60 text-[11px] font-mono text-ink-500">
                  <span className="text-ink-700 font-sans font-medium">How progress is evaluated: </span>
                  {service.howJudged}
                </div>
              </div>
            </div>
          ))}
        </div>

        <CtaBanner 
          title="Map an automation opportunity with Kestrel."
          description="Tell us about the process, the systems currently involved, and the human sign-off you must preserve."
        />

      </div>
    </div>
  );
};
