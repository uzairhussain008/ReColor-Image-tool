import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, ChevronDown, Menu, X } from 'lucide-react';
import { TOOL_PAGES, TRUST_PAGES } from '../data/pages';

interface NavbarProps {
  onStartClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onStartClick }) => {
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setToolsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-neutral-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          className="flex items-center gap-2 sm:gap-2.5 text-base sm:text-lg font-bold tracking-tight text-neutral-900 whitespace-nowrap shrink-0 group"
          aria-label="ReColor Image Home"
        >
          <span className="w-8 h-8 rounded-xl bg-neutral-950 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform p-1.5">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
              aria-hidden="true"
            >
              <circle cx="9" cy="10" r="5" fill="#8B5CF6" fillOpacity="0.85" />
              <circle cx="15" cy="10" r="5" fill="#EC4899" fillOpacity="0.85" />
              <circle cx="12" cy="15" r="5" fill="#0EA5E9" fillOpacity="0.85" />
              <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" fillOpacity="0.95" />
            </svg>
          </span>
          <span className="tracking-tight text-base sm:text-lg">
            <span className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-sky-500 bg-clip-text text-transparent font-extrabold">
              ReColor
            </span>{' '}
            <span className="text-neutral-900 font-bold">Image</span>
          </span>
        </a>

        {/* Zone 2: Shared Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-neutral-600"
        >
          <a href="/" className="hover:text-neutral-900 transition-colors whitespace-nowrap shrink-0">
            Home
          </a>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setToolsOpen((prev) => !prev)}
              aria-expanded={toolsOpen}
              className="inline-flex items-center gap-1 hover:text-neutral-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Tools</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${toolsOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {toolsOpen && (
              <div className="absolute left-0 top-full mt-2 w-64 rounded-xl bg-white border border-neutral-200 shadow-lg py-2 z-50">
                {TOOL_PAGES.map((tool) => (
                  <a
                    key={tool.path}
                    href={tool.path}
                    className="block px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900"
                  >
                    {tool.navLabel}
                  </a>
                ))}
              </div>
            )}
          </div>

          {TRUST_PAGES.map((page) => (
            <a
              key={page.path}
              href={page.path}
              className="hover:text-neutral-900 transition-colors whitespace-nowrap shrink-0"
            >
              {page.navLabel}
            </a>
          ))}
        </nav>

        {/* Zone 3: Mobile Toggle & Primary Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 rounded-lg text-neutral-700 hover:bg-neutral-100 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {onStartClick ? (
            <button
              type="button"
              onClick={onStartClick}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 text-xs font-semibold text-white bg-neutral-900 rounded-lg hover:bg-neutral-800 active:scale-98 transition-all whitespace-nowrap shrink-0 shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span>Start Recoloring</span>
            </button>
          ) : (
            <a
              href="/#editor"
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 text-xs font-semibold text-white bg-neutral-900 rounded-lg hover:bg-neutral-800 active:scale-98 transition-all whitespace-nowrap shrink-0 shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              <span>Start Recoloring</span>
            </a>
          )}
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="md:hidden border-t border-neutral-200 bg-white px-4 py-3 space-y-3 text-xs">
          <div className="space-y-1">
            <a
              href="/"
              className="block py-1.5 font-semibold text-neutral-900 hover:text-sky-600"
            >
              Home &amp; Image Editor
            </a>
          </div>
          <div className="space-y-1 pt-2 border-t border-neutral-100">
            <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 pb-1">
              Tools
            </div>
            {TOOL_PAGES.map((tool) => (
              <a
                key={tool.path}
                href={tool.path}
                className="block py-1.5 font-medium text-neutral-700 hover:text-neutral-900"
              >
                {tool.navLabel}
              </a>
            ))}
          </div>
          <div className="space-y-1 pt-2 border-t border-neutral-100">
            <div className="text-[11px] font-bold uppercase tracking-wider text-neutral-400 pb-1">
              Info
            </div>
            {TRUST_PAGES.map((page) => (
              <a
                key={page.path}
                href={page.path}
                className="block py-1.5 font-medium text-neutral-700 hover:text-neutral-900"
              >
                {page.navLabel}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
