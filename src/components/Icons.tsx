import React from 'react';
import { ServiceId } from '../config/siteConfig';

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75 0 1.874.53 3.624 1.448 5.109L2.5 21.5l4.513-1.18A9.705 9.705 0 0 0 12 21.75c5.385 0 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M9.15 7.85c-.22-.49-.45-.5-.66-.51h-.56c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.21 3.07.15.2 2.06 3.3 5.08 4.49 2.51.99 3.02.79 3.57.74.54-.05 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.65-1.6-.92-2.18Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ServiceMetallicIcon({ id }: { id: ServiceId }) {
  switch (id) {
    case 'mecanica-geral':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="w-14 h-14 drop-shadow-[0_0_12px_rgba(56,163,255,0.55)]">
          <defs>
            <linearGradient id="metalGrad1" x1="12" y1="12" x2="52" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#CFE2FF" />
              <stop offset="100%" stopColor="#72AEFF" />
            </linearGradient>
          </defs>
          <path
            d="M22 14h18m-9 0v6m-14 6h-5v14h5m35-10h5v10h-5M17 22h22l5 6v14H22l-5-5V22Z"
            stroke="url(#metalGrad1)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M27 29v9m8-9v9"
            stroke="url(#metalGrad1)"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="10" cy="33" r="1.5" fill="#9BD0FF" />
        </svg>
      );
    case 'manutencao-preventiva':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="w-14 h-14 drop-shadow-[0_0_12px_rgba(56,163,255,0.55)]">
          <defs>
            <linearGradient id="metalGrad2" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#D4E5FF" />
              <stop offset="100%" stopColor="#6AA7FF" />
            </linearGradient>
          </defs>
          <path
            d="M44.5 14.5a7.5 7.5 0 0 0-9.9 9.9L17 42a3.5 3.5 0 1 0 5 5l17.6-17.6a7.5 7.5 0 0 0 9.9-9.9l-4.2 4.2-3.8-1-1-3.8 4-4.4Z"
            stroke="url(#metalGrad2)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M17 17l5 5m20 20l5 5M14 14l4 1-1 4-3-5Zm31 27l5 5-3 3-5-5 3-3Z"
            stroke="url(#metalGrad2)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M22 22l20 20" stroke="url(#metalGrad2)" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'manutencao-corretiva':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="w-14 h-14 drop-shadow-[0_0_12px_rgba(56,163,255,0.55)]">
          <defs>
            <linearGradient id="metalGrad3" x1="10" y1="16" x2="54" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#D0E3FF" />
              <stop offset="100%" stopColor="#65A3FF" />
            </linearGradient>
          </defs>
          <path
            d="M14 31l4.5-10.5A4 4 0 0 1 22.2 18h19.6a4 4 0 0 1 3.7 2.5L50 31v12a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-2H21v2a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2V31Z"
            stroke="url(#metalGrad3)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M16 31h32" stroke="url(#metalGrad3)" strokeWidth="2" />
          <circle cx="20.5" cy="36" r="2.2" fill="#E8F3FF" />
          <circle cx="43.5" cy="36" r="2.2" fill="#E8F3FF" />
          <path d="M27 36h10" stroke="url(#metalGrad3)" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'diagnostico-automotivo':
      return (
        <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="w-14 h-14 drop-shadow-[0_0_12px_rgba(56,163,255,0.55)]">
          <defs>
            <linearGradient id="metalGrad4" x1="12" y1="12" x2="52" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#D3E4FF" />
              <stop offset="100%" stopColor="#5FA0FF" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="17" stroke="url(#metalGrad4)" strokeWidth="2.4" />
          <circle cx="32" cy="32" r="11" stroke="url(#metalGrad4)" strokeWidth="1.6" strokeDasharray="3 3" />
          <path
            d="M19 32h5.5l3-6.5 4.5 13 3.5-8.5 2.5 2H45"
            stroke="#8FD1FF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export function DifferentialGlowIcon({
  id,
}: {
  id: 'qualidade' | 'especializado' | 'agilidade' | 'boas-maos';
}) {
  switch (id) {
    case 'qualidade':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="w-11 h-11 drop-shadow-[0_0_14px_rgba(56,163,255,0.8)]">
          <path
            d="M24 6 10 11.5v11.2c0 8.9 5.9 16.9 14 19.3 8.1-2.4 14-10.4 14-19.3V11.5L24 6Z"
            stroke="#BFE3FF"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path
            d="m18.5 24 3.8 3.8 7.5-7.6"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'especializado':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="w-11 h-11 drop-shadow-[0_0_14px_rgba(56,163,255,0.8)]">
          <path
            d="M7 20l6-6 9 4 7-4 6 6-4 5-7-3-7 8-6-2-4-8Z"
            stroke="#BFE3FF"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="m16 29 5 5c1.2 1.2 3.2 1.2 4.4 0l7.6-7.6"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path d="M29 29l3 3M25 33l2 2" stroke="#BFE3FF" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'agilidade':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="w-11 h-11 drop-shadow-[0_0_14px_rgba(56,163,255,0.8)]">
          <circle cx="24" cy="24" r="15" stroke="#BFE3FF" strokeWidth="2.3" />
          <path
            d="M24 15v9l6 4"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'boas-maos':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className="w-11 h-11 drop-shadow-[0_0_14px_rgba(56,163,255,0.8)]">
          <path
            d="M11 23l3.5-8.5A3 3 0 0 1 17.3 12h13.4a3 3 0 0 1 2.8 2.5L37 23v10a1.5 1.5 0 0 1-1.5 1.5H33a1.5 1.5 0 0 1-1.5-1.5v-1.5h-15V33A1.5 1.5 0 0 1 15 34.5h-2.5A1.5 1.5 0 0 1 11 33V23Z"
            stroke="#BFE3FF"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <circle cx="16.5" cy="26.5" r="1.8" fill="#FFFFFF" />
          <circle cx="31.5" cy="26.5" r="1.8" fill="#FFFFFF" />
          <path d="M20.5 26.5h7" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
  }
}

export function StarGoldIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 0 0 .95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.448a1 1 0 0 0-.364 1.118l1.287 3.96c.3.921-.755 1.688-1.54 1.118L10.583 15.58a1 1 0 0 0-1.176 0l-3.368 2.45c-.784.57-1.838-.197-1.539-1.118l1.287-3.96a1 1 0 0 0-.364-1.118L2.055 9.387c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 0 0 .95-.69l1.294-3.96Z" />
    </svg>
  );
}
