import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';

interface CtaBannerProps {
  title?: string;
  description?: string;
}

export const CtaBanner: React.FC<CtaBannerProps> = ({
  title = "Start with the process, not the tool.",
  description = "Describe the process, the systems it already touches, and the decision a person must still make. We want to understand the actual workflow before suggesting an automation."
}) => {
  return (
    <section className="py-20 bg-parchment-200/50 border-t border-ink-200/70 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-terracotta-50 border border-terracotta-200 text-terracotta-700 text-xs font-mono uppercase tracking-wider mb-6">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>RESPONSIBLE IMPLEMENTATION</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-ink-900 leading-tight mb-4 max-w-3xl mx-auto">
          {title}
        </h2>

        <p className="text-base sm:text-lg text-ink-600 max-w-2xl mx-auto mb-9 leading-relaxed">
          {description}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/contact"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white text-sm font-medium tracking-wide shadow-sm hover:shadow transition-all inline-flex items-center justify-center gap-2 group"
          >
            <span>Map an automation opportunity</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <Link
            to="/services"
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-white/90 hover:bg-white border border-ink-200 text-ink-800 text-sm font-medium transition-all inline-flex items-center justify-center"
          >
            Explore our services
          </Link>
        </div>

      </div>
    </section>
  );
};
