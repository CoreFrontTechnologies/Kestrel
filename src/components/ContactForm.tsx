import React, { useState } from 'react';
import { 
  AlertTriangle, 
  CheckCircle2, 
  Send, 
  Mail, 
  Copy, 
  Check, 
  ShieldAlert, 
  Lock, 
  Info 
} from 'lucide-react';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    company: '',
    role: '',
    processType: 'invoice_reconciliation',
    systems: '',
    currentProcess: '',
    humanDecision: '',
    exceptionBehavior: '',
    additionalContext: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [validationCompleted, setValidationCompleted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full name is required.';
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      errs.email = 'A valid business email address is required.';
    }
    if (!formData.company.trim()) errs.company = 'Company name is required.';
    if (!formData.role.trim()) errs.role = 'Role or job title is required.';
    if (!formData.currentProcess.trim()) {
      errs.currentProcess = 'Please describe what currently happens in the process.';
    }
    if (!formData.humanDecision.trim()) {
      errs.humanDecision = 'Please specify the decision a person must still make.';
    }
    if (!formData.exceptionBehavior.trim()) {
      errs.exceptionBehavior = 'Please describe what happens when the process cannot proceed.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setValidationCompleted(true);
    } else {
      setValidationCompleted(false);
    }
  };

  const generateMailtoBody = () => {
    return encodeURIComponent(
      `Full Name: ${formData.fullName}\n` +
      `Business Email: ${formData.email}\n` +
      `Company: ${formData.company}\n` +
      `Role: ${formData.role}\n` +
      `Process Type: ${formData.processType}\n` +
      `Systems Involved: ${formData.systems}\n\n` +
      `What currently happens in the process:\n${formData.currentProcess}\n\n` +
      `What decision must a person still make:\n${formData.humanDecision}\n\n` +
      `What happens when the process cannot proceed (Exceptions):\n${formData.exceptionBehavior}\n\n` +
      `Additional Context:\n${formData.additionalContext}`
    );
  };

  const copyDraftText = () => {
    const text = 
      `Full Name: ${formData.fullName}\n` +
      `Business Email: ${formData.email}\n` +
      `Company: ${formData.company}\n` +
      `Role: ${formData.role}\n` +
      `Process Type: ${formData.processType}\n` +
      `Systems Involved: ${formData.systems}\n\n` +
      `What currently happens in the process:\n${formData.currentProcess}\n\n` +
      `What decision must a person still make:\n${formData.humanDecision}\n\n` +
      `What happens when the process cannot proceed (Exceptions):\n${formData.exceptionBehavior}\n\n` +
      `Additional Context:\n${formData.additionalContext}`;
    
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="bg-white rounded-3xl border border-ink-200 shadow-sm overflow-hidden">
      
      {/* Critical Privacy Notice Banner */}
      <div className="bg-red-50/80 border-b border-red-200 px-6 py-4 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
        <div className="text-xs text-red-900 leading-relaxed">
          <strong className="font-semibold block text-red-950 uppercase tracking-wide font-mono text-[11px] mb-0.5">
            Critical Data Privacy Notice
          </strong>
          Do not send bank details, invoices, or customer files through this form. We never request or accept confidential payment credentials or production transaction records through website forms.
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 sm:p-10 space-y-8" noValidate>
        
        {/* Form Status Notice */}
        <div className="p-4 rounded-2xl bg-parchment-100 border border-ink-200/80 flex items-start gap-3 text-xs text-ink-700">
          <Info className="w-4 h-4 text-terracotta-600 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong className="text-ink-900 font-semibold font-mono uppercase text-[10px] block mb-0.5">
              Current Form Connection Status
            </strong>
            This form does not send email. Submitting it only checks that the fields are filled in. Nothing is delivered to an inbox. If you wish to reach Kestrel, you may generate an email draft from the validated fields.
          </div>
        </div>

        {/* Section 1: Contact Identity */}
        <div>
          <span className="text-xs font-mono uppercase tracking-wider text-terracotta-600 font-semibold block mb-4">
            01 &middot; Contact & Organization
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="fullName" className="block text-xs font-semibold text-ink-900 mb-1.5">
                Full name <span className="text-terracotta-600">*</span>
              </label>
              <input
                id="fullName"
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Sarah Jenkins"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all bg-parchment-50 focus:bg-white ${
                  errors.fullName ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-ink-200 focus:border-terracotta-500'
                }`}
                aria-required="true"
                aria-invalid={!!errors.fullName}
              />
              {errors.fullName && <p className="text-[11px] text-red-600 mt-1">{errors.fullName}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-semibold text-ink-900 mb-1.5">
                Business email <span className="text-terracotta-600">*</span>
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="sarah.jenkins@company.com"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all bg-parchment-50 focus:bg-white ${
                  errors.email ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-ink-200 focus:border-terracotta-500'
                }`}
                aria-required="true"
                aria-invalid={!!errors.email}
              />
              {errors.email && <p className="text-[11px] text-red-600 mt-1">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="company" className="block text-xs font-semibold text-ink-900 mb-1.5">
                Company name <span className="text-terracotta-600">*</span>
              </label>
              <input
                id="company"
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="Northbeam Technologies Inc."
                className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all bg-parchment-50 focus:bg-white ${
                  errors.company ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-ink-200 focus:border-terracotta-500'
                }`}
                aria-required="true"
              />
              {errors.company && <p className="text-[11px] text-red-600 mt-1">{errors.company}</p>}
            </div>

            <div>
              <label htmlFor="role" className="block text-xs font-semibold text-ink-900 mb-1.5">
                Role or job title <span className="text-terracotta-600">*</span>
              </label>
              <input
                id="role"
                type="text"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                placeholder="Financial Controller / Head of Ops"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all bg-parchment-50 focus:bg-white ${
                  errors.role ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-ink-200 focus:border-terracotta-500'
                }`}
                aria-required="true"
              />
              {errors.role && <p className="text-[11px] text-red-600 mt-1">{errors.role}</p>}
            </div>
          </div>
        </div>

        {/* Section 2: Process & Tech Stack */}
        <div className="pt-4 border-t border-ink-100">
          <span className="text-xs font-mono uppercase tracking-wider text-terracotta-600 font-semibold block mb-4">
            02 &middot; Process Domain & Systems
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="processType" className="block text-xs font-semibold text-ink-900 mb-1.5">
                Type of process
              </label>
              <select
                id="processType"
                value={formData.processType}
                onChange={(e) => setFormData({ ...formData, processType: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border border-ink-200 text-sm bg-parchment-50 focus:bg-white focus:border-terracotta-500"
              >
                <option value="invoice_reconciliation">Document Intake & Invoice Reconciliation</option>
                <option value="procurement_routing">Procurement & Contract Routing</option>
                <option value="crm_email_handoffs">CRM & Commercial System Handoffs</option>
                <option value="billing_preparation">Client Billing & Milestone Preparation</option>
                <option value="general_operations">Other Multi-System Operations Workflow</option>
              </select>
            </div>

            <div>
              <label htmlFor="systems" className="block text-xs font-semibold text-ink-900 mb-1.5">
                Systems currently involved
              </label>
              <input
                id="systems"
                type="text"
                value={formData.systems}
                onChange={(e) => setFormData({ ...formData, systems: e.target.value })}
                placeholder="e.g. QuickBooks, NetSuite, HubSpot, Gmail, Excel"
                className="w-full px-4 py-2.5 rounded-xl border border-ink-200 text-sm bg-parchment-50 focus:bg-white focus:border-terracotta-500"
              />
              <span className="text-[11px] text-ink-500 mt-1 block">Mention the tools where documents enter, sit, or get entered.</span>
            </div>
          </div>
        </div>

        {/* Section 3: The Operational Decision & Exceptions */}
        <div className="pt-4 border-t border-ink-100 space-y-5">
          <span className="text-xs font-mono uppercase tracking-wider text-terracotta-600 font-semibold block mb-2">
            03 &middot; The Real Path & Decision Points
          </span>

          <div>
            <label htmlFor="currentProcess" className="block text-xs font-semibold text-ink-900 mb-1.5">
              What currently happens in the process? <span className="text-terracotta-600">*</span>
            </label>
            <textarea
              id="currentProcess"
              rows={3}
              value={formData.currentProcess}
              onChange={(e) => setFormData({ ...formData, currentProcess: e.target.value })}
              placeholder="Describe the sequence from when a file or request arrives to when a record is finished. Include any side spreadsheets or email forwards."
              className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all bg-parchment-50 focus:bg-white ${
                errors.currentProcess ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-ink-200 focus:border-terracotta-500'
              }`}
              aria-required="true"
            />
            {errors.currentProcess && <p className="text-[11px] text-red-600 mt-1">{errors.currentProcess}</p>}
          </div>

          <div>
            <label htmlFor="humanDecision" className="block text-xs font-semibold text-ink-900 mb-1.5">
              What decision must a person still make? <span className="text-terracotta-600">*</span>
            </label>
            <textarea
              id="humanDecision"
              rows={3}
              value={formData.humanDecision}
              onChange={(e) => setFormData({ ...formData, humanDecision: e.target.value })}
              placeholder="Who must sign off, what evidence do they inspect, and what is the exact choice (e.g. approve invoice coding, verify contract terms, accept quote variance)?"
              className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all bg-parchment-50 focus:bg-white ${
                errors.humanDecision ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-ink-200 focus:border-terracotta-500'
              }`}
              aria-required="true"
            />
            {errors.humanDecision && <p className="text-[11px] text-red-600 mt-1">{errors.humanDecision}</p>}
          </div>

          <div>
            <label htmlFor="exceptionBehavior" className="block text-xs font-semibold text-ink-900 mb-1.5">
              What happens when the process cannot proceed? (Exceptions) <span className="text-terracotta-600">*</span>
            </label>
            <textarea
              id="exceptionBehavior"
              rows={3}
              value={formData.exceptionBehavior}
              onChange={(e) => setFormData({ ...formData, exceptionBehavior: e.target.value })}
              placeholder="When information is missing, figures do not match, or an API call fails, where does the item go right now, and who owns resolving it?"
              className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all bg-parchment-50 focus:bg-white ${
                errors.exceptionBehavior ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-ink-200 focus:border-terracotta-500'
              }`}
              aria-required="true"
            />
            {errors.exceptionBehavior && <p className="text-[11px] text-red-600 mt-1">{errors.exceptionBehavior}</p>}
          </div>

          <div>
            <label htmlFor="additionalContext" className="block text-xs font-semibold text-ink-900 mb-1.5">
              Additional context (Optional)
            </label>
            <textarea
              id="additionalContext"
              rows={2}
              value={formData.additionalContext}
              onChange={(e) => setFormData({ ...formData, additionalContext: e.target.value })}
              placeholder="Approximate monthly volume, key timing pressures, or internal control requirements."
              className="w-full px-4 py-2.5 rounded-xl border border-ink-200 text-sm bg-parchment-50 focus:bg-white focus:border-terracotta-500"
            />
          </div>
        </div>

        {/* Validation Result Box */}
        {validationCompleted && (
          <div className="p-6 rounded-2xl bg-parchment-200/90 border border-ink-300 space-y-4 animate-in fade-in duration-200">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-terracotta-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-serif text-lg font-semibold text-ink-900">
                  Form validation successful
                </h4>
                <p className="text-xs text-ink-700 mt-1 leading-relaxed">
                  All required process and decision fields have been validated. As noted above, <strong>this form is not connected to a live receiving server or email inbox</strong>, so no message has been transmitted over the internet.
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-ink-300/60 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={copyDraftText}
                className="px-4 py-2 rounded-full bg-white hover:bg-parchment-100 border border-ink-300 text-xs font-semibold text-ink-800 transition-colors inline-flex items-center gap-1.5"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied to clipboard' : 'Copy structured draft text'}</span>
              </button>

              <a
                href={`mailto:inquiries@kestrelworkflows.com?subject=${encodeURIComponent('Automation Opportunity: ' + formData.company)}&body=${generateMailtoBody()}`}
                className="px-4 py-2 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white text-xs font-semibold transition-colors inline-flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Open in email client</span>
              </a>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <button
            type="submit"
            className="px-8 py-3.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white text-sm font-medium tracking-wide shadow-sm hover:shadow transition-all inline-flex items-center justify-center gap-2 group"
          >
            <span>Validate process details</span>
            <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </button>
          
          <span className="text-xs text-ink-500 font-mono">
            * Indicates required operational field
          </span>
        </div>

      </form>

    </div>
  );
};
