import React from 'react';
import { Landmark, Briefcase, UserCheck, Scale, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const AudienceGrid: React.FC = () => {
  const audiences = [
    {
      title: 'Controllers and finance managers',
      role: 'Finance Operations',
      icon: Landmark,
      description: 'Invoice intake, matching, and reconciliation sit with a small team. You want a drafted path that still stops for a named reviewer before a record is treated as final.',
      quote: 'We want drafting assistance, but no computer should ever touch banking or commit to the ledger without our sign-off.',
      targetPath: '/industries#finance-teams'
    },
    {
      title: 'Operations managers',
      role: 'Cross-System Workflows',
      icon: Briefcase,
      description: 'Work stalls in the copy between email, a CRM, and a spreadsheet. The useful project writes that path down, including the cases that should leave it.',
      quote: 'The problem is never the clean records; it is the messy exceptions that sit unassigned in an inbox.',
      targetPath: '/industries#sales-operations'
    },
    {
      title: 'Founders covering finance themselves',
      role: 'Growing Companies',
      icon: UserCheck,
      description: 'The same person chases documents, approves them, and records the result. The work separates those steps without pretending the company has a back office it does not have.',
      quote: 'We do not have a 10-person finance team. We need structured approval gates that keep us compliant without added overhead.',
      targetPath: '/approach'
    },
    {
      title: 'Procurement partners',
      role: 'Vendor Governance',
      icon: Scale,
      description: 'Vendor requests and contracts need an owner, a stop rule, and a record of who decided. A queue with no log is not a control.',
      quote: 'A ticket queue where anyone can mark "done" is not an internal control. We need named owners and immutable logs.',
      targetPath: '/industries#procurement-teams'
    }
  ];

  return (
    <section className="py-20 bg-parchment-100 border-t border-ink-200/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <span className="text-xs font-mono uppercase tracking-widest text-terracotta-600 font-semibold block mb-2">
            DESIGNED FOR ACCOUNTABLE OPERATORS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink-900 leading-snug">
            Built around the people responsible for the work.
          </h2>
          <p className="text-base text-ink-600 mt-3 leading-relaxed">
            We partner with operational leaders who know that genuine efficiency requires disciplined boundaries, not unchecked software permissions.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {audiences.map((aud, idx) => {
            const Icon = aud.icon;
            return (
              <div 
                key={idx}
                className="bg-white rounded-2xl p-8 border border-ink-200 shadow-sm hover:border-terracotta-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-xs font-mono uppercase tracking-wider text-terracotta-600 font-medium px-2.5 py-1 rounded bg-terracotta-50">
                      {aud.role}
                    </span>
                    <span className="p-2.5 rounded-xl bg-parchment-200 text-ink-700">
                      <Icon className="w-5 h-5" />
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-semibold text-ink-900 mb-3">
                    {aud.title}
                  </h3>
                  
                  <p className="text-sm text-ink-700 leading-relaxed mb-6 font-normal">
                    {aud.description}
                  </p>

                  <div className="p-4 rounded-xl bg-parchment-100 border border-ink-200/70 text-xs italic text-ink-600 font-serif leading-relaxed">
                    "{aud.quote}"
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-ink-100">
                  <Link 
                    to={aud.targetPath} 
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta-600 hover:text-terracotta-700 group"
                  >
                    <span>Read relevant use case</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
