import React from 'react';
import { UserCheck, GitFork, FileText, CheckCircle2 } from 'lucide-react';

export const ThreePrinciples: React.FC = () => {
  return (
    <section className="py-20 bg-parchment-200/60 border-y border-ink-200/70 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-14">
          <span className="text-xs font-mono uppercase tracking-widest text-terracotta-600 font-semibold block mb-2">
            CORE OPERATING FOUNDATION
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-ink-900 leading-snug">
            Three principles behind every workflow we design.
          </h2>
          <p className="text-base text-ink-600 mt-3 leading-relaxed">
            Controlled automation is not a matter of software settings; it is an architectural commitment to human accountability and verifiable records.
          </p>
        </div>

        {/* 3 Principles Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Principle 01 */}
          <div className="bg-white rounded-2xl p-8 border border-ink-200 shadow-sm hover:border-terracotta-300 transition-all group flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-2xl font-serif font-bold text-terracotta-500">
                  01
                </span>
                <span className="p-3 rounded-xl bg-terracotta-50 text-terracotta-600 group-hover:scale-105 transition-transform">
                  <UserCheck className="w-5 h-5" />
                </span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-ink-900 mb-3">
                A person decides
              </h3>
              <p className="text-sm text-ink-600 leading-relaxed">
                Approval is a named step, not an implied state. A model does not approve its own draft, and it does not release a payment. A specific, authenticated individual must review the evidence and make the recorded call.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-ink-100 flex items-center gap-2 text-xs font-mono text-terracotta-600">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>No autonomous execution</span>
            </div>
          </div>

          {/* Principle 02 */}
          <div className="bg-white rounded-2xl p-8 border border-ink-200 shadow-sm hover:border-terracotta-300 transition-all group flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-2xl font-serif font-bold text-terracotta-500">
                  02
                </span>
                <span className="p-3 rounded-xl bg-terracotta-50 text-terracotta-600 group-hover:scale-105 transition-transform">
                  <GitFork className="w-5 h-5" />
                </span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-ink-900 mb-3">
                Exceptions are designed
              </h3>
              <p className="text-sm text-ink-600 leading-relaxed">
                Work that fails a check leaves the happy path and goes directly to an assigned owner. It is not forced through to protect a minute count, and it is not silently skipped. Edge cases have an explicit queue and escalation rule.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-ink-100 flex items-center gap-2 text-xs font-mono text-terracotta-600">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Zero unhandled dropouts</span>
            </div>
          </div>

          {/* Principle 03 */}
          <div className="bg-white rounded-2xl p-8 border border-ink-200 shadow-sm hover:border-terracotta-300 transition-all group flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-2xl font-serif font-bold text-terracotta-500">
                  03
                </span>
                <span className="p-3 rounded-xl bg-terracotta-50 text-terracotta-600 group-hover:scale-105 transition-transform">
                  <FileText className="w-5 h-5" />
                </span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-ink-900 mb-3">
                The log is part of the work
              </h3>
              <p className="text-sm text-ink-600 leading-relaxed">
                Who acted, what changed, and what was left for human review are written down in an immutable audit trail. A workflow without that durable record is not finished—it is an operational liability.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-ink-100 flex items-center gap-2 text-xs font-mono text-terracotta-600">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Full decision provenance</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
