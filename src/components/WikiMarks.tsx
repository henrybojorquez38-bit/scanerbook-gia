import React from 'react';

export const WikipediaGlobeIcon: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.85" />
    <ellipse cx="24" cy="24" rx="10" ry="21" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.4" />
    <path d="M5 17H43M5 31H43" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.4" />
    <path
      d="M13 15.5L19.2 32.5H21.2L24.1 23.2L27 32.5H29L35.2 15.5H32.5L28 28.4L25.2 19.2L26.5 15.5H23.7L24.5 17.8L20.3 28.4L15.8 15.5H13Z"
      fill="currentColor"
    />
  </svg>
);

export const Google2026LogoSvg: React.FC<{ className?: string }> = ({ className = 'w-44 h-auto' }) => (
  <svg
    viewBox="0 0 272 92"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Logo de Google utilizado desde el 22 de mayo de 2026"
  >
    <text
      x="136"
      y="67"
      textAnchor="middle"
      fontFamily="'Plus Jakarta Sans', 'Product Sans', Arial, sans-serif"
      fontWeight="600"
      fontSize="64"
      letterSpacing="-2"
    >
      <tspan fill="#4285F4">G</tspan>
      <tspan fill="#EA4335">o</tspan>
      <tspan fill="#FBBC05">o</tspan>
      <tspan fill="#4285F4">g</tspan>
      <tspan fill="#34A853">l</tspan>
      <tspan fill="#EA4335">e</tspan>
    </text>
  </svg>
);

export const UsFlagIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-3 inline-block shrink-0' }) => (
  <svg
    viewBox="0 0 24 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    role="img"
    aria-label="Bandera de Estados Unidos"
  >
    <rect width="24" height="16" rx="1" fill="#FFFFFF" stroke="#C8CCD1" strokeWidth="0.5" />
    <rect y="0" width="24" height="1.23" fill="#B22234" />
    <rect y="2.46" width="24" height="1.23" fill="#B22234" />
    <rect y="4.92" width="24" height="1.23" fill="#B22234" />
    <rect y="7.38" width="24" height="1.23" fill="#B22234" />
    <rect y="9.84" width="24" height="1.23" fill="#B22234" />
    <rect y="12.3" width="24" height="1.23" fill="#B22234" />
    <rect y="14.77" width="24" height="1.23" fill="#B22234" />
    <rect width="10.5" height="8.61" fill="#3C3B6E" />
    <circle cx="2.2" cy="2" r="0.55" fill="#FFFFFF" />
    <circle cx="5.2" cy="2" r="0.55" fill="#FFFFFF" />
    <circle cx="8.2" cy="2" r="0.55" fill="#FFFFFF" />
    <circle cx="3.7" cy="4.2" r="0.55" fill="#FFFFFF" />
    <circle cx="6.7" cy="4.2" r="0.55" fill="#FFFFFF" />
    <circle cx="2.2" cy="6.4" r="0.55" fill="#FFFFFF" />
    <circle cx="5.2" cy="6.4" r="0.55" fill="#FFFFFF" />
    <circle cx="8.2" cy="6.4" r="0.55" fill="#FFFFFF" />
  </svg>
);

export const WikimediaBadge: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span
    className={`inline-flex items-center gap-2 px-3 py-1.5 border border-[var(--wiki-border)] bg-[var(--wiki-surface)] text-xs font-medium text-[var(--wiki-text-muted)] rounded ${className}`}
  >
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
      <circle cx="12" cy="6" r="2.2" fill="#990000" />
      <path d="M7.5 9.5A6.5 6.5 0 0 0 12 20.5A6.5 6.5 0 0 0 16.5 9.5" stroke="#006699" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M5 11.5A8.5 8.5 0 0 0 12 22.5A8.5 8.5 0 0 0 19 11.5" stroke="#339966" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
    <span>Wikimedia Foundation</span>
  </span>
);

export const MediaWikiBadge: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span
    className={`inline-flex items-center gap-2 px-3 py-1.5 border border-[var(--wiki-border)] bg-[var(--wiki-surface)] text-xs font-medium text-[var(--wiki-text-muted)] rounded ${className}`}
  >
    <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" />
      <circle cx="12" cy="12" r="3" fill="currentColor" fillOpacity="0.65" />
    </svg>
    <span>Powered by MediaWiki</span>
  </span>
);

export const QrCodeSvg: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 100 100" className={className} fill="currentColor" aria-label="Código QR para instalar la aplicación Wikipedia">
    <rect x="6" y="6" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="5" />
    <rect x="14" y="14" width="12" height="12" />
    <rect x="66" y="6" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="5" />
    <rect x="74" y="14" width="12" height="12" />
    <rect x="6" y="66" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="5" />
    <rect x="14" y="74" width="12" height="12" />
    <rect x="42" y="8" width="6" height="6" />
    <rect x="52" y="14" width="6" height="12" />
    <rect x="42" y="24" width="6" height="10" />
    <rect x="8" y="44" width="12" height="6" />
    <rect x="26" y="42" width="10" height="8" />
    <rect x="44" y="44" width="12" height="12" />
    <rect x="64" y="42" width="8" height="8" />
    <rect x="78" y="44" width="16" height="6" />
    <rect x="42" y="64" width="8" height="10" />
    <rect x="56" y="62" width="12" height="6" />
    <rect x="74" y="64" width="10" height="10" />
    <rect x="62" y="76" width="8" height="16" />
    <rect x="78" y="82" width="14" height="10" />
    <rect x="42" y="82" width="14" height="10" />
  </svg>
);
