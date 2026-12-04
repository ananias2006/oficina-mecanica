import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { StarGoldIcon } from './Icons';
import { SectionHeading } from './LuminousDivider';

export function TestimonialsSection() {
  return (
    <section
      id="depoimentos"
      className="relative py-16 sm:py-20 bg-gradient-to-b from-[#020B23] via-[#041338] to-[#020C27]"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        <SectionHeading lead="O QUE NOSSOS" accent="CLIENTES" tail="DIZEM" />

        <p className="text-center text-xs sm:text-sm text-sky-200/75 -mt-6 mb-10">
          Modelos demonstrativos — aguardando inserção dos depoimentos reais de clientes.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SITE_CONFIG.testimonialExamples.map((item) => (
            <article
              key={item.id}
              className="card-garimpo rounded-2xl p-6 flex items-start gap-4"
            >
              {/* Circular avatar slot clearly marked as demonstrative placeholder */}
              <div
                aria-hidden="true"
                className="shrink-0 w-14 h-14 rounded-full bg-gradient-to-br from-blue-500/30 to-slate-900/90 border border-sky-300/45 flex items-center justify-center shadow-[0_0_16px_rgba(37,137,255,0.28)]"
              >
                <span className="text-xs font-semibold tracking-wider text-sky-100">
                  {item.initials}
                </span>
              </div>

              <div className="flex-1 min-w-0">
                <blockquote className="text-[13px] sm:text-sm text-slate-200/95 leading-relaxed">
                  “{item.quote}”
                </blockquote>

                <div
                  className="mt-3 flex items-center gap-1 text-amber-400"
                  aria-label="5 estrelas ilustrativas"
                >
                  <StarGoldIcon className="w-3.5 h-3.5" />
                  <StarGoldIcon className="w-3.5 h-3.5" />
                  <StarGoldIcon className="w-3.5 h-3.5" />
                  <StarGoldIcon className="w-3.5 h-3.5" />
                  <StarGoldIcon className="w-3.5 h-3.5" />
                </div>

                <div className="mt-2">
                  <p className="text-xs font-semibold text-white">{item.label}</p>
                  <p className="text-[11px] text-sky-300/80">{item.sublabel}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
