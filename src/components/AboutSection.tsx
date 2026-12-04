import React from 'react';
import { Calendar } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { LuminousDivider } from './LuminousDivider';

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden bg-gradient-to-r from-[#020B23] via-[#041748] to-[#051B57] border-t border-blue-400/25"
    >
      {/* Ambient royal blue glow on right text side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-[540px] h-[420px] rounded-full bg-[#1C64F2]/25 blur-[120px]"
      />

      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Column: Realistic mechanic working on engine */}
        <div className="lg:col-span-6 relative min-h-[300px] sm:min-h-[380px] lg:min-h-[440px] overflow-hidden">
          <img
            src={SITE_CONFIG.assets.aboutMechanic}
            alt="Mecânico profissional da Garimpo com uniforme azul-escuro e luvas trabalhando no motor de um veículo"
            referrerPolicy="no-referrer"
            className="w-full h-full lg:h-full object-cover object-center"
          />
          {/* Smooth edge blend into right dark-royal-blue panel */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 right-0 w-36 bg-gradient-to-r from-transparent to-[#041645]"
          />
          <div
            aria-hidden="true"
            className="lg:hidden absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#041748] to-transparent"
          />
        </div>

        {/* Right Column: Institutional Copy & Desde 1994 */}
        <div className="lg:col-span-6 relative z-10 flex flex-col justify-center px-6 sm:px-10 lg:px-14 py-12 sm:py-16 lg:py-20">
          <div
            aria-hidden="true"
            className="w-16 h-[2px] bg-gradient-to-r from-sky-400 to-transparent shadow-[0_0_12px_#38a3ff] mb-5"
          />

          <h2 className="font-display italic font-extrabold uppercase tracking-tight leading-[1.0] text-[clamp(2.1rem,3.6vw,3.15rem)] text-balance">
            <span className="block text-metallic">TRADIÇÃO QUE</span>
            <span className="block text-metallic-blue mt-1">FAZ A DIFERENÇA.</span>
          </h2>

          <p className="mt-5 text-base sm:text-[17px] text-slate-200/95 leading-relaxed max-w-[460px]">
            Desde {SITE_CONFIG.foundedYear}, a Garimpo Oficina Mecânica atua com compromisso,
            oferecendo serviços de qualidade e atendimento especializado para você e seu
            veículo.
          </p>

          <div className="mt-7">
            <div className="btn-garimpo-glow inline-flex items-center gap-3 px-6 py-2.5 rounded-full text-sm sm:text-base font-medium text-white whitespace-nowrap">
              <Calendar className="w-4 h-4 text-sky-300" aria-hidden="true" />
              <span className="tabular-nums">Desde {SITE_CONFIG.foundedYear}</span>
            </div>
          </div>
        </div>
      </div>

      <LuminousDivider
        variant="curve-down"
        className="relative z-20 -mt-10 sm:-mt-12"
      />
    </section>
  );
}
