import React from 'react';
import { Link } from 'react-router-dom';
import { 
  AlertTriangle, 
  Calculator, 
  Clock, 
  FileCheck2, 
  ShieldAlert, 
  CheckCircle2, 
  Lock, 
  ArrowRight,
  Info
} from 'lucide-react';
import { MetaHead } from '../components/MetaHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { InteractiveInvoiceCalculator } from '../components/InteractiveInvoiceCalculator';
import { CtaBanner } from '../components/CtaBanner';

export const WorkPage: React.FC = () => {
  return (
    <div className="py-12 sm:py-16">
      <MetaHead 
        title="Work — Illustrative Supervised Invoice Model" 
        description="An illustrative scenario for an example small business demonstrating the Kestrel method: human approval gates, exception routes, and immutable audit logs. Fictional model calculation." 
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Breadcrumbs items={[{ label: 'Work (Illustrative Scenario)' }]} />

        {/* Mandatory Prominent Notice */}
        <div className="mb-10 bg-amber-50 border-2 border-amber-300 rounded-3xl p-6 sm:p-8 space-y-3 shadow-xs">
          <div className="flex items-center gap-2.5 text-amber-900 font-mono text-xs font-bold uppercase tracking-wider">
            <AlertTriangle className="w-5 h-5 text-amber-700" />
            <span>Illustrative scenario — not a real client engagement or reported result.</span>
          </div>
          <p className="text-xs sm:text-sm text-amber-950 leading-relaxed font-sans font-medium">
            Example small business, not a client. This is a fictional layout, invented to show the method. It is not a Kestrel engagement, not a client report, and not a saving anyone achieved.
          </p>
        </div>

        {/* Hero Header */}
        <div className="mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-parchment-200 border border-ink-200 text-xs font-mono uppercase tracking-widest text-terracotta-700 font-semibold">
            <Calculator className="w-3.5 h-3.5 text-terracotta-500" />
            <span>METHODOLOGICAL DEMO MODEL</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-ink-900 leading-tight">
            A supervised invoice model for an example small business.
          </h1>

          <p className="text-base sm:text-lg text-ink-600 leading-relaxed font-sans max-w-3xl">
            This page presents a detailed architectural and mathematical walkthrough comparing fully manual handling with supervised automation on a fictional monthly invoice workload.
          </p>
        </div>

        {/* Challenge Section */}
        <div className="mb-12 bg-white rounded-3xl p-8 sm:p-10 border border-ink-200 shadow-sm space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-terracotta-600 font-semibold block">
            The Fictional Challenge
          </span>
          <h2 className="font-serif text-2xl font-semibold text-ink-900">
            Manual bottleneck without shared exception records
          </h2>
          <p className="text-sm sm:text-base text-ink-700 leading-relaxed font-sans">
            In the fiction, one person opens each invoice, keys the fields, and decides whether it matches a purchase. There is no shared exception list and no log of who accepted a mismatch. The imagined team wants a paper comparison of handling time without letting a model pay a vendor.
          </p>
        </div>

        {/* Starting Assumptions */}
        <div className="mb-12 bg-parchment-50 rounded-3xl p-8 sm:p-10 border border-ink-200 space-y-6">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-ink-500 font-semibold block mb-2">
              Baseline Parameters
            </span>
            <h2 className="font-serif text-2xl font-semibold text-ink-900">
              Starting assumptions of the model
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-ink-700">
            <div className="bg-white p-4 rounded-2xl border border-ink-150 flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-terracotta-500 mt-2 shrink-0" />
              <div>
                <strong>300 Invoices:</strong> The fictional month contains 300 invoices of a single document type.
              </div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-ink-150 flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-terracotta-500 mt-2 shrink-0" />
              <div>
                <strong>6 Minutes Manual:</strong> Manual handling is assumed at 6 minutes per invoice when a person does the whole task.
              </div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-ink-150 flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-terracotta-500 mt-2 shrink-0" />
              <div>
                <strong>2 Minutes Supervised:</strong> The supervised model is assumed at 2 minutes per invoice only for items that stay on the reviewed happy path.
              </div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-ink-150 flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-terracotta-500 mt-2 shrink-0" />
              <div>
                <strong>Human Review on Every Item:</strong> A person still inspects and approves every single invoice.
              </div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-ink-150 flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-terracotta-500 mt-2 shrink-0" />
              <div>
                <strong>Excluded Overhead:</strong> Exceptions, audit-log effort, and integration setup are outside the 2-minute figure.
              </div>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-ink-150 flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-600 mt-2 shrink-0" />
              <div>
                <strong>Zero Money Movement:</strong> The model strictly does not move money or release disbursements.
              </div>
            </div>
          </div>
        </div>

        {/* Strategy Section */}
        <div className="mb-12 bg-white rounded-3xl p-8 sm:p-10 border border-ink-200 shadow-sm space-y-4">
          <span className="text-xs font-mono uppercase tracking-wider text-terracotta-600 font-semibold block">
            Analytical Strategy
          </span>
          <h2 className="font-serif text-2xl font-semibold text-ink-900">
            How the model comparison is framed
          </h2>
          <p className="text-sm sm:text-base text-ink-700 leading-relaxed font-sans">
            Compare a fully manual minute count with a supervised minute count on the same 300 invoices. Keep human review, an exception path, and an audit log in the design even though the arithmetic uses happy-path times.
          </p>
          <div className="p-4 rounded-xl bg-parchment-100 border border-ink-200 text-xs text-ink-700 font-mono">
            <strong>Key Integration Assumption:</strong> The invoice file is assumed to already reside in a digital system the workflow can read. The minute count does not test or account for file acquisition friction.
          </div>
        </div>

        {/* Interactive Calculator & Full Scenario Figures */}
        <div className="mb-12">
          <InteractiveInvoiceCalculator />
        </div>

        {/* Scope and Deliverables in the Fiction */}
        <div className="mb-12 bg-white rounded-3xl p-8 sm:p-10 border border-ink-200 shadow-sm space-y-5">
          <span className="text-xs font-mono uppercase tracking-wider text-ink-500 font-semibold block">
            Fictional Engagement Blueprint
          </span>
          <h2 className="font-serif text-2xl font-semibold text-ink-900">
            Scope & deliverables in the fiction
          </h2>
          <p className="text-xs sm:text-sm text-ink-600">
            If this fictional organization engaged Kestrel, the following deliverables would be produced:
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-ink-800">
            <li className="p-3.5 bg-parchment-50 rounded-xl border border-ink-150 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
              <span>A current-state map of invoice intake for the fictional business.</span>
            </li>
            <li className="p-3.5 bg-parchment-50 rounded-xl border border-ink-150 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
              <span>A supervised design with a human approval gate on every invoice.</span>
            </li>
            <li className="p-3.5 bg-parchment-50 rounded-xl border border-ink-150 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
              <span>An exception path for mismatches and files the workflow cannot read.</span>
            </li>
            <li className="p-3.5 bg-parchment-50 rounded-xl border border-ink-150 flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
              <span>An audit-log field list for reviewer, change, and time.</span>
            </li>
            <li className="p-3.5 bg-parchment-50 rounded-xl border border-ink-150 flex items-start gap-2.5 col-span-1 sm:col-span-2">
              <CheckCircle2 className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
              <span>The workflow-model arithmetic, clearly labeled as a model.</span>
            </li>
          </ul>
        </div>

        {/* Timeline & Delivery Boundary */}
        <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-parchment-100 border border-ink-200 text-xs sm:text-sm text-ink-700 space-y-3 leading-relaxed">
          <span className="font-mono text-xs font-semibold text-terracotta-700 uppercase tracking-wider block">
            Project Timeline &amp; Non-Forecast Notice
          </span>
          <p>
            The example is a calculation, not a project Kestrel has scheduled or delivered. In the fiction, the map, the gates, the exception path, and the log would be designed before anyone treated the minute count as a forecast.
          </p>
          <p className="font-medium text-ink-900">
            This page does not turn that sequence into a delivery promise.
          </p>
        </div>

        <CtaBanner 
          title="Discuss modeling your own operational workflow."
          description="We will map your baseline process, outline the approval gates, and identify exceptions before discussing automation."
        />

      </div>
    </div>
  );
};
