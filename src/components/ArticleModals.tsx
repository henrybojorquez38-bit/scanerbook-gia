import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  X,
  Search,
  Copy,
  Check,
  ExternalLink,
  MapPin,
  Languages,
  ArrowRight,
  Code2,
  Database,
  Smartphone,
  BookMarked,
  BookOpen,
} from 'lucide-react';
import {
  SEARCHABLE_ENTRIES,
  WIKITEXT_SOURCE,
  WIKIDATA_STATEMENTS,
  LANGUAGE_EDITIONS,
  REFERENCES,
  INFOBOX_DATA,
  type LanguageEdition,
  type ReferenceItem,
} from '../data/googleArticleData';
import { Google2026LogoSvg, QrCodeSvg, WikipediaGlobeIcon } from './WikiMarks';
import type { MediaPreviewData } from './ArticleInfobox';

interface ModalBackdropProps {
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidth?: string;
}

const ModalShell: React.FC<ModalBackdropProps> = ({
  onClose,
  title,
  children,
  maxWidth = 'max-w-2xl',
}) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px] no-print"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full ${maxWidth} max-h-[88vh] flex flex-col rounded-md border border-[var(--wiki-border)] bg-[var(--wiki-bg)] text-[var(--wiki-text)] shadow-2xl overflow-hidden`}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--wiki-border-light)] bg-[var(--wiki-surface)]">
          <h2 className="font-semibold text-base text-[var(--wiki-text)] truncate pr-4">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="p-1.5 rounded text-[var(--wiki-text-muted)] hover:text-[var(--wiki-text)] hover:bg-[var(--wiki-surface-alt)] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
};

export const SearchModal: React.FC<{
  onClose: () => void;
  onSelectSection: (sectionId: string) => void;
  onSelectArticle?: (termOrSlug: string, fallbackSectionId?: string) => void;
}> = ({ onClose, onSelectSection, onSelectArticle }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SEARCHABLE_ENTRIES;
    return SEARCHABLE_ENTRIES.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <ModalShell onClose={onClose} title="Buscar en scanerbook GIA y en este catálogo">
      <div className="relative mb-4">
        <Search
          className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--wiki-text-muted)]"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar secciones, Alphabet, Sundar Pichai, Android, Googleplex..."
          className="w-full pl-9 pr-4 py-2.5 text-sm rounded border border-[var(--wiki-border)] bg-[var(--wiki-surface)] text-[var(--wiki-text)] placeholder:text-[var(--wiki-text-muted)] focus:outline-2 focus:outline-[var(--wiki-accent)]"
        />
      </div>

      {results.length === 0 ? (
        <div className="py-10 text-center text-sm text-[var(--wiki-text-muted)]">
          No se encontraron coincidencias para «{query}» en este artículo.
        </div>
      ) : (
        <ul className="divide-y divide-[var(--wiki-border-light)] border border-[var(--wiki-border-light)] rounded">
          {results.map((entry) => (
            <li key={entry.id}>
              <button
                type="button"
                onClick={() => {
                  if (entry.type === 'entity' && onSelectArticle) {
                    onSelectArticle(entry.title, entry.targetSectionId);
                  } else if (entry.targetSectionId) {
                    onSelectSection(entry.targetSectionId);
                  }
                  onClose();
                }}
                className="w-full text-left px-4 py-3 hover:bg-[var(--wiki-surface)] transition-colors flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[var(--wiki-link)]">
                    <span>{entry.title}</span>
                  </div>
                  <p className="text-xs text-[var(--wiki-text-muted)] mt-0.5">{entry.subtitle}</p>
                  <p className="text-xs text-[var(--wiki-text)] mt-1 line-clamp-2">
                    {entry.summary}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0 text-[var(--wiki-text-muted)] mt-1" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </ModalShell>
  );
};

export const SourceCodeModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(WIKITEXT_SOURCE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const lines = WIKITEXT_SOURCE.split('\n');

  return (
    <ModalShell onClose={onClose} title="Código fuente de Google (Wikitexto MediaWiki)" maxWidth="max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 text-xs text-[var(--wiki-text-muted)]">
          <Code2 className="w-4 h-4" aria-hidden="true" />
          <span>Esta página está protegida contra ediciones no registradas · Renderizada con Parsoid</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded border border-[var(--wiki-border)] bg-[var(--wiki-surface)] hover:bg-[var(--wiki-surface-alt)] transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copiado' : 'Copiar código wiki'}</span>
        </button>
      </div>

      <div className="rounded border border-[var(--wiki-border)] bg-[var(--wiki-surface)] overflow-x-auto">
        <pre className="p-4 text-xs font-wiki-mono leading-relaxed text-[var(--wiki-text)]">
          {lines.map((line, idx) => (
            <div key={idx} className="table-row">
              <span className="table-cell select-none pr-4 text-right text-[var(--wiki-text-muted)] tabular-nums w-8">
                {idx + 1}
              </span>
              <span className="table-cell whitespace-pre-wrap break-words">{line || ' '}</span>
            </div>
          ))}
        </pre>
      </div>
    </ModalShell>
  );
};

export const WikidataModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <ModalShell onClose={onClose} title="Wikidata · Elemento Q95 (Google LLC)">
    <div className="flex items-center gap-2 text-xs text-[var(--wiki-text-muted)] mb-4">
      <Database className="w-4 h-4" aria-hidden="true" />
      <span>Declaraciones estructuradas vinculadas a la ficha de entidad en Wikipedia en español.</span>
    </div>

    <div className="border border-[var(--wiki-border)] rounded overflow-hidden">
      <table className="w-full text-left text-xs sm:text-sm border-collapse">
        <thead>
          <tr className="bg-[var(--wiki-surface)] border-b border-[var(--wiki-border)]">
            <th className="py-2.5 px-3 font-semibold text-[var(--wiki-text)]">Propiedad</th>
            <th className="py-2.5 px-3 font-semibold text-[var(--wiki-text)]">Valor</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--wiki-border-light)]">
          {WIKIDATA_STATEMENTS.map((st) => (
            <tr key={st.propertyId}>
              <td className="py-2.5 px-3 align-top">
                <div className="font-medium text-[var(--wiki-text)]">{st.propertyLabel}</div>
                <div className="font-wiki-mono text-[11px] text-[var(--wiki-text-muted)]">
                  {st.propertyId}
                </div>
              </td>
              <td className="py-2.5 px-3 align-top text-[var(--wiki-text)]">
                <div>{st.value}</div>
                {st.qualifier && (
                  <div className="text-xs text-[var(--wiki-text-muted)] mt-0.5">
                    Calificador: {st.qualifier}
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </ModalShell>
);

export const MediaViewerModal: React.FC<{
  media: MediaPreviewData;
  onClose: () => void;
}> = ({ media, onClose }) => (
  <ModalShell onClose={onClose} title={media.title} maxWidth="max-w-3xl">
    <div className="bg-[var(--wiki-surface)] border border-[var(--wiki-border-light)] rounded p-4 flex items-center justify-center min-h-[240px]">
      {media.type === 'svg-logo' ? (
        <div className="bg-white p-10 rounded border border-[var(--wiki-border-light)]">
          <Google2026LogoSvg className="w-64 sm:w-80 h-auto" />
        </div>
      ) : (
        <img
          src={media.src}
          alt={media.alt || media.caption}
          referrerPolicy="no-referrer"
          className="max-h-[52vh] w-auto object-contain rounded"
        />
      )}
    </div>
    <div className="mt-4 space-y-2 text-sm">
      <p className="font-medium text-[var(--wiki-text)]">{media.caption}</p>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--wiki-text-muted)]">
        <span>Fecha: {media.date}</span>
        <span aria-hidden="true">·</span>
        <span>Fuente: {media.author}</span>
        <span aria-hidden="true">·</span>
        <span className="font-wiki-mono">{media.resolution}</span>
        <span aria-hidden="true">·</span>
        <span>Licencia CC BY-SA 4.0</span>
      </div>
    </div>
  </ModalShell>
);

export const GeoHackModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyCoords = async () => {
    try {
      await navigator.clipboard.writeText(INFOBOX_DATA.coordenadasDec);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <ModalShell onClose={onClose} title="GeoHack · Googleplex (Mountain View, California)">
      <div className="space-y-4 text-sm">
        <div className="p-4 rounded border border-[var(--wiki-border-light)] bg-[var(--wiki-surface)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-xs text-[var(--wiki-text-muted)]">Coordenadas geográficas</p>
            <p className="font-wiki-mono text-base font-medium text-[var(--wiki-text)] mt-0.5 tabular-nums">
              {INFOBOX_DATA.coordenadas}
            </p>
            <p className="font-wiki-mono text-xs text-[var(--wiki-text-muted)] tabular-nums">
              Decimal: {INFOBOX_DATA.coordenadasDec}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyCoords}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded border border-[var(--wiki-border)] bg-[var(--wiki-bg)] hover:bg-[var(--wiki-surface-alt)] transition-colors self-start"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copiadas' : 'Copiar decimal'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded border border-[var(--wiki-border-light)]">
            <p className="font-semibold text-[var(--wiki-text)]">Dirección postal</p>
            <p className="text-[var(--wiki-text-muted)] mt-1">
              1600 Amphitheatre Parkway, Mountain View, CA 94043, Estados Unidos
            </p>
          </div>
          <div className="p-3 rounded border border-[var(--wiki-border-light)]">
            <p className="font-semibold text-[var(--wiki-text)]">Campus vinculados</p>
            <p className="text-[var(--wiki-text-muted)] mt-1">
              Googleplex Central · Bay View · Charleston East
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href="https://www.openstreetmap.org/?mlat=37.422056&mlon=-122.084444#map=16/37.422056/-122.084444"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded bg-[var(--wiki-accent)] hover:bg-[var(--wiki-accent-hover)] text-[var(--wiki-accent-fg)] transition-colors"
          >
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Abrir en OpenStreetMap</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </ModalShell>
  );
};

export const InstallAppModal: React.FC<{ onClose: () => void }> = ({ onClose }) => (
  <ModalShell onClose={onClose} title="Aplicación móvil oficial de scanerbook GIA">
    <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
      <div className="p-4 rounded border border-[var(--wiki-border)] bg-white text-neutral-900 shrink-0 flex flex-col items-center">
        <QrCodeSvg className="w-28 h-28" />
        <span className="text-[11px] font-medium text-neutral-600 mt-2">
          Escanea para descargar
        </span>
      </div>
      <div className="space-y-3 text-sm">
        <div className="flex items-center gap-2 font-semibold text-[var(--wiki-text)]">
          <BookOpen className="w-5 h-5 text-[#00f5c4]" />
          <span>Experiencia de lectura en el ciberespacio</span>
        </div>
        <ul className="space-y-1.5 text-xs text-[var(--wiki-text-muted)] list-disc pl-4">
          <li>Listas de lectura y catálogo cibernético para consultar títulos en cualquier lugar.</li>
          <li>Modo Matrix Neón, Ciberespacio y tipografía adaptable para lectura prolongada.</li>
          <li>Síntesis de voz y convertidores de arquitectura informática integrados.</li>
        </ul>
        <div className="flex flex-wrap gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded bg-[var(--wiki-accent)] hover:bg-[var(--wiki-accent-hover)] text-[var(--wiki-accent-fg)] transition-colors"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Acceder a la app de scanerbook GIA</span>
          </button>
        </div>
      </div>
    </div>
  </ModalShell>
);

export const LanguageModal: React.FC<{
  activeLang: LanguageEdition;
  onSelectLang: (lang: LanguageEdition) => void;
  onClose: () => void;
}> = ({ activeLang, onSelectLang, onClose }) => (
  <ModalShell onClose={onClose} title="Idioma · Ediciones de scanerbook GIA">
    <div className="flex items-center gap-2 text-xs text-[var(--wiki-text-muted)] mb-4">
      <Languages className="w-4 h-4" aria-hidden="true" />
      <span>Selecciona una edición lingüística para previsualizar el encabezado e introducción.</span>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      {LANGUAGE_EDITIONS.map((lang) => {
        const isCurrent = lang.code === activeLang.code;
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => {
              onSelectLang(lang);
              onClose();
            }}
            className={`text-left p-3 rounded border transition-colors ${
              isCurrent
                ? 'border-[var(--wiki-accent)] bg-[var(--wiki-surface)]'
                : 'border-[var(--wiki-border-light)] hover:bg-[var(--wiki-surface)]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-sm text-[var(--wiki-text)]">{lang.nativeName}</span>
              <span className="font-wiki-mono text-[11px] uppercase text-[var(--wiki-text-muted)]">
                {lang.code}
              </span>
            </div>
            <p className="text-xs text-[var(--wiki-text-muted)] mt-0.5">{lang.spanishName}</p>
          </button>
        );
      })}
    </div>
  </ModalShell>
);

export const ReferencePopover: React.FC<{
  refId: number;
  referencesList?: ReferenceItem[];
  liftAbovePlayer?: boolean;
  onJumpToReferences: (refId: number) => void;
  onClose: () => void;
}> = ({ refId, referencesList = REFERENCES, liftAbovePlayer = false, onJumpToReferences, onClose }) => {
  const ref = referencesList.find((r) => r.id === refId);
  if (!ref) return null;

  return (
    <div
      role="dialog"
      aria-label={`Referencia ${refId}`}
      className={`fixed right-5 z-40 w-[min(92vw,400px)] rounded-md border border-[var(--wiki-border)] bg-[var(--wiki-bg)] shadow-xl p-4 text-sm no-print ${
        liftAbovePlayer ? 'bottom-20' : 'bottom-5'
      }`}
    >
      <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-[var(--wiki-border-light)]">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--wiki-text)]">
          <BookMarked className="w-3.5 h-3.5 text-[var(--wiki-accent)]" aria-hidden="true" />
          <span>Referencia [{ref.id}]</span>
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar vista previa de referencia"
          className="p-1 rounded text-[var(--wiki-text-muted)] hover:bg-[var(--wiki-surface-alt)]"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
      <p className="text-xs text-[var(--wiki-text)] leading-relaxed">
        {ref.authors && <span className="font-medium">{ref.authors}. </span>}
        <span>«{ref.title}». </span>
        <em className="text-[var(--wiki-text-muted)]">{ref.publication}</em>
        <span> ({ref.date}).</span>
      </p>
      <div className="flex items-center justify-between gap-3 mt-3 pt-2 border-t border-[var(--wiki-border-light)]">
        <button
          type="button"
          onClick={() => onJumpToReferences(ref.id)}
          className="text-xs font-medium text-[var(--wiki-link)] hover:underline"
        >
          Ir a la sección Referencias →
        </button>
        <a
          href={ref.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs text-[var(--wiki-text-muted)] hover:text-[var(--wiki-link)]"
        >
          <span>Fuente</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
};
