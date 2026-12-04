import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './Icons';
import { LuminousDivider } from './LuminousDivider';

interface FinalCtaSectionProps {
  onOpenSchedule: () => void;
}

export function FinalCtaSection({ onOpenSchedule }: FinalCtaSectionProps) {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Gostaria de conversar e agendar um atendimento na Garimpo Oficina Mecânica.'
  );

  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-gradient-to-r from-[#020A1F] via-[#061D56] to-[#020A1F]"
    >
      <LuminousDivider variant="straight" className="relative z-20 -mt-5" />

      {/* Left glowing car silhouette feathered smoothly without seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[360px] sm:w-[480px] opacity-85"
      >
        <img
          src={SITE_CONFIG.assets.ctaSilhouette}
          alt=""
          referrerPolicy="no-referrer"
          style={{
            maskImage:
              'linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 55%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(90deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 55%, transparent 100%)',
          }}
          className="w-full h-full object-cover object-left"
        />
      </div>

      {/* Soft blue glow behind CTA */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-1/2 -translate-y-1/2 w-[320px] h-[180px] rounded-full bg-sky-500/20 blur-[90px]"
      />

      <div className="relative z-10 max-w-[1220px] mx-auto px-5 sm:px-8 py-10 sm:py-14 flex flex-col lg:flex-row items-center justify-between gap-7">
        <div className="hidden lg:block w-[160px]" aria-hidden="true" />

        <div className="text-center lg:text-left">
          <h2 className="font-display italic font-extrabold uppercase tracking-tight text-[clamp(1.7rem,2.8vw,2.35rem)] leading-tight text-metallic text-balance">
            VAMOS CUIDAR DO SEU CARRO?
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-200/95">
            Entre em contato agora mesmo e agende seu atendimento.
          </p>
        </div>

        <div className="flex items-center shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              // Ensure direct WhatsApp link works cleanly; secondary modal trigger available via Hero/Header/Cards
              if (!whatsappUrl) {
                e.preventDefault();
                onOpenSchedule();
              }
            }}
            className="btn-garimpo-glow inline-flex items-center gap-3 px-7 py-3.5 rounded-full text-sm sm:text-base font-medium text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            <WhatsAppIcon className="w-5 h-5 text-sky-200" />
            <span>Fale Pelo WhatsApp</span>
          </a>
        </div>
      </div>

      <LuminousDivider variant="curve-up" className="relative z-20 -mb-5" />
    </section>
  );
}
