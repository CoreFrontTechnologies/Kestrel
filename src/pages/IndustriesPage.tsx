import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Building2, 
  Briefcase, 
  TrendingUp, 
  Scale, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle,
  ArrowRight,
  Clock,
  Lock,
  UserCheck
} from 'lucide-react';
import { MetaHead } from '../components/MetaHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CtaBanner } from '../components/CtaBanner';
import { useCasesData } from '../data/useCasesData';

export const IndustriesPage: React.FC = () => {
  return (
    <div className="py-12 sm:py-16">
      <MetaHead 
        title="Industries & Use Cases — Supervised AI Workflows" 
        description="Target operating domains for Kestrel: in-house finance teams, professional services, sales operations, and procurement. Supervised AI workflows designed for human oversight." 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Breadcrumbs items={[{ label: 'Industries & Use Cases' }]} />

        {/* Hero Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-parchment-200 border border-ink-200 text-xs font-mono uppercase tracking-widest text-terracotta-700 font-semibold">
            <Building2 className="w-3.5 h-3.5 text-terracotta-500" />
            <span>OPERATIONAL SCENARIOS</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-ink-900 leading-tight">
            Where supervised workflows make sense.
          </h1>

          <p className="text-base sm:text-lg text-ink-600 leading-relaxed font-sans">
            These are operational situations our service offering is specifically engineered to address. They describe the problems we solve and the boundaries we enforce—not a claim of completed client projects or established industry tenure.
          </p>

          <div className="p-4 rounded-2xl bg-amber-50/80 border border-amber-200 text-xs text-amber-900 flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <strong className="font-semibold block font-mono text-[11px] uppercase text-amber-950 mb-0.5">
                Target Use-Case Notice
              </strong>
              Kestrel presents these scenarios as architectural solutions for specific business workflows. Kestrel does not provide accounting, statutory tax advice, or legal practice services.
            </div>
          </div>
        </div>

        {/* The 4 Use Cases Sections */}
        <div className="space-y-16 mb-20">
          {useCasesData.map((useCase, idx) => (
            <div 
              key={useCase.id}
              id={useCase.id}
              className="bg-white rounded-3xl p-8 sm:p-12 border border-ink-200 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
            >
              {/* Left Column: Context & The Challenge */}
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono text-terracotta-600 font-semibold">
                  <span className="px-2.5 py-1 rounded bg-terracotta-50 border border-terracotta-200">
                    USE CASE 0{idx + 1}
                  </span>
                  <span className="text-ink-500 uppercase">{useCase.targetAudience}</span>
                </div>

                <h2 className="font-serif text-3xl font-semibold text-ink-900">
                  {useCase.title}
                </h2>

                <div className="p-4 rounded-2xl bg-parchment-100 border border-ink-200/80 text-xs sm:text-sm text-ink-700 space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-ink-500 font-semibold block">
                    The Operational Friction
                  </span>
                  <p className="leading-relaxed">
                    {useCase.challenge}
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-terracotta-600 hover:text-terracotta-700 font-mono tracking-wide uppercase"
                  >
                    <span>Map this scenario for your organization</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Workflow Design & Strict Operational Boundary */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Workflow Architecture Card */}
                <div className="bg-parchment-50 rounded-2xl p-6 sm:p-7 border border-ink-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono uppercase tracking-wider text-ink-500 font-semibold">
                      Supervised Architecture
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-terracotta-100 text-terracotta-800">
                      HUMAN APPROVAL REQUIRED
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-800 leading-relaxed font-sans">
                    {useCase.workflowDesign}
                  </p>
                </div>

                {/* Hard Boundary Card */}
                <div className="bg-obsidian-900 rounded-2xl p-6 sm:p-7 border border-obsidian-750 text-parchment-200 space-y-2">
                  <div className="flex items-center gap-2 text-terracotta-400 font-mono text-xs font-semibold">
                    <Lock className="w-3.5 h-3.5" />
                    <span>EXPLICIT OPERATIONAL BOUNDARY</span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-300 leading-relaxed font-sans">
                    {useCase.boundaryRule}
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>

        <CtaBanner 
          title="Review how your team's workflow compares."
          description="We work with operators to write down the real sequence, identify the approval gates, and build exception handling before any tool is selected."
        />

      </div>
    </div>
  );
};
