import React from 'react';
import { Link } from 'react-router-dom';
import { 
  GitFork, 
  MapPin, 
  ShieldAlert, 
  GitCommit, 
  ScrollText, 
  CheckCircle2, 
  ArrowRight,
  UserCheck,
  FileCheck2,
  Lock,
  Compass
} from 'lucide-react';
import { MetaHead } from '../components/MetaHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ThreePrinciples } from '../components/ThreePrinciples';
import { CtaBanner } from '../components/CtaBanner';

export const OurApproachPage: React.FC = () => {
  return (
    <div className="py-12 sm:py-16">
      <MetaHead 
        title="Our Approach — Map, Gate, Connect, Log" 
        description="The four-stage Kestrel engineering methodology: mapping the real process path, placing human approval gates, connecting least-privilege APIs, and maintaining immutable audit logs." 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Breadcrumbs items={[{ label: 'Our Approach' }]} />

        {/* Hero Header */}
        <div className="max-w-3xl mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-parchment-200 border border-ink-200 text-xs font-mono uppercase tracking-widest text-terracotta-700 font-semibold">
            <Compass className="w-3.5 h-3.5 text-terracotta-500" />
            <span>OPERATIONAL RIGOR</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-ink-900 leading-tight">
            Map the work. Name the decision-maker. Keep the record.
          </h1>

          <p className="text-base sm:text-lg text-ink-600 leading-relaxed font-sans">
            We reject the idea that automation means handing critical business decisions to an unattended probabilistic algorithm. Our methodology structures every workflow so that AI does the drafting, an authorized human makes the decision, and an immutable log proves what happened.
          </p>
        </div>

        {/* Distinctive Visual Flow Diagram Component */}
        <div className="mb-20 bg-obsidian-900 rounded-3xl p-8 sm:p-12 border border-obsidian-750 text-parchment-100 shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 dark-card-grid opacity-25 pointer-events-none" />

          <div className="relative z-10 max-w-2xl mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-terracotta-400 font-semibold block mb-2">
              SUPERVISED WORKFLOW TOPOLOGY
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-white">
              How a transaction moves through a Kestrel supervised system.
            </h2>
          </div>

          {/* Connected Flow Architecture */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-4 gap-6">
            
            {/* Step 1 */}
            <div className="bg-obsidian-850 p-6 rounded-2xl border border-obsidian-750 space-y-3 relative">
              <span className="font-mono text-xs text-ink-400 block uppercase">Step 01</span>
              <div className="flex items-center gap-2 text-white font-semibold text-sm">
                <span>Document Ingestion</span>
              </div>
              <p className="text-xs text-ink-300 leading-relaxed font-mono">
                Invoice, contract, or ticket arrives via secure monitored mailbox or API endpoint.
              </p>
              <div className="pt-2 text-[10px] font-mono text-terracotta-300">
                Input validated against schema
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-obsidian-850 p-6 rounded-2xl border border-obsidian-750 space-y-3 relative">
              <span className="font-mono text-xs text-ink-400 block uppercase">Step 02</span>
              <div className="flex items-center gap-2 text-white font-semibold text-sm">
                <span>Model Drafting</span>
              </div>
              <p className="text-xs text-ink-300 leading-relaxed font-mono">
                Model extracts fields, validates against purchase orders, and pre-populates draft.
              </p>
              <div className="pt-2 text-[10px] font-mono text-terracotta-300">
                Zero write authority
              </div>
            </div>

            {/* Step 3 - Prominent Human Gate */}
            <div className="bg-terracotta-950/70 p-6 rounded-2xl border-2 border-terracotta-500/80 space-y-3 relative ring-4 ring-terracotta-500/20">
              <span className="font-mono text-xs text-terracotta-400 block uppercase font-bold">Step 03 &middot; THE GATE</span>
              <div className="flex items-center gap-2 text-white font-semibold text-sm">
                <UserCheck className="w-4 h-4 text-terracotta-400" />
                <span>Human Approval</span>
              </div>
              <p className="text-xs text-ink-200 leading-relaxed font-mono">
                WORKFLOW HALTED. Named reviewer signs off, amends fields, or rejects.
              </p>
              <div className="pt-2 text-[10px] font-mono text-emerald-400 font-semibold">
                Required human sign-off
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-obsidian-850 p-6 rounded-2xl border border-obsidian-750 space-y-3 relative">
              <span className="font-mono text-xs text-ink-400 block uppercase">Step 04</span>
              <div className="flex items-center gap-2 text-white font-semibold text-sm">
                <span>Audit &amp; Commit</span>
              </div>
              <p className="text-xs text-ink-300 leading-relaxed font-mono">
                Decision committed to general ledger or CRM. Immutable audit record stored.
              </p>
              <div className="pt-2 text-[10px] font-mono text-terracotta-300">
                Cryptographic log entry
              </div>
            </div>

          </div>

          {/* Exception Branch Visualization */}
          <div className="relative z-10 mt-8 pt-6 border-t border-obsidian-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-obsidian-950/70 p-5 rounded-2xl border border-obsidian-800">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-lg bg-amber-950 border border-amber-700/80 text-amber-400">
                <GitFork className="w-4 h-4" />
              </span>
              <div>
                <span className="text-xs font-mono font-bold text-amber-300 uppercase block">
                  Exception Path (Automatic Branch)
                </span>
                <p className="text-xs text-ink-400 font-sans mt-0.5">
                  Any mismatch, missing field, or variance &gt; $0 leaves the happy path and diverts to an assigned human owner.
                </p>
              </div>
            </div>
            <div className="text-[11px] font-mono text-ink-500 shrink-0">
              Never forced through
            </div>
          </div>
        </div>

        {/* The 4 Detailed Stages */}
        <div className="space-y-12 mb-20">
          
          {/* Stage 1 */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-ink-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-bold text-terracotta-600 px-3 py-1 rounded bg-terracotta-50 border border-terracotta-200">
                STAGE 01
              </span>
              <span className="text-xs font-mono text-ink-500 uppercase">DISCOVERY &amp; TOPOLOGY</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-900">
              Map the real path
            </h2>
            <p className="text-sm sm:text-base text-ink-700 leading-relaxed font-sans">
              Understand how the work actually happens. Standard diagrams show how a process is supposed to work on a sunny day. We spend time uncovering the messy reality: the email side-channels, the private desktop spreadsheets, the handoffs that depend on unwritten personal relationships, and the edge cases that stall for days.
            </p>
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono text-ink-700">
              <div className="p-3 rounded-xl bg-parchment-100 border border-ink-150">
                &bull; Frontline interviews
              </div>
              <div className="p-3 rounded-xl bg-parchment-100 border border-ink-150">
                &bull; Current-state mapping
              </div>
              <div className="p-3 rounded-xl bg-parchment-100 border border-ink-150">
                &bull; Shadow inbox audit
              </div>
            </div>
          </div>

          {/* Stage 2 */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-ink-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-bold text-terracotta-600 px-3 py-1 rounded bg-terracotta-50 border border-terracotta-200">
                STAGE 02
              </span>
              <span className="text-xs font-mono text-ink-500 uppercase">CONTROL ARCHITECTURE</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-900">
              Place the gates
            </h2>
            <p className="text-sm sm:text-base text-ink-700 leading-relaxed font-sans">
              Define what the model may prepare, what a person must decide, and what happens when the workflow cannot proceed. Every gate is assigned to a named job role or person, with explicit criteria for approval, amendment, and rejection. The immutable audit log schema is formally specified here.
            </p>
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono text-ink-700">
              <div className="p-3 rounded-xl bg-parchment-100 border border-ink-150">
                &bull; Named decision owners
              </div>
              <div className="p-3 rounded-xl bg-parchment-100 border border-ink-150">
                &bull; Hard halt boundaries
              </div>
              <div className="p-3 rounded-xl bg-parchment-100 border border-ink-150">
                &bull; Audit schema definition
              </div>
            </div>
          </div>

          {/* Stage 3 */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-ink-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-bold text-terracotta-600 px-3 py-1 rounded bg-terracotta-50 border border-terracotta-200">
                STAGE 03
              </span>
              <span className="text-xs font-mono text-ink-500 uppercase">INTEGRATION HYGIENE</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-900">
              Connect only what was agreed
            </h2>
            <p className="text-sm sm:text-base text-ink-700 leading-relaxed font-sans">
              Follow the approved field map and integration scope. We enforce least-privilege API tokens and strictly bounded write scopes. One test record is verified end-to-end before wider activation. A failed integration call must become an explicit exception rather than a silent skip.
            </p>
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono text-ink-700">
              <div className="p-3 rounded-xl bg-parchment-100 border border-ink-150">
                &bull; Least-privilege permissions
              </div>
              <div className="p-3 rounded-xl bg-parchment-100 border border-ink-150">
                &bull; Mandatory single test record
              </div>
              <div className="p-3 rounded-xl bg-parchment-100 border border-ink-150">
                &bull; Zero silent API drops
              </div>
            </div>
          </div>

          {/* Stage 4 */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-ink-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-bold text-terracotta-600 px-3 py-1 rounded bg-terracotta-50 border border-terracotta-200">
                STAGE 04
              </span>
              <span className="text-xs font-mono text-ink-500 uppercase">OPERATIONAL LIFECYCLE</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink-900">
              Keep the log and the exceptions
            </h2>
            <p className="text-sm sm:text-base text-ink-700 leading-relaxed font-sans">
              Review whether the human approval gates, exception owner, and audit log continue to match the intended design. As business systems and vendors change, workflows must be monitored to ensure rule changes are recorded with version history rather than ad-hoc tweaks.
            </p>
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono text-ink-700">
              <div className="p-3 rounded-xl bg-parchment-100 border border-ink-150">
                &bull; Exception queue monitoring
              </div>
              <div className="p-3 rounded-xl bg-parchment-100 border border-ink-150">
                &bull; Versioned rule change logs
              </div>
              <div className="p-3 rounded-xl bg-parchment-100 border border-ink-150">
                &bull; Regular control reviews
              </div>
            </div>
          </div>

        </div>

        {/* The 3 Core Principles */}
        <ThreePrinciples />

        <CtaBanner 
          title="Discuss your workflow requirements with us."
          description="We will map your current process, establish the approval gates, and design the exception paths before proposing any software integrations."
        />

      </div>
    </div>
  );
};
