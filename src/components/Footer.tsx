import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowUpRight, Lock, CheckCircle2 } from 'lucide-react';
import { servicesData } from '../data/servicesData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-obsidian-900 text-ink-300 border-t border-obsidian-750 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-obsidian-800">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2 group">
              <span className="w-8 h-8 rounded-lg bg-terracotta-500 text-white flex items-center justify-center font-serif font-bold text-lg">
                K
              </span>
              <span className="font-serif text-2xl font-medium tracking-tight text-parchment-100">
                Kestrel
              </span>
            </Link>
            <p className="text-sm text-ink-400 font-serif italic text-lg text-parchment-200">
              Automation that still stops for a person.
            </p>
            <p className="text-xs text-ink-400 leading-relaxed max-w-sm">
              Kestrel helps teams map repetitive finance and operations work, then design workflows a model may draft and a person must approve. Exception paths and audit logs are part of the design.
            </p>
            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-obsidian-800 border border-obsidian-700 text-[11px] text-terracotta-300 font-mono">
                <ShieldCheck className="w-3.5 h-3.5 text-terracotta-400" />
                <span>MODEL PREPARES. PERSON DECIDES.</span>
              </div>
            </div>
          </div>

          {/* Services Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-parchment-300 font-semibold">
              Services
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/services" className="text-ink-400 hover:text-white transition-colors font-medium">
                  All Services Overview
                </Link>
              </li>
              {servicesData.map((s) => (
                <li key={s.id}>
                  <Link 
                    to={`/services/${s.slug}`} 
                    className="text-ink-400 hover:text-white transition-colors block py-0.5"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-parchment-300 font-semibold">
              Exploration
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/industries" className="text-ink-400 hover:text-white transition-colors">
                  Industries & Use Cases
                </Link>
              </li>
              <li>
                <Link to="/approach" className="text-ink-400 hover:text-white transition-colors">
                  Our Approach
                </Link>
              </li>
              <li>
                <Link to="/work" className="text-ink-400 hover:text-white transition-colors flex items-center gap-1">
                  <span>Work (Illustrative Scenario)</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded bg-terracotta-900/60 text-terracotta-300 font-mono">Model</span>
                </Link>
              </li>
              <li>
                <Link to="/insights" className="text-ink-400 hover:text-white transition-colors">
                  Insights & Essays
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-ink-400 hover:text-white transition-colors">
                  About Kestrel
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="text-ink-400 hover:text-white transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-ink-400 hover:text-white transition-colors">
                  Contact & Opportunity Map
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Operator & Location */}
          <div className="space-y-3 text-xs">
            <h4 className="text-xs font-mono uppercase tracking-wider text-parchment-300 font-semibold">
              Legal Operator
            </h4>
            <div className="text-ink-400 space-y-2 leading-relaxed">
              <p className="text-parchment-200 font-medium">
                Nxtfluencez LLC
              </p>
              <p>
                A limited liability company registered in Delaware, United States.
              </p>
              <div className="pt-2 border-t border-obsidian-800 text-[11px] font-mono text-ink-400">
                <span className="block text-ink-300 font-sans font-medium mb-1">Company Address:</span>
                8 The Green<br />
                STE A<br />
                Dover, DE 19901<br />
                United States
              </div>
              <p className="text-[10px] text-ink-500 italic pt-1">
                Company address supplied for the site. Not a visitor office.
              </p>
            </div>
          </div>

        </div>

        {/* Operational Boundary & Disclaimers Banner */}
        <div className="my-8 p-5 rounded-2xl bg-obsidian-850 border border-obsidian-750 text-xs text-ink-400 leading-relaxed">
          <div className="flex items-center gap-2 text-terracotta-300 font-mono text-[11px] font-semibold mb-2">
            <Lock className="w-3.5 h-3.5" />
            <span>OPERATIONAL BOUNDARIES & VERIFIED LIMITATIONS</span>
          </div>
          <p>
            Kestrel provides workflow discovery, mapping, and supervised automation design for finance and operations. A model may prepare or draft information; an authorized human must approve. Workflows do not approve their own work. Kestrel does not build unattended money movement, automatic payment release, unattended bank transfers, or autonomous book-closing. Kestrel is not an accounting firm, does not file taxes, and does not provide legal advice. No guaranteed financial savings, payroll reductions, or predetermined speedups are promised. The invoice scenario on this site is an invented illustrative calculation to demonstrate methodology, not a client result or performance warranty.
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-500">
          <div>
            &copy; {new Date().getFullYear()} Kestrel &middot; A brand of Nxtfluencez LLC. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link to="/legal" className="hover:text-ink-300 transition-colors">
              Privacy & Legal Notice
            </Link>
            <Link to="/faqs" className="hover:text-ink-300 transition-colors">
              FAQs
            </Link>
            <Link to="/contact" className="hover:text-ink-300 transition-colors">
              Contact
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
};
