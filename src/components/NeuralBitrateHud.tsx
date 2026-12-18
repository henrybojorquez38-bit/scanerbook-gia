import React, { useState, useRef, useEffect } from 'react';
import { Activity } from 'lucide-react';
import type { ReaderTelemetry } from '../hooks/useReaderTelemetry';
import type { ReadAloudStatus } from '../hooks/useReadAloud';

interface NeuralBitrateHudProps {
  telemetry: ReaderTelemetry;
  readAloudStatus: ReadAloudStatus;
  scrollProgress: number;
}

export const NeuralBitrateHud: React.FC<NeuralBitrateHudProps> = ({
  telemetry,
  readAloudStatus,
  scrollProgress,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const speechLabel =
    readAloudStatus === 'playing'
      ? 'Activo'
      : readAloudStatus === 'paused'
      ? 'En pausa'
      : 'Inactivo';

  return (
    <div className="relative shrink-0" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={`HUD de red neuronal: ${telemetry.bitrateKbps.toFixed(2)} kilobits por segundo, estado ${telemetry.activityLevel}`}
        title="HUD de tasa de bits neuronal en tiempo real"
        className="inline-flex items-center gap-2 px-2.5 py-1.5 min-h-[38px] border border-[var(--wiki-border)] bg-[var(--wiki-surface)] hover:bg-[var(--wiki-surface-alt)] text-xs font-wiki-mono text-[var(--wiki-text)] rounded-[var(--wiki-radius)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wiki-accent)]"
      >
        <Activity
          className="w-3.5 h-3.5 text-[var(--wiki-accent)] shrink-0"
          aria-hidden="true"
        />
        <span className="tabular-nums font-semibold text-[var(--wiki-accent)]">
          {telemetry.bitrateKbps.toFixed(2)}
        </span>
        <span className="text-[var(--wiki-text-muted)] hidden sm:inline">kbps</span>

        {/* 4-bar signal meter */}
        <span
          className="hidden md:inline-flex items-end gap-[2px] h-3 shrink-0"
          aria-hidden="true"
        >
          {([1, 2, 3, 4] as const).map((bar) => {
            const active = telemetry.signalStrength >= bar;
            const heights = ['h-1', 'h-1.5', 'h-2.5', 'h-3'];
            return (
              <span
                key={bar}
                className={`w-[2.5px] rounded-[1px] transition-colors duration-150 ${
                  heights[bar - 1]
                } ${
                  active
                    ? 'bg-[var(--wiki-accent)]'
                    : 'bg-[var(--wiki-border)]'
                }`}
              />
            );
          })}
        </span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Detalle de actividad neuronal del lector"
          className="absolute right-0 mt-2 w-72 rounded-[var(--wiki-radius)] border border-[var(--wiki-border)] bg-[var(--wiki-bg)] shadow-xl p-3.5 z-50 text-xs font-wiki-mono text-[var(--wiki-text)]"
        >
          <div className="flex items-center justify-between pb-2 mb-2.5 border-b border-[var(--wiki-border-light)]">
            <span className="font-semibold text-[var(--wiki-text)]">
              HUD · Red neuronal
            </span>
            <span className="text-[var(--wiki-accent)] font-medium">
              {telemetry.activityLevel}
            </span>
          </div>

          <dl className="space-y-2 tabular-nums">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[var(--wiki-text-muted)]">Tasa de bits</dt>
              <dd className="font-semibold text-[var(--wiki-accent)]">
                {telemetry.bitrateKbps.toFixed(2)} kbps
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[var(--wiki-text-muted)]">Desplazamiento</dt>
              <dd>{telemetry.scrollVelocity} px/s</dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[var(--wiki-text-muted)]">Eventos (1 min)</dt>
              <dd>{telemetry.eventsPerMin}</dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[var(--wiki-text-muted)]">Flujo de voz</dt>
              <dd>{speechLabel}</dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[var(--wiki-text-muted)]">Profundidad</dt>
              <dd>{Math.round(scrollProgress)}%</dd>
            </div>
          </dl>
        </div>
      )}
    </div>
  );
};
