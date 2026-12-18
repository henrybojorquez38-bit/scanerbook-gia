import React, { useState } from 'react';
import {
  Dna,
  ShieldAlert,
  Database,
  ExternalLink,
  Sparkles,
  ChevronDown,
  ChevronRight,
  Cpu,
  BookOpen,
  ArrowRight,
} from 'lucide-react';
import {
  BIO_PRIMARY_NOTICE,
  BIO_SAFETY_NOTICE,
  BIO_GAMETA_NOTICE,
  BIO_SOURCE_INFO,
  BIO_EXTERNAL_LINKS,
  BIO_MODULES,
} from '../data/bioAndResearchData';

interface BioLibrarySectionProps {
  mode?: 'full' | 'modules-only';
  onOpenResearch?: () => void;
  onOpenFullLibrary?: () => void;
  isStandaloneView?: boolean;
  onOpenStandalone?: () => void;
}

export const BioLibrarySection: React.FC<BioLibrarySectionProps> = ({
  mode = 'full',
  onOpenResearch,
  onOpenFullLibrary,
  isStandaloneView = false,
  onOpenStandalone,
}) => {
  const [selectedModuleId, setSelectedModuleId] = useState<string>(BIO_MODULES[0].id);

  return (
    <div className="space-y-5">
      {/* Visible Primary Educational Notice */}
      <div
        role="note"
        aria-label="Aviso de librería bio-inspirada"
        className="rounded-md border border-[#00f5c4]/50 bg-[#00f5c4]/10 p-4 text-[var(--wiki-text)] shadow-[0_0_20px_rgba(0,245,196,0.12)]"
      >
        <div className="flex items-start gap-3">
          <div className="p-2 rounded border border-[#00f5c4]/40 bg-[var(--wiki-bg)] text-[#00f5c4] shrink-0">
            <Dna className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1.5 min-w-0">
            <p className="text-xs font-wiki-mono uppercase tracking-wider text-[#00f5c4]">
              {mode === 'modules-only'
                ? 'Módulos de la Librería BIO-ADN-CMH-IA'
                : 'Librería BIO-ADN-CMH-IA · Modelo Educativo IA'}
            </p>
            <p className="text-sm sm:text-base font-semibold text-[var(--wiki-text)] leading-snug">
              {BIO_PRIMARY_NOTICE}
            </p>
          </div>
        </div>
      </div>

      {/* Biomimetic/Educational Safety Notice + UniProtKB Source */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="rounded-md border border-amber-400/45 bg-amber-500/10 p-3.5">
          <div className="flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 text-xs">
              <p className="font-semibold text-amber-200">
                Aviso biomimético y educativo
              </p>
              <p className="text-[var(--wiki-text)] leading-relaxed">
                {BIO_SAFETY_NOTICE}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-md border border-[var(--wiki-border)] bg-[var(--wiki-surface)] p-3.5">
          <div className="flex items-start gap-2.5">
            <Database className="w-4 h-4 text-[var(--wiki-link)] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-[var(--wiki-text)]">
                  Fuente científica: {BIO_SOURCE_INFO.name}
                </p>
                <a
                  href={BIO_SOURCE_INFO.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--wiki-link)] hover:underline font-medium"
                >
                  <span>uniprot.org</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
              <p className="text-[var(--wiki-text-muted)] leading-relaxed">
                {BIO_SOURCE_INFO.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Clickable Links: Librería limpia & Librería original (shown in full mode) */}
      {mode === 'full' ? (
        <div className="rounded-md border border-[var(--wiki-border)] bg-[var(--wiki-surface)] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h3 className="text-sm font-semibold text-[var(--wiki-text)] flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[var(--wiki-accent)]" aria-hidden="true" />
              <span>Accesos directos a la Librería BIO-ADN-CMH-IA</span>
            </h3>
            {!isStandaloneView && onOpenStandalone && (
              <button
                type="button"
                onClick={onOpenStandalone}
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--wiki-link)] hover:underline"
              >
                <span>Abrir en pestaña dedicada</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {BIO_EXTERNAL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-2 rounded border border-[var(--wiki-border)] bg-[var(--wiki-bg)]/80 hover:border-[var(--wiki-accent)] hover:bg-[var(--wiki-surface-alt)] p-3.5 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm text-[var(--wiki-link)] group-hover:underline">
                    {link.label}
                  </span>
                  <ExternalLink
                    className="w-4 h-4 text-[var(--wiki-text-muted)] group-hover:text-[var(--wiki-accent)] shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-xs text-[var(--wiki-text-muted)] leading-relaxed">
                  {link.description}
                </p>
                <span className="text-[11px] font-wiki-mono text-[var(--wiki-text-muted)] truncate">
                  {link.url}
                </span>
              </a>
            ))}
          </div>
        </div>
      ) : (
        onOpenFullLibrary && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={onOpenFullLibrary}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded border border-[var(--wiki-accent)] text-[var(--wiki-accent)] hover:bg-[var(--wiki-accent)] hover:text-[var(--wiki-accent-fg)] transition-colors"
            >
              <span>Ver enlaces y ficha completa de Librería BIO-ADN-CMH-IA</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        )
      )}

      {/* 5 Bio-inspired & Reference Modules */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-wiki-serif text-lg font-medium text-[var(--wiki-text)]">
            Módulos de la Librería BIO-ADN-CMH-IA
          </h3>
          <span className="text-xs font-wiki-mono text-[var(--wiki-text-muted)]">
            5 módulos activos · Referencia UniProtKB & GRCh38
          </span>
        </div>

        <div className="space-y-2.5">
          {BIO_MODULES.map((mod) => {
            const isOpen = selectedModuleId === mod.id;
            return (
              <div
                key={mod.id}
                className={`rounded-md border transition-colors ${
                  isOpen
                    ? 'border-[var(--wiki-accent)] bg-[var(--wiki-surface)]'
                    : 'border-[var(--wiki-border-light)] bg-[var(--wiki-surface)]/65 hover:border-[var(--wiki-border)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedModuleId(isOpen ? '' : mod.id)}
                  aria-expanded={isOpen}
                  className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left"
                >
                  <div className="min-w-0 flex flex-wrap items-center gap-2.5">
                    <span className="font-wiki-mono text-[11px] px-2 py-0.5 rounded bg-[var(--wiki-surface-alt)] border border-[var(--wiki-border-light)] text-[var(--wiki-accent)] shrink-0">
                      {mod.code}
                    </span>
                    <span className="font-semibold text-sm sm:text-[15px] text-[var(--wiki-text)]">
                      {mod.name}
                    </span>
                    <span className="text-xs text-[var(--wiki-text-muted)] hidden sm:inline">
                      · {mod.category}
                    </span>
                  </div>
                  <span className="text-[var(--wiki-text-muted)] shrink-0">
                    {isOpen ? (
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <ChevronRight className="w-4 h-4" aria-hidden="true" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-2 border-t border-[var(--wiki-border-light)] space-y-3 text-xs sm:text-[13px]">
                    <p className="text-[var(--wiki-text)] leading-relaxed">{mod.summary}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      <div className="p-2.5 rounded bg-[var(--wiki-bg)]/70 border border-[var(--wiki-border-light)]">
                        <p className="font-semibold text-[var(--wiki-text-muted)] text-[11px] uppercase tracking-wide">
                          Fuente / Anotación UniProtKB
                        </p>
                        <p className="text-[var(--wiki-text)] mt-1">{mod.uniprotRef}</p>
                      </div>
                      <div className="p-2.5 rounded bg-[var(--wiki-bg)]/70 border border-[var(--wiki-border-light)]">
                        <p className="font-semibold text-[var(--wiki-text-muted)] text-[11px] uppercase tracking-wide flex items-center gap-1">
                          <Cpu className="w-3.5 h-3.5 text-[var(--wiki-accent)]" aria-hidden="true" />
                          <span>Uso como herramienta de IA</span>
                        </p>
                        <p className="text-[var(--wiki-text)] mt-1">{mod.aiRole}</p>
                      </div>
                    </div>

                    <div>
                      <p className="font-semibold text-[var(--wiki-text-muted)] text-[11px] uppercase tracking-wide mb-1.5">
                        Parámetros educativos y biomiméticos ({mod.biomimeticFocus})
                      </p>
                      <ul className="space-y-1 list-disc pl-4 text-[var(--wiki-text)]">
                        {mod.parameters.map((param) => (
                          <li key={param}>{param}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Gameta Origin Notice */}
      <div className="rounded-md border border-[var(--wiki-border)] bg-[var(--wiki-surface-alt)] p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <Sparkles className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 text-xs sm:text-[13px]">
              <p className="font-semibold text-[var(--wiki-text)]">
                Proyección del ecosistema: Nacimiento de GAMETA
              </p>
              <p className="text-[var(--wiki-text-muted)] leading-relaxed">
                {BIO_GAMETA_NOTICE}
              </p>
            </div>
          </div>
          {onOpenResearch && (
            <button
              type="button"
              onClick={onOpenResearch}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded border border-[var(--wiki-accent)] text-[var(--wiki-accent)] hover:bg-[var(--wiki-accent)] hover:text-[var(--wiki-accent-fg)] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
            >
              <span>Ver Nuestras investigaciones</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
