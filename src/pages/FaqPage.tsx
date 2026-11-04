import React from 'react';
import { HelpCircle } from 'lucide-react';
import { MetaHead } from '../components/MetaHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FAQAccordion } from '../components/FAQAccordion';
import { CtaBanner } from '../components/CtaBanner';

export const FaqPage: React.FC = () => {
  return (
    <div className="py-12 sm:py-16">
      <MetaHead 
        title="Frequently Asked Questions — Kestrel" 
        description="Clear, direct answers regarding Kestrel's practice scope, money movement boundaries, engagement terms, and legal operator information." 
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Breadcrumbs items={[{ label: 'Frequently Asked Questions' }]} />

        {/* Hero Header */}
        <div className="mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-parchment-200 border border-ink-200 text-xs font-mono uppercase tracking-widest text-terracotta-700 font-semibold">
            <HelpCircle className="w-3.5 h-3.5 text-terracotta-500" />
            <span>OPERATIONAL TRANSPARENCY</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-ink-900 leading-tight">
            Frequently Asked Questions.
          </h1>

          <p className="text-base sm:text-lg text-ink-600 leading-relaxed font-sans">
            Direct, factual answers concerning our operational model, service boundaries, and commercial terms.
          </p>
        </div>

        {/* The FAQ Accordions */}
        <div className="mb-16">
          <FAQAccordion />
        </div>

        <CtaBanner 
          title="Have a process question not covered here?"
          description="Use our contact page to outline your process, current tools, and the human decisions you need to retain."
        />

      </div>
    </div>
  );
};
