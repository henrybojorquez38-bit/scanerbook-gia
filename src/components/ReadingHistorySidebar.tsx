import React from 'react';
import { History, Trash2, X, ArrowUpRight } from 'lucide-react';

export interface ReadingHistoryItem {
  slug: string;
  title: string;
  subtitle: string;
  visitedAt: number;
}

interface ReadingHistorySidebarProps {
  history: ReadingHistoryItem[];
  activeSlug: string;
  onSelectArticle: (slug: string) => void;
  onRemoveEntry: (slug: string) => void;
  onClearHistory: () => void;
  compact?: boolean;
}

function formatVisitTime(timestamp: number): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
  if (diffSec < 60) return 'Hace un momento';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `Hace ${diffMin} min`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `Hace ${diffHours} h`;
  const date = new Date(timestamp);
  return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
}

export const ReadingHistorySidebar: React.FC<ReadingHistorySidebarProps> = ({
  history,
  activeSlug,
  onSelectArticle,
  onRemoveEntry,
  onClearHistory,
  compact = false,
}) => {
  return (
    <section
      aria-label="Historial de lectura"
      className={`${
        compact
          ? 'border border-[var(--wiki-border-light)] bg-[var(--wiki-surface)] rounded p-3.5'
          : 'pt-5 mt-5 border-t border-[var(--wiki-border-light)]'
      } text-[13px] no-print`}
    >
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-1.5 font-semibold text-[var(--wiki-text)]">
          <History className="w-3.5 h-3.5 text-[var(--wiki-text-muted)] shrink-0" aria-hidden="true" />
          <span>Historial de lectura</span>
        </div>
        {history.length > 1 && (
          <button
            type="button"
            onClick={onClearHistory}
            title="Borrar historial de lectura"
            className="inline-flex items-center gap-1 text-xs text-[var(--wiki-text-muted)] hover:text-[var(--wiki-text)] transition-colors"
          >
            <Trash2 className="w-3 h-3" aria-hidden="true" />
            <span>Limpiar</span>
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <p className="text-xs text-[var(--wiki-text-muted)] leading-relaxed">
          Los artículos que explores aparecerán aquí para volver rápidamente.
        </p>
      ) : (
        <ul className={compact ? 'grid grid-cols-1 sm:grid-cols-2 gap-1.5' : 'space-y-1.5'}>
          {history.map((item) => {
            const isActive = item.slug === activeSlug;
            return (
              <li
                key={item.slug}
                className={`group flex items-start justify-between gap-1.5 rounded px-2 py-1.5 transition-colors ${
                  isActive
                    ? 'bg-[var(--wiki-surface-alt)]/80'
                    : 'hover:bg-[var(--wiki-surface)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectArticle(item.slug)}
                  className="text-left min-w-0 flex-1 focus-visible:outline-2 focus-visible:outline-[var(--wiki-accent)] rounded"
                >
                  <div className="flex items-center gap-1">
                    <span
                      className={`truncate text-[13px] leading-snug ${
                        isActive
                          ? 'font-semibold text-[var(--wiki-text)]'
                          : 'text-[var(--wiki-link)] group-hover:underline'
                      }`}
                    >
                      {item.title}
                    </span>
                    {!isActive && (
                      <ArrowUpRight
                        className="w-3 h-3 text-[var(--wiki-text-muted)] opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="text-[11px] text-[var(--wiki-text-muted)] truncate">
                    {isActive ? (
                      <span>Leyendo ahora · {formatVisitTime(item.visitedAt)}</span>
                    ) : (
                      <span>{formatVisitTime(item.visitedAt)}</span>
                    )}
                  </div>
                </button>

                {!isActive && (
                  <button
                    type="button"
                    onClick={() => onRemoveEntry(item.slug)}
                    aria-label={`Quitar ${item.title} del historial`}
                    className="p-1 rounded text-[var(--wiki-text-muted)] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:bg-[var(--wiki-surface-alt)] transition-opacity shrink-0"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};
