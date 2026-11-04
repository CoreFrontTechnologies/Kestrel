import React, { useState } from 'react';
import { AlertCircle, Calculator, Info, ShieldAlert, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CalculatorProps {
  compact?: boolean;
}

export const InteractiveInvoiceCalculator: React.FC<CalculatorProps> = ({ compact = false }) => {
  const [invoiceCount, setInvoiceCount] = useState<number>(300);
  const manualMinutes = 6;
  const supervisedHappyMinutes = 2;
  const minuteDiff = manualMinutes - supervisedHappyMinutes; // 4 min
  const theoreticalHours = Math.round((invoiceCount * minuteDiff) / 60);

  return (
    <div className="bg-white rounded-3xl border border-ink-200 shadow-sm overflow-hidden">
      
      {/* Prominent Mandatory Disclaimer Banner */}
      <div className="bg-amber-50 border-b border-amber-200/80 px-6 py-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-900 leading-relaxed">
          <strong className="font-semibold block text-amber-950 uppercase tracking-wide font-mono text-[11px] mb-0.5">
            Illustrative scenario — not a real client engagement or reported result.
          </strong>
          Example small business, not a client. This is a fictional layout, invented to show the method. It is not a Kestrel engagement, not a client report, and not a saving anyone achieved.
        </div>
      </div>

      <div className="p-6 sm:p-8 space-y-8">
        
        {/* Table of Starting Assumptions */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-ink-900">
              Scenario Baseline Parameters
            </h3>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-parchment-200 text-ink-700 font-medium">
              Fictional Model Month
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-ink-200 bg-parchment-100 text-ink-700 font-mono">
                  <th className="py-3 px-4 font-semibold">Sample Parameter</th>
                  <th className="py-3 px-4 font-semibold text-right">Model Value</th>
                  <th className="py-3 px-4 font-semibold">Operational Meaning & Boundary</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100 font-sans">
                <tr>
                  <td className="py-3.5 px-4 font-medium text-ink-900">Invoices in model month</td>
                  <td className="py-3.5 px-4 font-mono font-bold text-right text-terracotta-600">{invoiceCount}</td>
                  <td className="py-3.5 px-4 text-ink-600">Fictional volume for one month of a single document type; not a client count.</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-ink-900">Manual handling baseline</td>
                  <td className="py-3.5 px-4 font-mono font-semibold text-right text-ink-800">6 minutes</td>
                  <td className="py-3.5 px-4 text-ink-600">Assumed time per invoice when an individual performs the entire end-to-end task manually.</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-ink-900">Supervised model handling</td>
                  <td className="py-3.5 px-4 font-mono font-semibold text-right text-ink-800">2 minutes</td>
                  <td className="py-3.5 px-4 text-ink-600">Assumed time per invoice on the reviewed happy path only. A person still inspects each item.</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-medium text-ink-900">Difference per invoice</td>
                  <td className="py-3.5 px-4 font-mono font-semibold text-right text-ink-800">4 minutes</td>
                  <td className="py-3.5 px-4 text-ink-600">6 minutes minus 2 minutes. Exception handling and audit log effort are excluded.</td>
                </tr>
                <tr className="bg-parchment-50 font-medium">
                  <td className="py-3.5 px-4 text-ink-900 font-semibold">Theoretical monthly difference</td>
                  <td className="py-3.5 px-4 font-mono font-bold text-right text-terracotta-700 text-sm">{theoreticalHours} hours</td>
                  <td className="py-3.5 px-4 text-ink-700 font-sans">Workflow model calculation only, not achieved client savings or payroll reduction.</td>
                </tr>
                <tr className="bg-emerald-50/50">
                  <td className="py-3.5 px-4 font-semibold text-emerald-900">Payments model may release</td>
                  <td className="py-3.5 px-4 font-mono font-bold text-right text-emerald-800">None (0)</td>
                  <td className="py-3.5 px-4 text-emerald-800 font-medium">The design strictly does not move money or release disbursements.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Calculation Formula Display */}
        <div className="p-5 rounded-2xl bg-parchment-100 border border-ink-200">
          <span className="text-[11px] font-mono uppercase tracking-wider text-ink-500 font-semibold block mb-2">
            Mathematical Representation
          </span>
          <div className="font-mono text-sm sm:text-base text-ink-900 font-semibold bg-white p-3.5 rounded-xl border border-ink-200/80 inline-block">
            {invoiceCount} invoices &times; 4 minutes &divide; 60 = <span className="text-terracotta-600">{theoreticalHours} hours</span> in the model month
          </div>
          <p className="text-xs text-ink-600 mt-3 leading-relaxed">
            The 4 minutes is the difference between 6 minutes of assumed manual handling and 2 minutes on the supervised happy path. The model assumes every one of the {invoiceCount} invoices stays on the happy path, a person still reviews the item, exceptions are excluded from the 2 minutes, an audit log is part of the design even though its effort is not added back into the minutes, and the invoice is already in a system the workflow can read.
          </p>
          <p className="text-xs text-terracotta-800 font-medium mt-2">
            A file the workflow cannot read, or a match that fails, leaves this arithmetic and goes to a person. Nothing in the model sends a payment.
          </p>
        </div>

        {/* Interactive Volume Explorer */}
        {!compact && (
          <div className="p-6 rounded-2xl bg-obsidian-900 text-parchment-100 border border-obsidian-750 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-semibold text-white">
                  Explore Arithmetic With Different Theoretical Volumes
                </h4>
                <p className="text-xs text-ink-400">
                  Adjust the hypothetical invoice volume to see how the theoretical formula scales.
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs text-ink-400 font-mono block">Theoretical Output</span>
                <span className="text-xl font-mono font-bold text-terracotta-400">
                  {theoreticalHours} hrs / month
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono text-ink-400">
                <span>100 invoices</span>
                <span className="text-terracotta-300 font-bold">{invoiceCount} invoices</span>
                <span>1,000 invoices</span>
              </div>
              <input
                type="range"
                min="100"
                max="1000"
                step="50"
                value={invoiceCount}
                onChange={(e) => setInvoiceCount(Number(e.target.value))}
                className="w-full accent-terracotta-500 cursor-pointer"
                aria-label="Hypothetical invoice volume slider"
              />
            </div>
            
            <p className="text-[11px] font-mono text-ink-400 pt-2 border-t border-obsidian-800">
              Note: This slider simply re-evaluates the theoretical 4-minute happy-path delta. It does not model exception volumes, which take significantly longer than the 6-minute manual baseline.
            </p>
          </div>
        )}

        {/* Limitations & Lessons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          
          <div className="p-5 rounded-2xl bg-parchment-50 border border-ink-200 space-y-3">
            <h4 className="font-serif text-lg font-semibold text-ink-900 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-terracotta-600" />
              <span>Critical Model Limitations</span>
            </h4>
            <ul className="text-xs text-ink-700 space-y-2 leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-terracotta-500 font-bold">&bull;</span>
                <span>The business, the 300 invoices, and both minute assumptions are invented for this layout.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-terracotta-500 font-bold">&bull;</span>
                <span>The 20 hours are not achieved client savings and are not a result from a Kestrel project.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-terracotta-500 font-bold">&bull;</span>
                <span>Exception handling can take longer than the manual baseline, and those minutes are not in the 20 hours.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-terracotta-500 font-bold">&bull;</span>
                <span>The model assumes an integration that may not exist.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-terracotta-500 font-bold">&bull;</span>
                <span>It does not move money, release a payment, or close the books.</span>
              </li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-parchment-50 border border-ink-200 space-y-3">
            <h4 className="font-serif text-lg font-semibold text-ink-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-terracotta-600" />
              <span>Operational Lessons</span>
            </h4>
            <ul className="text-xs text-ink-700 space-y-2 leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="text-terracotta-500 font-bold">&bull;</span>
                <span>Put human review, the exception path, and the audit log in the design before anyone subtracts minutes.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-terracotta-500 font-bold">&bull;</span>
                <span>Keep a workflow model separate from any statement about money, headcount, or guaranteed savings.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-terracotta-500 font-bold">&bull;</span>
                <span>A happy-path minute count is not a forecast until the exceptions have been counted too.</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Evidence Required for a Real Case Study */}
        <div className="p-5 rounded-2xl bg-parchment-100 border border-ink-200 text-xs text-ink-700 space-y-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-ink-500 font-semibold block">
            Evidence Standards Required to Publish a Real Case Study
          </span>
          <p className="leading-relaxed">
            Kestrel will only publish an empirical client study when all four criteria are fulfilled:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 font-mono text-[11px] text-ink-800">
            <div className="p-2.5 bg-white rounded-lg border border-ink-200">
              1. Real invoice count exported directly from client-controlled systems for a named calendar month.
            </div>
            <div className="p-2.5 bg-white rounded-lg border border-ink-200">
              2. Timed sample of manual handling, with the exact operational steps included in the clock written down.
            </div>
            <div className="p-2.5 bg-white rounded-lg border border-ink-200">
              3. The approval, exception, and audit-log design that was actually deployed and operated in production.
            </div>
            <div className="p-2.5 bg-white rounded-lg border border-ink-200">
              4. Written client authorization and legal permission to disclose specific operational metrics.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
