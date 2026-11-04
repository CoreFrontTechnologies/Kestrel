import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center space-x-1.5 text-xs text-ink-500 mb-6 font-mono">
      <Link to="/" className="hover:text-terracotta-600 transition-colors flex items-center gap-1">
        <Home className="w-3.5 h-3.5" />
        <span className="font-sans">Home</span>
      </Link>
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          <ChevronRight className="w-3 h-3 text-ink-300" />
          {item.path ? (
            <Link to={item.path} className="hover:text-terracotta-600 transition-colors font-sans">
              {item.label}
            </Link>
          ) : (
            <span className="text-ink-800 font-medium font-sans truncate max-w-xs sm:max-w-md">
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};
