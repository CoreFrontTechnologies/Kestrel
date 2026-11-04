import React from 'react';
import { MapPin, ShieldAlert, GitCommit, ScrollText, CheckCircle2 } from 'lucide-react';

export const FourStageApproach: React.FC = () => {
  const stages = [
    {
      num: '01',
      title: 'Map the real path',
      tagline: 'Interviews & current-state map',
      icon: MapPin,
      summary: 'Interviews and a current-state map, including the work that never makes it onto the happy path. We document every shadow spreadsheet, inbox side-channel, and undocumented handoff before touching any tool.',
      deliverables: ['Current-state map', 'Exception register', 'Handoff matrix']
    },
    {
      num: '02',
      title: 'Place the gates',
      tagline: 'Approval boundaries & audit log',
      icon: ShieldAlert,
      summary: 'Decide what a model may draft, what a person must approve, and which cases leave the path. The immutable audit log is specified here, along with designated human reviewer identities and escalation paths.',
      deliverables: ['Approval gate rules', 'Audit log schema', 'Exception queue owner']
    },
    {
      num: '03',
      title: 'Connect only what was agreed',
      tagline: 'Least-privilege & test records',
      icon: GitCommit,
      summary: 'Integrations follow the field map. One test record comes before any wider use, and a failed call becomes an exception rather than a silent skip. Systems connect under strictly audited read/write permissions.',
      deliverables: ['Permission boundaries', 'Failure circuit breaker', 'Single-record test log']
    },
    {
      num: '04',
      title: 'Keep the log and the exceptions',
      tagline: 'Supervised operational hygiene',
      icon: ScrollText,
      summary: 'After the flow is in use, the review asks whether the gates, the exception owner, and the log still match the design. Rule changes are version-controlled and documented with historical rationale.',
      deliverables: ['Queue health monitoring', 'Rule change log', 'Quarterly control audit']
    }
  ];

  return (
    <section className="py-20 bg-parchment-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-terracotta-600 font-semibold block mb-2">
            THE KESTREL METHODOLOGY
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink-900 leading-snug">
            Map the work. Name the decision-maker. Keep the record.
          </h2>
          <p className="text-base text-ink-600 mt-3 leading-relaxed">
            Our disciplined four-stage engineering sequence ensures every workflow is bounded by human authority, documented exceptions, and cryptographic decision records.
          </p>
        </div>

        {/* 4-Stage Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stages.map((stage) => {
            const Icon = stage.icon;
            return (
              <div 
                key={stage.num}
                className="bg-white rounded-2xl p-7 border border-ink-200 shadow-sm hover:border-terracotta-400 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-sm font-bold text-terracotta-600 px-2.5 py-1 rounded bg-terracotta-50 border border-terracotta-200">
                      STAGE {stage.num}
                    </span>
                    <span className="p-2.5 rounded-xl bg-parchment-200/80 text-ink-700 group-hover:bg-terracotta-50 group-hover:text-terracotta-600 transition-colors">
                      <Icon className="w-5 h-5" />
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-ink-900 mb-1">
                    {stage.title}
                  </h3>
                  <span className="text-xs font-mono text-ink-500 block mb-3">
                    {stage.tagline}
                  </span>
                  
                  <p className="text-xs text-ink-600 leading-relaxed">
                    {stage.summary}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-ink-100 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-ink-400 font-semibold block">
                    Key Outputs
                  </span>
                  {stage.deliverables.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-xs text-ink-700">
                      <CheckCircle2 className="w-3 h-3 text-terracotta-500 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
