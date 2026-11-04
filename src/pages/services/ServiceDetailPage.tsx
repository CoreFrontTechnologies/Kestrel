import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { 
  ArrowRight, 
  CheckCircle2, 
  XCircle, 
  ShieldCheck, 
  AlertTriangle, 
  Layers, 
  FileCheck2, 
  Clock, 
  FileText,
  UserCheck
} from 'lucide-react';
import { MetaHead } from '../../components/MetaHead';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { CtaBanner } from '../../components/CtaBanner';
import { servicesData } from '../../data/servicesData';
import { ServiceItem } from '../../types';

interface ServiceDetailPageProps {
  serviceSlug?: string;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ serviceSlug }) => {
  const params = useParams<{ slug?: string }>();
  const activeSlug = serviceSlug || params.slug;
  const service = servicesData.find(s => s.slug === activeSlug) || servicesData[0];

  const relatedServices = servicesData.filter(s => service.relatedServiceSlugs.includes(s.slug));

  return (
    <div className="py-12 sm:py-16">
      <MetaHead 
        title={`${service.title} — Kestrel Practice Specification`} 
        description={service.shortDescription} 
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Breadcrumbs 
          items={[
            { label: 'Services', path: '/services' },
            { label: service.title }
          ]} 
        />

        {/* Practice Hero */}
        <div className="mb-14 space-y-4">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-terracotta-600 px-3 py-1 rounded-full bg-terracotta-50 border border-terracotta-200">
              PRACTICE SPECIFICATION {service.id}
            </span>
            <span className="text-xs font-mono text-ink-500">
              OPERATIONAL BLUEPRINT
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-ink-900 leading-tight">
            {service.title}
          </h1>

          <p className="text-lg sm:text-xl text-terracotta-800 font-serif italic max-w-3xl leading-relaxed">
            "{service.shortDescription}"
          </p>
        </div>

        {/* The Operational Problem */}
        <div className="mb-12 bg-white rounded-3xl p-8 sm:p-10 border border-ink-200 shadow-sm space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-terracotta-600 font-semibold block">
            The Operational Challenge
          </span>
          <h2 className="font-serif text-2xl font-semibold text-ink-900">
            Why ordinary automation breaks here
          </h2>
          <p className="text-sm sm:text-base text-ink-700 leading-relaxed font-sans">
            {service.problem}
          </p>
        </div>

        {/* Scope of Work: What Kestrel Does & Engagement Inclusions */}
        <div className="mb-12 bg-parchment-50 rounded-3xl p-8 sm:p-10 border border-ink-200 space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-ink-500 font-semibold block mb-2">
              Scope of Engagement
            </span>
            <h2 className="font-serif text-2xl font-semibold text-ink-900">
              What the work includes
            </h2>
            <p className="text-xs sm:text-sm text-ink-600 mt-1">
              Detailed activities conducted during this practice phase.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.workInvolved.map((item, idx) => (
              <div key={idx} className="bg-white p-4 rounded-2xl border border-ink-150 flex items-start gap-3 shadow-xs">
                <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-ink-800 leading-relaxed">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Deliverables Provided vs Outside Scope */}
        <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Deliverables */}
          <div className="bg-white rounded-3xl p-8 border border-ink-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-ink-900 font-serif text-xl font-semibold">
              <FileCheck2 className="w-5 h-5 text-terracotta-600" />
              <h3>Client Deliverables</h3>
            </div>
            <p className="text-xs text-ink-500">
              Specific artifacts and operational blueprints produced during agreed scope.
            </p>
            <ul className="space-y-3 pt-2 text-xs sm:text-sm text-ink-700">
              {service.scopeDeliverables.map((deliv, idx) => {
                const [title, desc] = deliv.split(': ');
                return (
                  <li key={idx} className="p-3.5 rounded-xl bg-parchment-100 border border-ink-100 space-y-1">
                    <strong className="text-ink-900 block font-semibold">{title}</strong>
                    <span className="text-ink-600 text-xs block leading-relaxed">{desc || title}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Strictly Outside Scope */}
          <div className="bg-white rounded-3xl p-8 border border-ink-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-ink-900 font-serif text-xl font-semibold">
              <XCircle className="w-5 h-5 text-red-600" />
              <h3>Strictly Outside Scope</h3>
            </div>
            <p className="text-xs text-ink-500">
              Explicit operational and legal boundaries we uphold without exception.
            </p>
            <ul className="space-y-3 pt-2 text-xs sm:text-sm text-ink-700">
              {service.outsideScope.map((item, idx) => (
                <li key={idx} className="p-3.5 rounded-xl bg-red-50/60 border border-red-100 text-xs leading-relaxed text-red-950 flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0 mt-1.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Progress Evaluation Standard */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-parchment-200/70 border border-ink-200 text-ink-800 space-y-2">
          <span className="text-xs font-mono uppercase tracking-wider text-terracotta-700 font-semibold block">
            Objective Progress Standard
          </span>
          <h4 className="font-serif text-xl font-semibold text-ink-900">
            How success is judged
          </h4>
          <p className="text-xs sm:text-sm text-ink-700 leading-relaxed font-sans">
            {service.howJudged}
          </p>
        </div>

        {/* Related Services */}
        {relatedServices.length > 0 && (
          <div className="mb-14 pt-8 border-t border-ink-200">
            <span className="text-xs font-mono uppercase tracking-wider text-ink-500 font-semibold block mb-4">
              Connected Practices
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/services/${rel.slug}`}
                  className="p-5 rounded-2xl bg-white border border-ink-200 hover:border-terracotta-300 transition-all flex items-center justify-between group shadow-xs"
                >
                  <div>
                    <span className="text-[10px] font-mono text-terracotta-600 font-bold">PRACTICE {rel.id}</span>
                    <h5 className="font-serif text-base font-semibold text-ink-900 group-hover:text-terracotta-600 transition-colors">
                      {rel.title}
                    </h5>
                  </div>
                  <ArrowRight className="w-4 h-4 text-ink-400 group-hover:text-terracotta-600 group-hover:translate-x-1 transition-all" />
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Practice CTA */}
        <CtaBanner 
          title={`Map your requirements for ${service.title.toLowerCase()}.`}
          description="Speak with us about your current operational path, designated approval points, and the exceptions that need an assigned owner."
        />

      </div>
    </div>
  );
};
