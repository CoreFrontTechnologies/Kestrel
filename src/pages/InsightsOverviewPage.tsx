import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, FileText, ChevronRight } from 'lucide-react';
import { MetaHead } from '../components/MetaHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CtaBanner } from '../components/CtaBanner';
import { insightsData } from '../data/insightsData';

export const InsightsOverviewPage: React.FC = () => {
  return (
    <div className="py-12 sm:py-16">
      <MetaHead 
        title="Insights — Practical Thinking on Supervised Automation" 
        description="Essays and architectural reflections on human-in-the-loop control, approval gates, exception engineering, and verifiable operational logs." 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Breadcrumbs items={[{ label: 'Insights' }]} />

        {/* Hero Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-parchment-200 border border-ink-200 text-xs font-mono uppercase tracking-widest text-terracotta-700 font-semibold">
            <BookOpen className="w-3.5 h-3.5 text-terracotta-500" />
            <span>EDITORIAL REFLECTIONS</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-ink-900 leading-tight">
            Practical thinking about controlled automation.
          </h1>

          <p className="text-base sm:text-lg text-ink-600 leading-relaxed font-sans">
            Our perspective on systems architecture, accountability gates, and the operational realities behind responsible automation.
          </p>

          <div className="text-xs font-mono text-ink-500">
            2 Architectural Essays &middot; Published for Practitioners
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {insightsData.map((article) => (
            <article 
              key={article.id}
              className="bg-white rounded-3xl p-8 sm:p-10 border border-ink-200 shadow-sm hover:border-terracotta-300 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-ink-500 mb-6">
                  <span className="px-3 py-1 rounded bg-terracotta-50 text-terracotta-700 font-semibold">
                    ESSAY {article.id}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{article.readTime}</span>
                  </div>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-900 mb-4 group-hover:text-terracotta-600 transition-colors leading-snug">
                  {article.title}
                </h2>

                <div className="p-4 rounded-xl bg-parchment-100 border border-ink-150 mb-5 text-xs sm:text-sm font-mono text-terracotta-800 leading-relaxed">
                  "{article.coreMessage}"
                </div>

                <p className="text-sm text-ink-600 leading-relaxed">
                  {article.abstract}
                </p>
              </div>

              <div className="pt-8 mt-8 border-t border-ink-100 flex items-center justify-between">
                <span className="text-xs font-mono text-ink-400">
                  Kestrel Practice Note
                </span>
                <Link
                  to={`/insights/${article.slug}`}
                  className="px-5 py-2.5 rounded-full bg-ink-900 hover:bg-black text-white text-xs font-medium tracking-wide transition-colors inline-flex items-center gap-2 group/btn"
                >
                  <span>Read essay</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <CtaBanner 
          title="Put these architectural principles into practice."
          description="We work with organizations to design hard approval gates, exception queues, and immutable logs into mission-critical workflows."
        />

      </div>
    </div>
  );
};
