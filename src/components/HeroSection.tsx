import React, { useEffect, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { WhatsAppIcon } from './Icons';
import { LuminousDivider } from './LuminousDivider';

interface HeroSectionProps {
  onOpenSchedule: () => void;
}

export function HeroSection({ onOpenSchedule }: HeroSectionProps) {
  const [parallaxOffset, setParallaxOffset] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const handleScroll = () => {
      const y = Math.min(window.scrollY, 450);
      setParallaxOffset(y * 0.08);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#020B23] pt-28 sm:pt-32 lg:pt-36 pb-20 sm:pb-24 lg:pb-28 min-h-[540px] lg:min-h-[650px] flex items-center"
    >
      {/* Ambient royal blue lighting left & center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[520px] h-[520px] rounded-full bg-[#1248C9]/28 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-1/3 w-[600px] h-[220px] rounded-full bg-[#1C7BFF]/18 blur-[110px]"
      />

      {/* Right-aligned reference workshop & silver sedan photograph with seamless multi-stop feathering */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[68%] overflow-hidden">
        <img
          src={SITE_CONFIG.assets.heroWorkshop}
          alt="Carro prata de passeio em elevador automotivo dentro da Garimpo Oficina Mecânica com iluminação azul"
          referrerPolicy="no-referrer"
          style={{
            transform: `translate3d(0, ${parallaxOffset}px, 0) scale(1.03)`,
            maskImage:
              'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 18%, rgba(0,0,0,1) 42%, rgba(0,0,0,1) 100%)',
            WebkitMaskImage:
              'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.45) 18%, rgba(0,0,0,1) 42%, rgba(0,0,0,1) 100%)',
          }}
          className="w-full h-full object-cover object-center lg:object-right opacity-45 sm:opacity-65 lg:opacity-100 will-change-transform"
        />
        {/* Top & bottom edge smooth navy blend */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#020B23]/75 via-transparent to-[#020B23]"
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="max-w-[660px]">
          <h1 className="font-display uppercase tracking-tight leading-[1.03] text-[clamp(2.15rem,3.8vw,3.35rem)] text-balance">
            <span className="block font-bold text-white drop-shadow-[0_4px_20px_rgba(2,11,35,0.85)]">
              SEU CARRO MERECE
            </span>
            <span className="block italic font-extrabold text-metallic mt-1">
              O MELHOR CUIDADO.
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-[18px] text-slate-200/95 leading-relaxed max-w-[420px]">
            Experiência, confiança e qualidade em serviços automotivos.
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={onOpenSchedule}
              className="btn-garimpo-glow inline-flex items-center gap-3 px-7 py-3.5 rounded-full text-sm sm:text-base font-medium text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              <WhatsAppIcon className="w-5 h-5 text-sky-200" />
              <span>Agendar Serviço</span>
            </button>
          </div>
        </div>
      </div>

      {/* Signature curved luminous blue divider at bottom of Hero */}
      <LuminousDivider
        variant="curve-up"
        className="absolute bottom-0 left-0 right-0 z-20"
      />
    </section>
  );
}
