import React from 'react';
import {
  Play,
  Pause,
  Square,
  SkipBack,
  SkipForward,
  Volume2,
} from 'lucide-react';
import type { ReadAloudStatus, ReadSegment } from '../hooks/useReadAloud';

interface ReadAloudBarProps {
  status: ReadAloudStatus;
  activeSegment: ReadSegment | null;
  currentIndex: number;
  totalSegments: number;
  rate: number;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onPrevSection: () => void;
  onNextSection: () => void;
  onCycleRate: () => void;
}

export const ReadAloudBar: React.FC<ReadAloudBarProps> = ({
  status,
  activeSegment,
  currentIndex,
  totalSegments,
  rate,
  onPause,
  onResume,
  onStop,
  onPrevSection,
  onNextSection,
  onCycleRate,
}) => {
  if (status === 'idle') return null;

  return (
    <div
      role="region"
      aria-label="Controles de lectura en voz alta"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[min(94vw,640px)] rounded-md border border-[var(--wiki-border)] bg-[var(--wiki-bg)]/95 backdrop-blur-sm shadow-xl px-3.5 py-2.5 no-print"
    >
      <div className="flex items-center justify-between gap-3">
        {/* Current Section Info */}
        <div className="flex items-center gap-2.5 min-w-0">
          <Volume2
            className="w-4 h-4 text-[var(--wiki-accent)] shrink-0"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[var(--wiki-text)] truncate">
              {activeSegment ? activeSegment.sectionTitle : 'Leyendo artículo'}
            </p>
            <p className="text-[11px] text-[var(--wiki-text-muted)] tabular-nums truncate">
              {status === 'paused' ? 'En pausa' : 'Leyendo'} · Fragmento {currentIndex + 1} de{' '}
              {totalSegments}
            </p>
          </div>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={onPrevSection}
            title="Sección anterior"
            aria-label="Saltar a la sección anterior"
            className="p-2 rounded text-[var(--wiki-text)] hover:bg-[var(--wiki-surface)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--wiki-accent)]"
          >
            <SkipBack className="w-4 h-4" aria-hidden="true" />
          </button>

          {status === 'playing' ? (
            <button
              type="button"
              onClick={onPause}
              title="Pausar lectura"
              aria-label="Pausar lectura en voz alta"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[var(--wiki-accent)] hover:bg-[var(--wiki-accent-hover)] text-[var(--wiki-accent-fg)] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wiki-accent)]"
            >
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Pausar</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onResume}
              title="Reanudar lectura"
              aria-label="Reanudar lectura en voz alta"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[var(--wiki-accent)] hover:bg-[var(--wiki-accent-hover)] text-[var(--wiki-accent-fg)] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wiki-accent)]"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Reanudar</span>
            </button>
          )}

          <button
            type="button"
            onClick={onNextSection}
            title="Siguiente sección"
            aria-label="Saltar a la siguiente sección"
            className="p-2 rounded text-[var(--wiki-text)] hover:bg-[var(--wiki-surface)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--wiki-accent)]"
          >
            <SkipForward className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onCycleRate}
            title="Cambiar velocidad de lectura"
            aria-label={`Velocidad de lectura ${rate}x`}
            className="px-2 py-1.5 rounded border border-[var(--wiki-border-light)] bg-[var(--wiki-surface)] hover:bg-[var(--wiki-surface-alt)] text-[11px] font-wiki-mono font-medium text-[var(--wiki-text)] tabular-nums transition-colors"
          >
            {rate}×
          </button>

          <button
            type="button"
            onClick={onStop}
            title="Detener lectura"
            aria-label="Detener lectura en voz alta"
            className="p-2 rounded text-[var(--wiki-text-muted)] hover:text-[var(--wiki-text)] hover:bg-[var(--wiki-surface)] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--wiki-accent)]"
          >
            <Square className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
