import React from 'react';
import { Instagram, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function Footer() {
  const phoneHref = buildWhatsAppUrl(
    'Olá! Estou entrando em contato através do site da Garimpo Oficina Mecânica.'
  );

  return (
    <footer className="relative bg-[#020A1E] border-t border-blue-400/15 py-10 sm:py-12">
      <div className="max-w-[1260px] mx-auto px-5 sm:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* Logo Garimpo (Left) */}
        <a
          href="#inicio"
          aria-label="Voltar ao início - Garimpo Oficina Mecânica"
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400 rounded-md"
        >
          <img
            src={SITE_CONFIG.assets.logo}
            alt="Garimpo Oficina Mecânica Desde 1994"
            referrerPolicy="no-referrer"
            className="h-16 sm:h-[72px] w-auto object-contain drop-shadow-[0_0_16px_rgba(37,137,255,0.35)]"
          />
        </a>

        {/* Contact Info (Center) */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-slate-200">
          <div className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
            <span>{SITE_CONFIG.contact.locationDisplay}</span>
          </div>

          <a
            href={phoneHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 hover:text-sky-300 transition-colors tabular-nums"
          >
            <Phone className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
            <span>{SITE_CONFIG.contact.phoneDisplay}</span>
          </a>

          <div className="flex items-center gap-2.5">
            <Instagram className="w-4 h-4 text-sky-400 shrink-0" aria-hidden="true" />
            <span>{SITE_CONFIG.contact.instagramDisplay}</span>
          </div>
        </div>

        {/* Tagline (Right) */}
        <div className="lg:border-l lg:border-blue-400/25 lg:pl-8 text-center lg:text-left">
          <p className="text-sm text-slate-200 leading-snug max-w-[200px]">
            {SITE_CONFIG.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
