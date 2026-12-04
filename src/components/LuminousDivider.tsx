import React from 'react';

interface LuminousDividerProps {
  variant?: 'curve-up' | 'curve-down' | 'straight';
  className?: string;
}

export function LuminousDivider({
  variant = 'curve-up',
  className = 'relative',
}: LuminousDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden select-none ${className}`}
    >
      <svg
        viewBox="0 0 1440 72"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-10 sm:h-14 beam-glow"
      >
        <defs>
          <linearGradient id={`beamGrad-${variant}`} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#0A3DB8" stopOpacity="0.1" />
            <stop offset="28%" stopColor="#268BFF" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#A6E1FF" stopOpacity="1" />
            <stop offset="72%" stopColor="#268BFF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#0A3DB8" stopOpacity="0.1" />
          </linearGradient>
          <filter id={`beamBlur-${variant}`} x="-10%" y="-100%" width="120%" height="300%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>
        {variant === 'curve-up' && (
          <>
            <path
              d="M0 58 C 360 18, 1080 18, 1440 58"
              stroke={`url(#beamGrad-${variant})`}
              strokeWidth="6"
              filter={`url(#beamBlur-${variant})`}
            />
            <path
              d="M0 58 C 360 18, 1080 18, 1440 58"
              stroke={`url(#beamGrad-${variant})`}
              strokeWidth="1.8"
            />
          </>
        )}
        {variant === 'curve-down' && (
          <>
            <path
              d="M0 24 C 420 56, 1020 56, 1440 16"
              stroke={`url(#beamGrad-${variant})`}
              strokeWidth="6"
              filter={`url(#beamBlur-${variant})`}
            />
            <path
              d="M0 24 C 420 56, 1020 56, 1440 16"
              stroke={`url(#beamGrad-${variant})`}
              strokeWidth="1.8"
            />
          </>
        )}
        {variant === 'straight' && (
          <>
            <path
              d="M0 36 L1440 36"
              stroke={`url(#beamGrad-${variant})`}
              strokeWidth="5"
              filter={`url(#beamBlur-${variant})`}
            />
            <path
              d="M0 36 L1440 36"
              stroke={`url(#beamGrad-${variant})`}
              strokeWidth="1.5"
            />
          </>
        )}
      </svg>
    </div>
  );
}

interface SectionHeadingProps {
  lead: string;
  accent: string;
  tail?: string;
}

export function SectionHeading({ lead, accent, tail }: SectionHeadingProps) {
  return (
    <div className="flex items-center justify-center gap-4 sm:gap-7 mb-10 sm:mb-12">
      <span
        aria-hidden="true"
        className="hidden sm:block h-px flex-1 max-w-[140px] bg-gradient-to-r from-transparent to-blue-300/60"
      />
      <h2 className="font-display italic font-extrabold uppercase tracking-wide text-center text-[clamp(1.65rem,2.7vw,2.35rem)] leading-tight text-balance">
        <span className="text-metallic">{lead} </span>
        <span className="text-metallic-blue">{accent}</span>
        {tail ? <span className="text-metallic"> {tail}</span> : null}
      </h2>
      <span
        aria-hidden="true"
        className="hidden sm:block h-px flex-1 max-w-[140px] bg-gradient-to-l from-transparent to-blue-300/60"
      />
    </div>
  );
}
