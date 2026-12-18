import React from 'react';
import { Layers, Sparkles, ArrowRight, Dna, BookOpen } from 'lucide-react';
import { RESEARCH_SOURCES, BIO_GAMETA_NOTICE } from '../data/bioAndResearchData';

interface ResearchSectionProps {
  onOpenBioLibrary: () => void;
  onOpenTaurus?: () => void;
  isStandaloneView?: boolean;
  onOpenStandalone?: () => void;
}

export const ResearchSection: React.FC<ResearchSectionProps> = ({
  onOpenBioLibrary,
  onOpenTaurus,
  isStandaloneView = false,
  onOpenStandalone,
}) => {
  return (
    <div className="space-y-5">
      {/* Gameta Genesis Highlight */}
      <div className="rounded-md border border-[#00f5c4]/45 bg-[#00f5c4]/10 p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded border border-[#00f5c4]/40 bg-[var(--wiki-bg)] text-[#00f5c4] shrink-0">
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <p className="text-xs font-wiki-mono uppercase tracking-wider text-[#00f5c4]">
                Ecosistema de Investigación Scaner · Origen de Gameta
              </p>
              <p className="text-sm font-semibold text-[var(--wiki-text)] leading-snug">
                {BIO_GAMETA_NOTICE}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenBioLibrary}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded bg-[var(--wiki-accent)] hover:bg-[var(--wiki-accent-hover)] text-[var(--wiki-accent-fg)] transition-colors whitespace-nowrap"
            >
              <Dna className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Ir a Librería BIO-ADN-CMH-IA</span>
            </button>
            {!isStandaloneView && onOpenStandalone && (
              <button
                type="button"
                onClick={onOpenStandalone}
                className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium rounded border border-[var(--wiki-border)] hover:bg-[var(--wiki-surface)] text-[var(--wiki-link)] transition-colors whitespace-nowrap"
              >
                <span>Vista completa</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Proprietary Ecosystem Sources Grid */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-wiki-serif text-lg font-medium text-[var(--wiki-text)] flex items-center gap-2">
            <Layers className="w-4 h-4 text-[var(--wiki-accent)]" aria-hidden="true" />
            <span>Fuentes propias del ecosistema</span>
          </h3>
          <span className="text-xs font-wiki-mono text-[var(--wiki-text-muted)]">
            {RESEARCH_SOURCES.length} fuentes integradas
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {RESEARCH_SOURCES.map((source) => {
            const isBioLink = source.targetSlug === 'libreria-bio-adn-cmh-ia';
            return (
              <div
                key={source.id}
                className={`rounded-md border p-3.5 flex flex-col justify-between gap-2.5 transition-colors ${
                  source.highlight
                    ? 'border-[var(--wiki-accent)] bg-[var(--wiki-surface)] shadow-[0_0_16px_rgba(0,245,196,0.1)]'
                    : 'border-[var(--wiki-border-light)] bg-[var(--wiki-surface)]/80 hover:border-[var(--wiki-border)]'
                }`}
              >
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold text-sm text-[var(--wiki-text)]">
                      {source.name}
                    </h4>
                  </div>
                  <p className="text-[11px] font-wiki-mono text-[var(--wiki-accent)]">
                    {source.tag}
                  </p>
                  <p className="text-xs text-[var(--wiki-text-muted)] leading-relaxed">
                    {source.description}
                  </p>
                </div>

                {isBioLink && (
                  <button
                    type="button"
                    onClick={onOpenBioLibrary}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--wiki-link)] hover:underline pt-1 text-left"
                  >
                    <span>Explorar Librería BIO-ADN-CMH-IA</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Monograph Card: Taurus do Brasil */}
      {onOpenTaurus && (
        <div className="rounded-md border border-[var(--wiki-border)] bg-[var(--wiki-surface)] p-4 shadow-[0_0_16px_rgba(0,245,196,0.08)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded border border-[var(--wiki-border)] bg-[var(--wiki-bg)] text-[#00f5c4] shrink-0">
                <BookOpen className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="text-[11px] font-wiki-mono uppercase tracking-wider text-[var(--wiki-accent)]">
                  Investigación y Monografía · #taurus-do-brasil
                </p>
                <h4 className="text-sm font-semibold text-[var(--wiki-text)]">
                  Taurus do Brasil — Milton Motta Pellegrinetti (1925–2009)
                </h4>
                <p className="text-xs text-[var(--wiki-text-muted)] leading-relaxed">
                  Biografía original sobre su labor en hipnosis teatral y clínica, sus 35 libros, demostraciones públicas, legado e historia breve de la hipnosis en contexto.
                </p>
              </div>
            </div>
            <a
              href="#taurus-do-brasil"
              onClick={(e) => {
                e.preventDefault();
                onOpenTaurus();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded border border-[var(--wiki-accent)] text-[var(--wiki-accent)] hover:bg-[var(--wiki-accent)] hover:text-[var(--wiki-accent-fg)] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
            >
              <span>Leer Taurus do Brasil</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
};
