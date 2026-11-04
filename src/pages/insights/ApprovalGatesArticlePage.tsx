import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight, ArrowLeft, ShieldAlert, CheckCircle2, Lock, FileText } from 'lucide-react';
import { MetaHead } from '../../components/MetaHead';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { CtaBanner } from '../../components/CtaBanner';
import { insightsData } from '../../data/insightsData';

export const ApprovalGatesArticlePage: React.FC = () => {
  const article = insightsData[0]; // "An approval gate has to stop the workflow"

  return (
    <article className="py-12 sm:py-16">
      <MetaHead 
        title="An approval gate has to stop the workflow — Kestrel Insights" 
        description="If a person is supposed to decide, the flow has to wait and the log has to record the decision. An in-depth analysis of true approval gates versus passive notifications." 
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Breadcrumbs 
          items={[
            { label: 'Insights', path: '/insights' },
            { label: 'An approval gate has to stop the workflow' }
          ]} 
        />

        {/* Article Header */}
        <header className="mb-12 space-y-5">
          <div className="flex items-center gap-3 text-xs font-mono text-ink-500">
            <span className="px-2.5 py-1 rounded bg-terracotta-50 text-terracotta-700 font-semibold border border-terracotta-200">
              ESSAY 01
            </span>
            <span>&middot;</span>
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>{article.readTime}</span>
            </div>
            <span>&middot;</span>
            <span>Architecture &amp; Controls</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-ink-900 leading-tight">
            {article.title}
          </h1>

          <div className="p-4 sm:p-5 rounded-2xl bg-parchment-200/80 border border-ink-200 text-sm sm:text-base font-serif italic text-terracotta-900 leading-relaxed">
            "{article.coreMessage}"
          </div>
        </header>

        {/* Editorial Body Content */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-ink-200 shadow-sm space-y-8 text-ink-800 text-sm sm:text-base leading-relaxed font-sans">
          
          <div className="text-base sm:text-lg font-serif text-ink-900 leading-relaxed font-normal border-b border-ink-100 pb-6">
            {article.abstract}
          </div>

          <div className="space-y-6">
            {article.paragraphs.map((p, idx) => (
              <p key={idx} className="leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          {/* Key Architectural Takeaways Box */}
          <div className="p-6 rounded-2xl bg-parchment-100 border border-ink-200 space-y-4">
            <span className="font-mono text-xs uppercase tracking-wider text-terracotta-700 font-semibold block">
              Architectural Checklist for True Approval Gates
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-ink-800 font-sans">
              <div className="p-3 bg-white rounded-xl border border-ink-150 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0 mt-0.5" />
                <span>Hard halt state (PENDING_APPROVAL) blocking write calls.</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-ink-150 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0 mt-0.5" />
                <span>Specific named human reviewer credential required.</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-ink-150 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0 mt-0.5" />
                <span>Zero auto-advance timeouts; unhandled gates escalate to owners.</span>
              </div>
              <div className="p-3 bg-white rounded-xl border border-ink-150 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0 mt-0.5" />
                <span>Immutable audit trail written at the millisecond of approval.</span>
              </div>
            </div>
          </div>

        </div>

        {/* Navigation to next article */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-ink-200">
          <Link
            to="/insights"
            className="text-xs font-semibold text-ink-600 hover:text-ink-900 inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Insights</span>
          </Link>

          <Link
            to="/insights/write-the-exceptions-before-you-time-the-happy-path"
            className="text-xs font-semibold text-terracotta-600 hover:text-terracotta-700 inline-flex items-center gap-1.5"
          >
            <span>Next Essay: Write the exceptions before you time the happy path</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <CtaBanner 
          title="Design accountable approval gates into your workflows."
          description="Speak with Kestrel about mapping your critical approval points and implementing tamper-evident decision logs."
        />

      </div>
    </article>
  );
};
