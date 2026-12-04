import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { DifferentialGlowIcon } from './Icons';
import { SectionHeading } from './LuminousDivider';

export function DifferentialsSection() {
  return (
    <section className="relative py-16 sm:py-20 bg-gradient-to-b from-[#03102E] via-[#04143B] to-[#020B23]">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        <SectionHeading lead="POR QUE ESCOLHER A" accent="GARIMPO?" />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 lg:gap-y-0 lg:divide-x lg:divide-blue-400/25">
          {SITE_CONFIG.differentials.map((item) => (
            <div
              key={item.id}
              className="relative px-4 sm:px-6 flex flex-col items-center text-center"
            >
              {/* Soft electric blue radial bloom behind icon */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 w-20 h-20 rounded-full bg-sky-400/25 blur-xl"
              />
              <div className="relative z-10 mb-4 flex items-center justify-center h-14">
                <DifferentialGlowIcon id={item.id} />
              </div>
              <p className="relative z-10 text-sm sm:text-[15px] font-medium text-white leading-snug">
                <span className="block">{item.labelTop}</span>
                <span className="block">{item.labelBottom}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
