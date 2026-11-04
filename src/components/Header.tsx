import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { servicesData } from '../data/servicesData';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className={`sticky top-0 z-50 transition-all duration-200 ${
      isScrolled ? 'bg-parchment-100/90 backdrop-blur-md border-b border-ink-200/80 shadow-sm' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo / Brand */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none" aria-label="Kestrel Home">
            <span className="w-8 h-8 rounded-lg bg-terracotta-500 text-white flex items-center justify-center font-serif font-bold text-lg shadow-sm transition-transform group-hover:scale-105">
              K
            </span>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-semibold tracking-tight text-ink-900">
                Kestrel
              </span>
              <span className="text-[10px] uppercase font-mono tracking-widest text-ink-500 hidden sm:block">
                Supervised AI Workflows
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
            <Link 
              to="/" 
              className={`text-sm font-medium transition-colors ${
                isActive('/') && location.pathname === '/' ? 'text-terracotta-600 font-semibold' : 'text-ink-700 hover:text-ink-900'
              }`}
            >
              Home
            </Link>

            {/* Services Mega Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button 
                type="button"
                className={`text-sm font-medium flex items-center gap-1.5 transition-colors focus:outline-none ${
                  isActive('/services') ? 'text-terracotta-600 font-semibold' : 'text-ink-700 hover:text-ink-900'
                }`}
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                aria-expanded={servicesDropdownOpen}
              >
                <span>Services</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${servicesDropdownOpen ? 'rotate-180 text-terracotta-500' : 'text-ink-500'}`} />
              </button>

              {/* Dropdown Menu */}
              {servicesDropdownOpen && (
                <div className="absolute top-full left-0 w-[580px] bg-white border border-ink-200 rounded-2xl shadow-xl p-5 grid grid-cols-2 gap-3 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                  <div className="col-span-2 pb-2 mb-1 border-b border-ink-100 flex items-center justify-between">
                    <span className="text-xs uppercase font-mono tracking-wider text-ink-500 font-semibold">
                      Our Six Core Practices
                    </span>
                    <Link 
                      to="/services" 
                      className="text-xs font-medium text-terracotta-600 hover:text-terracotta-700 flex items-center gap-1"
                    >
                      All services <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                  {servicesData.map((s) => (
                    <Link
                      key={s.id}
                      to={`/services/${s.slug}`}
                      className="p-3 rounded-xl hover:bg-parchment-100 transition-colors group/item block"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[11px] font-mono text-terracotta-600 font-medium">
                          {s.id}
                        </span>
                        <h4 className="text-xs font-semibold text-ink-900 group-hover/item:text-terracotta-600 transition-colors">
                          {s.title}
                        </h4>
                      </div>
                      <p className="text-[11px] text-ink-600 line-clamp-2 leading-relaxed">
                        {s.shortDescription}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link 
              to="/industries" 
              className={`text-sm font-medium transition-colors ${
                isActive('/industries') ? 'text-terracotta-600 font-semibold' : 'text-ink-700 hover:text-ink-900'
              }`}
            >
              Industries & Use Cases
            </Link>

            <Link 
              to="/approach" 
              className={`text-sm font-medium transition-colors ${
                isActive('/approach') ? 'text-terracotta-600 font-semibold' : 'text-ink-700 hover:text-ink-900'
              }`}
            >
              Our Approach
            </Link>

            <Link 
              to="/work" 
              className={`text-sm font-medium transition-colors ${
                isActive('/work') ? 'text-terracotta-600 font-semibold' : 'text-ink-700 hover:text-ink-900'
              }`}
            >
              Work
            </Link>

            <Link 
              to="/insights" 
              className={`text-sm font-medium transition-colors ${
                isActive('/insights') ? 'text-terracotta-600 font-semibold' : 'text-ink-700 hover:text-ink-900'
              }`}
            >
              Insights
            </Link>

            <Link 
              to="/about" 
              className={`text-sm font-medium transition-colors ${
                isActive('/about') ? 'text-terracotta-600 font-semibold' : 'text-ink-700 hover:text-ink-900'
              }`}
            >
              About
            </Link>
          </nav>

          {/* Right Action CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              to="/faqs"
              className="text-xs font-medium text-ink-600 hover:text-ink-900 px-3 py-2 transition-colors"
            >
              FAQs
            </Link>
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white text-xs font-medium tracking-wide shadow-sm hover:shadow transition-all duration-150 inline-flex items-center gap-2 group"
            >
              <span>Map an automation opportunity</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-ink-700 hover:text-ink-900 hover:bg-parchment-200 transition-colors focus:outline-none"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-ink-200 bg-white/95 backdrop-blur-lg px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-3" aria-label="Mobile navigation">
            <Link 
              to="/" 
              className="text-base font-medium text-ink-900 py-1 border-b border-ink-100"
            >
              Home
            </Link>
            <div className="py-1">
              <span className="text-xs font-mono uppercase tracking-wider text-ink-500 font-semibold block mb-2">
                Services
              </span>
              <div className="pl-3 space-y-2 border-l-2 border-terracotta-200">
                <Link to="/services" className="text-sm font-semibold text-terracotta-600 block">
                  Overview of all 6 services
                </Link>
                {servicesData.map((s) => (
                  <Link 
                    key={s.id} 
                    to={`/services/${s.slug}`} 
                    className="text-xs text-ink-700 hover:text-ink-900 block py-0.5"
                  >
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>
            <Link to="/industries" className="text-base font-medium text-ink-900 py-1 border-b border-ink-100">
              Industries & Use Cases
            </Link>
            <Link to="/approach" className="text-base font-medium text-ink-900 py-1 border-b border-ink-100">
              Our Approach
            </Link>
            <Link to="/work" className="text-base font-medium text-ink-900 py-1 border-b border-ink-100">
              Work (Illustrative Scenario)
            </Link>
            <Link to="/insights" className="text-base font-medium text-ink-900 py-1 border-b border-ink-100">
              Insights
            </Link>
            <Link to="/about" className="text-base font-medium text-ink-900 py-1 border-b border-ink-100">
              About Kestrel
            </Link>
            <Link to="/faqs" className="text-base font-medium text-ink-900 py-1 border-b border-ink-100">
              Frequently Asked Questions
            </Link>
          </nav>

          <div className="pt-2">
            <Link
              to="/contact"
              className="w-full text-center px-5 py-3 rounded-full bg-terracotta-500 hover:bg-terracotta-600 text-white text-sm font-medium shadow-sm transition-colors block"
            >
              Map an automation opportunity
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
