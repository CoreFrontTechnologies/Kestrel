import React, { useState } from 'react';
import { 
  CheckCircle, 
  AlertTriangle, 
  FileText, 
  UserCheck, 
  Shield, 
  Clock, 
  RotateCcw, 
  ArrowRight, 
  FileCheck, 
  Lock,
  GitBranch,
  CornerDownRight
} from 'lucide-react';

type WorkflowState = 'waiting_approval' | 'approved' | 'exception_routed' | 'modification_requested';
type ScenarioType = 'invoice' | 'contract' | 'vendor';

export const SupervisedWorkflowHero: React.FC = () => {
  const [scenario, setScenario] = useState<ScenarioType>('invoice');
  const [workflowState, setWorkflowState] = useState<WorkflowState>('waiting_approval');
  const [auditTimestamp, setAuditTimestamp] = useState<string>('2026-11-04 15:20:12 UTC');

  const handleApprove = () => {
    setWorkflowState('approved');
    setAuditTimestamp(new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC');
  };

  const handleException = () => {
    setWorkflowState('exception_routed');
    setAuditTimestamp(new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC');
  };

  const handleReset = () => {
    setWorkflowState('waiting_approval');
  };

  return (
    <div className="w-full bg-obsidian-900 border border-obsidian-700/80 rounded-3xl p-6 sm:p-7 shadow-2xl text-parchment-100 font-sans relative overflow-hidden">
      
      {/* Background architectural grid */}
      <div className="absolute inset-0 dark-card-grid opacity-30 pointer-events-none" />

      {/* Top Meta Bar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-obsidian-750">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-terracotta-400 animate-pulse" />
            <span className="text-[11px] font-mono uppercase tracking-widest text-parchment-400 font-semibold">
              SAMPLE WORKFLOW SIMULATOR
            </span>
          </div>
          <p className="text-xs text-ink-400 mt-0.5">
            Interactive execution sandbox. The pipeline pauses until a named person acts.
          </p>
        </div>

        {/* Status Pill Badge */}
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] uppercase font-mono px-2.5 py-1 rounded-full bg-obsidian-800 border border-obsidian-700 text-ink-300">
            DRAFT
          </span>
          <span className={`text-[10px] uppercase font-mono px-2.5 py-1 rounded-full font-semibold transition-all ${
            workflowState === 'waiting_approval' 
              ? 'bg-terracotta-900/80 border border-terracotta-500/70 text-terracotta-200 ring-2 ring-terracotta-500/30' 
              : 'bg-obsidian-800 border border-obsidian-700 text-ink-400'
          }`}>
            HUMAN GATE
          </span>
          <span className={`text-[10px] uppercase font-mono px-2.5 py-1 rounded-full font-semibold transition-all ${
            workflowState === 'approved' 
              ? 'bg-emerald-950 border border-emerald-500 text-emerald-300' 
              : workflowState === 'exception_routed'
              ? 'bg-amber-950 border border-amber-500 text-amber-300'
              : 'bg-obsidian-800 border border-obsidian-700 text-ink-500'
          }`}>
            {workflowState === 'approved' ? 'AUDIT LOGGED' : workflowState === 'exception_routed' ? 'EXCEPTION QUEUE' : 'LOG READY'}
          </span>
        </div>
      </div>

      {/* Scenario Selector Pills */}
      <div className="relative z-10 my-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => { setScenario('invoice'); setWorkflowState('waiting_approval'); }}
          className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
            scenario === 'invoice'
              ? 'bg-parchment-100 text-obsidian-950 font-semibold shadow-sm'
              : 'bg-obsidian-800/90 text-ink-300 hover:text-white border border-obsidian-700'
          }`}
        >
          Invoice & 3-Way Match
        </button>
        <button
          type="button"
          onClick={() => { setScenario('contract'); setWorkflowState('waiting_approval'); }}
          className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
            scenario === 'contract'
              ? 'bg-parchment-100 text-obsidian-950 font-semibold shadow-sm'
              : 'bg-obsidian-800/90 text-ink-300 hover:text-white border border-obsidian-700'
          }`}
        >
          Contract Routing Gate
        </button>
        <button
          type="button"
          onClick={() => { setScenario('vendor'); setWorkflowState('waiting_approval'); }}
          className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
            scenario === 'vendor'
              ? 'bg-parchment-100 text-obsidian-950 font-semibold shadow-sm'
              : 'bg-obsidian-800/90 text-ink-300 hover:text-white border border-obsidian-700'
          }`}
        >
          Variance & Exception Route
        </button>
      </div>

      {/* Main Preview Container */}
      <div className="relative z-10 bg-obsidian-850 rounded-2xl border border-obsidian-750 p-5 space-y-4">
        
        {/* Document Header & Assigned Reviewer */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-obsidian-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-white">
                {scenario === 'invoice' && 'Sarah Jenkins — Financial Controller, Fictional Corp'}
                {scenario === 'contract' && 'David Sterling — Operations Lead, Fictional Corp'}
                {scenario === 'vendor' && 'Marcus Vance — Procurement Partner, Fictional Corp'}
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-obsidian-750 text-terracotta-300">
                NAMED REVIEWER
              </span>
            </div>
            <p className="text-[11px] text-ink-400 font-mono mt-0.5">
              Verification: {scenario === 'vendor' ? 'Variance Detected ($640.00 Freight)' : 'Schema & PO Extraction Valid'}
            </p>
          </div>
          
          <div className="flex items-center gap-1.5 text-[11px] font-mono">
            <span className="text-ink-400">STATE:</span>
            {workflowState === 'waiting_approval' && (
              <span className="text-terracotta-300 font-bold bg-terracotta-950/60 px-2 py-0.5 rounded border border-terracotta-700/60 flex items-center gap-1">
                <Clock className="w-3 h-3" /> HALTED AT GATE
              </span>
            )}
            {workflowState === 'approved' && (
              <span className="text-emerald-400 font-bold bg-emerald-950 px-2 py-0.5 rounded border border-emerald-700 flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> SIGNED & COMMITTED
              </span>
            )}
            {workflowState === 'exception_routed' && (
              <span className="text-amber-400 font-bold bg-amber-950 px-2 py-0.5 rounded border border-amber-700 flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> ROUTED TO EXCEPTION
              </span>
            )}
          </div>
        </div>

        {/* Model-Drafted Staging Block */}
        <div className="bg-obsidian-900 rounded-xl p-4 border border-obsidian-750/70 text-xs font-mono space-y-2.5">
          <div className="flex items-center justify-between text-ink-400 text-[11px]">
            <span className="flex items-center gap-1.5 text-parchment-200">
              <FileText className="w-3.5 h-3.5 text-terracotta-400" />
              <span>DRAFT STAGED FOR REVIEW</span>
            </span>
            <span className="text-ink-500">
              Model Extractor v2.4 (Read-Only)
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-ink-300">
            <div className="p-2 rounded bg-obsidian-850 border border-obsidian-800">
              <span className="text-[10px] text-ink-500 block uppercase">Document Reference</span>
              <span className="text-white font-medium">
                {scenario === 'invoice' ? 'INV-2026-9481' : scenario === 'contract' ? 'MSA-NORTH-V4' : 'INV-VARIANCE-02'}
              </span>
            </div>
            <div className="p-2 rounded bg-obsidian-850 border border-obsidian-800">
              <span className="text-[10px] text-ink-500 block uppercase">Amount / Scope</span>
              <span className="text-white font-medium">
                {scenario === 'invoice' ? '$18,450.00' : scenario === 'contract' ? 'Annual SLA (Auto-Renew Off)' : '$6,420.00 (+$640 Freight)'}
              </span>
            </div>
            <div className="p-2 rounded bg-obsidian-850 border border-obsidian-800">
              <span className="text-[10px] text-ink-500 block uppercase">Confidence Signal</span>
              <span className="text-terracotta-300 font-medium">
                {scenario === 'vendor' ? '82.1% (Flagged)' : '98.7% (Review Required)'}
              </span>
            </div>
          </div>

          <div className="text-[11px] text-ink-300 bg-obsidian-850/80 p-2.5 rounded border border-obsidian-800 leading-relaxed">
            <span className="text-terracotta-400 font-bold block mb-1">
              {workflowState === 'waiting_approval' && 'GATE RULE: No financial or record updates may proceed without active sign-off.'}
              {workflowState === 'approved' && 'COMPLETED: Reviewer authenticated. Write call authorized for General Ledger.'}
              {workflowState === 'exception_routed' && 'EXCEPTION BRANCH: Item removed from happy path. Assigned to Marcus Vance.'}
            </span>
            {scenario === 'invoice' && 'Extracted 3 line items matched against PO #44091. General ledger code [GL-6210 Software] proposed by model.'}
            {scenario === 'contract' && 'Extracted payment term: Net 30. Liability cap flagged at 1x annual fee. Ready for authorized signatory review.'}
            {scenario === 'vendor' && 'Invoice total exceeds Purchase Order by $640.00. Automatic threshold check blocked general ledger write.'}
          </div>
        </div>

        {/* Interactive Action Bar */}
        <div className="pt-2">
          {workflowState === 'waiting_approval' ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleApprove}
                  className="px-5 py-2.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white font-medium text-xs tracking-wide shadow-md transition-all inline-flex items-center gap-1.5 focus:ring-2 focus:ring-terracotta-400"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Approve & Write to Record</span>
                </button>
                <button
                  type="button"
                  onClick={handleException}
                  className="px-4 py-2.5 rounded-full bg-obsidian-800 hover:bg-obsidian-750 text-ink-200 border border-obsidian-700 font-medium text-xs transition-all inline-flex items-center gap-1.5"
                >
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                  <span>Route to Exception Queue</span>
                </button>
                <span className="text-[11px] font-mono text-ink-500 italic ml-auto hidden sm:inline">
                  Click an action to test gate logic
                </span>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-obsidian-800/80 border border-obsidian-700">
              <div className="text-xs">
                {workflowState === 'approved' && (
                  <span className="text-emerald-300 font-medium flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    Human approval recorded. Immutable entry written to audit log.
                  </span>
                )}
                {workflowState === 'exception_routed' && (
                  <span className="text-amber-300 font-medium flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                    Workflow halted. Ticket #EX-882 routed to designated exception owner.
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="px-3 py-1 rounded-full bg-obsidian-700 hover:bg-obsidian-600 text-xs text-ink-200 font-mono inline-flex items-center gap-1 transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>
          )}
        </div>

        {/* Visible Audit-Log Terminal View */}
        <div className="border-t border-obsidian-800 pt-3">
          <div className="flex items-center justify-between text-[11px] font-mono text-ink-400 mb-1.5">
            <span className="flex items-center gap-1.5">
              <Lock className="w-3 h-3 text-terracotta-400" />
              <span>LIVE AUDIT TRAIL RECORD (IMMUTABLE)</span>
            </span>
            <span className="text-ink-500">{auditTimestamp}</span>
          </div>
          <div className="bg-obsidian-950 rounded-lg p-2.5 font-mono text-[10px] text-ink-300 border border-obsidian-800 overflow-x-auto">
            <div className="space-y-0.5">
              <div><span className="text-ink-500">event:</span> <span className="text-terracotta-300">"{workflowState === 'approved' ? 'HUMAN_APPROVAL_CONFIRMED' : workflowState === 'exception_routed' ? 'ROUTED_TO_EXCEPTION_QUEUE' : 'GATE_HOLD_AWAITING_REVIEW'}"</span></div>
              <div><span className="text-ink-500">decision_owner:</span> <span className="text-parchment-200">"Sarah Jenkins (ID: #REV-902)"</span></div>
              <div><span className="text-ink-500">model_confidence_score:</span> <span className="text-ink-400">0.984</span> <span className="text-ink-500">// Note: advisory signal only; zero execution authority</span></div>
              <div><span className="text-ink-500">unattended_payment_permitted:</span> <span className="text-emerald-400">false</span></div>
              <div><span className="text-ink-500">audit_hash:</span> <span className="text-ink-400">"sha256:4b910...e839"</span></div>
            </div>
          </div>
        </div>

      </div>

      {/* Signature Brand Footnote */}
      <div className="relative z-10 mt-4 flex items-center justify-between text-xs text-ink-400 pt-2 border-t border-obsidian-800">
        <span className="font-mono text-[11px] tracking-wider text-terracotta-400 font-semibold">
          MODEL PREPARES. PERSON DECIDES.
        </span>
        <span className="text-[11px] text-ink-500 hidden sm:inline">
          No automated money movement &middot; Audit logs included
        </span>
      </div>

    </div>
  );
};
