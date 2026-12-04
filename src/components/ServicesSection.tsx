import React from 'react';
import { SITE_CONFIG, ServiceId } from '../config/siteConfig';
import { ServiceMetallicIcon } from './Icons';
import { SectionHeading } from './LuminousDivider';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string, serviceId: ServiceId) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section
      id="servicos"
      className="relative py-16 sm:py-20 bg-gradient-to-b from-[#020B23] via-[#041236] to-[#03102E]"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        <SectionHeading lead="NOSSOS" accent="SERVIÇOS" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {SITE_CONFIG.services.map((service) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service.title, service.id)}
              className="card-garimpo group relative rounded-2xl px-6 py-7 flex flex-col items-center text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              {/* Soft radial blue light halo behind metallic icon */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 w-24 h-20 rounded-full bg-sky-400/20 blur-xl group-hover:bg-sky-400/35 transition-colors"
              />

              <div className="relative z-10 mb-4 transition-transform duration-200 group-hover:scale-105">
                <ServiceMetallicIcon id={service.id} />
              </div>

              <h3 className="relative z-10 text-base sm:text-[17px] font-semibold text-white tracking-tight">
                {service.title}
              </h3>

              <p className="relative z-10 mt-2 text-xs sm:text-[13px] text-slate-300/90 leading-relaxed max-w-[24ch]">
                {service.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
