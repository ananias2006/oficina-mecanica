import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG, NavLinkItem } from '../config/siteConfig';
import { WhatsAppIcon } from './Icons';

interface NavbarProps {
  activeSection: NavLinkItem['id'];
  onOpenSchedule: () => void;
}

export function Navbar({ activeSection, onOpenSchedule }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#020B23]/92 backdrop-blur-md border-b border-blue-400/20 shadow-[0_8px_32px_rgba(2,11,35,0.65)]'
          : 'bg-gradient-to-b from-[#020B23]/85 via-[#020B23]/40 to-transparent'
      }`}
    >
      {/* Subtle top blue ambient glow matching reference header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/50 to-transparent"
      />

      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 h-[76px] sm:h-[86px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Logo Garimpo (Left) */}
        <a
          href="#inicio"
          aria-label="Garimpo Oficina Mecânica - Início"
          className="shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 rounded-md"
        >
          <img
            src={SITE_CONFIG.assets.logo}
            alt="Logo Garimpo Oficina Mecânica Desde 1994"
            referrerPolicy="no-referrer"
            className="h-14 sm:h-[70px] w-auto object-contain drop-shadow-[0_0_16px_rgba(37,137,255,0.4)]"
          />
        </a>

        {/* Zone 2: Centered Navigation (Desktop) */}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-7 lg:gap-9">
          {SITE_CONFIG.navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative py-2 text-sm font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 rounded-sm ${
                  isActive ? 'text-white' : 'text-slate-200/85 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-1/2 -translate-x-1/2 bottom-0 h-[2px] rounded-full transition-all duration-200 ${
                    isActive
                      ? 'w-full bg-sky-400 shadow-[0_0_12px_#38a3ff]'
                      : 'w-0 bg-sky-400/60'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Right Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSchedule}
            className="hidden sm:inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-sm font-medium text-white whitespace-nowrap shrink-0 btn-garimpo-glow cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            <WhatsAppIcon className="w-4 h-4 text-sky-200" />
            <span>Fale Conosco</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-blue-400/35 bg-[#061844]/80 text-white hover:border-sky-400 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-blue-400/20 bg-[#020B23]/98 backdrop-blur-lg px-6 py-5 space-y-2 shadow-2xl"
        >
          <nav aria-label="Menu mobile" className="flex flex-col space-y-1">
            {SITE_CONFIG.navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-500/20 text-white border border-blue-400/40'
                      : 'text-slate-200 hover:bg-blue-500/10 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
          <div className="pt-3 border-t border-blue-400/15">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenSchedule();
              }}
              className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-full text-sm font-medium text-white btn-garimpo-glow cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4 text-sky-200" />
              <span>Fale Conosco</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
