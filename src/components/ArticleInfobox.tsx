import React, { useState } from 'react';
import { MapPin, ExternalLink, ChevronDown, ChevronUp, Database, Building2, BookOpen, History, Dna, Layers } from 'lucide-react';
import { INFOBOX_DATA, IMAGES } from '../data/googleArticleData';
import { Google2026LogoSvg, UsFlagIcon } from './WikiMarks';

export interface MediaPreviewData {
  id: string;
  title: string;
  caption: string;
  resolution: string;
  author: string;
  date: string;
  type: 'svg-logo' | 'photo';
  src?: string;
  alt?: string;
}

interface ArticleInfoboxProps {
  variant?: 'portada' | 'google-history';
  onCitationClick: (refId: number, e: React.MouseEvent) => void;
  onOpenMedia: (media: MediaPreviewData) => void;
  onOpenGeoHack: () => void;
  onOpenWikidata: () => void;
  onTermClick: (term: string, targetSection?: string) => void;
  onOpenGoogleHistory?: () => void;
  onOpenBioLibrary?: () => void;
  onOpenResearch?: () => void;
}

export const ArticleInfobox: React.FC<ArticleInfoboxProps> = ({
  variant = 'portada',
  onCitationClick,
  onOpenMedia,
  onOpenGeoHack,
  onOpenWikidata,
  onTermClick,
  onOpenGoogleHistory,
  onOpenBioLibrary,
  onOpenResearch,
}) => {
  const [showFullProducts, setShowFullProducts] = useState(false);
  const [hqImgError, setHqImgError] = useState(false);

  if (variant === 'portada') {
    return (
      <aside
        id="infobox"
        aria-label="Ficha de entidad: scanerbook GIA"
        className="border border-[var(--wiki-border)] bg-[var(--wiki-surface)] text-[13px] leading-snug rounded-sm overflow-hidden"
      >
        <div className="bg-[var(--wiki-surface-alt)] px-3 py-2 text-center border-b border-[var(--wiki-border)]">
          <h2 className="font-semibold text-[15px] text-[var(--wiki-text)]">
            scanerbook GIA
          </h2>
        </div>

        <div className="px-4 pt-4 pb-3 border-b border-[var(--wiki-border-light)] text-center bg-[var(--wiki-bg)]/60">
          <div className="inline-flex flex-col items-center p-1">
            <div className="bg-white/95 px-4 py-2.5 rounded-xl border border-[#00f5c4]/45 flex items-center justify-center shadow-[0_0_18px_rgba(0,245,196,0.2)]">
              <img
                src="/logo.png"
                alt="Logo oficial de scanerbook GIA"
                className="w-40 h-auto object-contain"
              />
            </div>
            <span className="mt-2.5 text-xs text-[var(--wiki-text-muted)]">
              GIA es la IA oficial de Scaner; es el libro de la IA de Scaner.
            </span>
          </div>
        </div>

        <dl className="divide-y divide-[var(--wiki-border-light)]">
          <div className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
            <dt className="font-semibold text-[var(--wiki-text)]">Ecosistema</dt>
            <dd className="text-[var(--wiki-text)]">Scaner · scanerbook GIA</dd>
          </div>
          <div className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
            <dt className="font-semibold text-[var(--wiki-text)]">Librería Bio</dt>
            <dd>
              <button
                type="button"
                onClick={onOpenBioLibrary}
                className="inline-flex items-center gap-1 text-[var(--wiki-link)] hover:underline text-left font-medium"
              >
                <Dna className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Librería BIO-ADN-CMH-IA</span>
              </button>
            </dd>
          </div>
          <div className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
            <dt className="font-semibold text-[var(--wiki-text)]">Investigación</dt>
            <dd>
              <button
                type="button"
                onClick={onOpenResearch}
                className="inline-flex items-center gap-1 text-[var(--wiki-link)] hover:underline text-left font-medium"
              >
                <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Nuestras investigaciones</span>
              </button>
            </dd>
          </div>
          <div className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
            <dt className="font-semibold text-[var(--wiki-text)]">Fuente científica</dt>
            <dd className="text-[var(--wiki-text)]">UniProtKB · GRCh38</dd>
          </div>
          <div className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
            <dt className="font-semibold text-[var(--wiki-text)]">Proyección</dt>
            <dd className="text-[var(--wiki-text)]">
              De la Librería BIO-ADN-CMH-IA nacerá Gameta con toda nuestra información.
            </dd>
          </div>
        </dl>

        {onOpenGoogleHistory && (
          <div className="p-3 bg-[var(--wiki-surface-alt)]/70 border-t border-[var(--wiki-border-light)]">
            <button
              type="button"
              onClick={onOpenGoogleHistory}
              className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold rounded border border-[var(--wiki-accent)] text-[var(--wiki-accent)] hover:bg-[var(--wiki-accent)] hover:text-[var(--wiki-accent-fg)] transition-colors"
            >
              <History className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Historial de Google</span>
            </button>
          </div>
        )}
      </aside>
    );
  }

  return (
    <aside
      id="infobox"
      aria-label="Ficha de entidad: Google LLC"
      className="border border-[var(--wiki-border)] bg-[var(--wiki-surface)] text-[13px] leading-snug rounded-sm overflow-hidden"
    >
      {/* Infobox Header */}
      <div className="bg-[var(--wiki-surface-alt)] px-3 py-2 text-center border-b border-[var(--wiki-border)]">
        <h2 className="font-semibold text-[15px] text-[var(--wiki-text)]">
          Google LLC
        </h2>
      </div>

      {/* Logo Slot */}
      <div className="px-4 pt-4 pb-3 border-b border-[var(--wiki-border-light)] text-center bg-[var(--wiki-bg)]/60">
        <button
          type="button"
          onClick={() =>
            onOpenMedia({
              id: 'google-2026-logo',
              title: 'Google 2026 logo.svg',
              caption: 'Logo de Google LLC',
              resolution: 'SVG vectorial escalable',
              author: 'Google LLC',
              date: '2026',
              type: 'svg-logo',
            })
          }
          className="group inline-flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wiki-accent)] rounded p-1"
          aria-label="Logotipo de Google LLC"
        >
          <div className="bg-white px-5 py-2.5 rounded border border-[var(--wiki-border-light)] group-hover:border-[var(--wiki-accent)] transition-colors flex items-center justify-center">
            <Google2026LogoSvg className="w-36 h-auto" />
          </div>
          <span className="mt-2 text-xs text-[var(--wiki-text-muted)] group-hover:text-[var(--wiki-link)] transition-colors">
            Archivo histórico: Google LLC
          </span>
        </button>
      </div>

      {/* Campus HQ Photo */}
      <div className="px-3 py-3 border-b border-[var(--wiki-border-light)] text-center">
        <button
          type="button"
          onClick={() =>
            onOpenMedia({
              id: 'googleplex-hq',
              title: 'Googleplex HQ Mountain View.jpg',
              caption: IMAGES.googleplex.caption,
              resolution: IMAGES.googleplex.resolution,
              author: IMAGES.googleplex.author,
              date: IMAGES.googleplex.date,
              type: 'photo',
              src: IMAGES.googleplex.src,
              alt: IMAGES.googleplex.alt,
            })
          }
          className="group block w-full text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wiki-accent)] rounded"
          aria-label="Ampliar fotografía de la sede central Googleplex"
        >
          {!hqImgError ? (
            <div className="aspect-video w-full overflow-hidden rounded-sm border border-[var(--wiki-border-light)] bg-[var(--wiki-surface-alt)]">
              <img
                src={IMAGES.googleplex.src}
                alt={IMAGES.googleplex.alt}
                referrerPolicy="no-referrer"
                onError={() => setHqImgError(true)}
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
              />
            </div>
          ) : (
            <div className="aspect-video w-full rounded-sm border border-[var(--wiki-border)] bg-[var(--wiki-surface-alt)] flex flex-col items-center justify-center p-4 text-[var(--wiki-text-muted)]">
              <Building2 className="w-8 h-8 mb-1.5 opacity-70" />
              <span className="text-xs font-medium">Googleplex · Mountain View</span>
            </div>
          )}
          <span className="block mt-2 text-xs text-[var(--wiki-text-muted)] group-hover:text-[var(--wiki-link)] transition-colors">
            {INFOBOX_DATA.hqCaption}
          </span>
        </button>
      </div>

      {/* Key-Value Table */}
      <dl className="divide-y divide-[var(--wiki-border-light)]">
        <div className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
          <dt className="font-semibold text-[var(--wiki-text)]">Tipo</dt>
          <dd className="text-[var(--wiki-text)]">
            <button
              type="button"
              onClick={() => onTermClick('Filial', 'historia')}
              className="text-[var(--wiki-link)] hover:underline text-left"
            >
              {INFOBOX_DATA.tipo}
            </button>
          </dd>
        </div>

        <div className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
          <dt className="font-semibold text-[var(--wiki-text)]">Industria</dt>
          <dd className="text-[var(--wiki-text)] space-y-0.5">
            {INFOBOX_DATA.industrias.map((item) => (
              <div key={item}>
                <button
                  type="button"
                  onClick={() => onTermClick(item, 'productos')}
                  className="text-[var(--wiki-link)] hover:underline text-left"
                >
                  {item}
                </button>
              </div>
            ))}
          </dd>
        </div>

        <div className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
          <dt className="font-semibold text-[var(--wiki-text)]">Forma legal</dt>
          <dd className="text-[var(--wiki-text)]">{INFOBOX_DATA.formaLegal}</dd>
        </div>

        <div className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
          <dt className="font-semibold text-[var(--wiki-text)]">Fundación</dt>
          <dd className="text-[var(--wiki-text)] leading-relaxed">
            4 de septiembre de 1998{' '}
            <span className="text-[var(--wiki-text-muted)]">(28 años, 2 meses y 16 días)</span>{' '}
            en{' '}
            <button
              type="button"
              onClick={() => onTermClick('Menlo Park, California', 'historia')}
              className="text-[var(--wiki-link)] hover:underline"
            >
              Menlo Park
            </button>
            ,{' '}
            <button
              type="button"
              onClick={() => onTermClick('California', 'googleplex')}
              className="text-[var(--wiki-link)] hover:underline"
            >
              California
            </button>
            , <UsFlagIcon className="w-4 h-2.5 inline-block align-baseline mr-1" />
            <span>Estados Unidos</span>
          </dd>
        </div>

        <div className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
          <dt className="font-semibold text-[var(--wiki-text)]">Fundador</dt>
          <dd className="space-y-0.5">
            {INFOBOX_DATA.fundadores.map((f) => (
              <div key={f}>
                <button
                  type="button"
                  onClick={() => onTermClick(f, 'historia')}
                  className="text-[var(--wiki-link)] hover:underline text-left"
                >
                  {f}
                </button>
              </div>
            ))}
          </dd>
        </div>

        <div className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
          <dt className="font-semibold text-[var(--wiki-text)]">Nombres anteriores</dt>
          <dd className="text-[var(--wiki-text)]">{INFOBOX_DATA.nombresAnteriores}</dd>
        </div>

        <div className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
          <dt className="font-semibold text-[var(--wiki-text)]">Sede central</dt>
          <dd className="text-[var(--wiki-text)] leading-relaxed">
            <div>
              <button
                type="button"
                onClick={() => onTermClick('Googleplex', 'googleplex')}
                className="text-[var(--wiki-link)] hover:underline"
              >
                Googleplex
              </button>
            </div>
            <div>
              Mountain View, California (
              <UsFlagIcon className="w-4 h-2.5 inline-block align-baseline mr-1" />
              Estados Unidos)
            </div>
          </dd>
        </div>

        <div className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
          <dt className="font-semibold text-[var(--wiki-text)]">Área</dt>
          <dd className="text-[var(--wiki-text)]">{INFOBOX_DATA.area}</dd>
        </div>

        <div className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
          <dt className="font-semibold text-[var(--wiki-text)]">Personas clave</dt>
          <dd className="space-y-1 text-[var(--wiki-text)]">
            {INFOBOX_DATA.personasClave.map((person) => (
              <div key={person.name}>
                <button
                  type="button"
                  onClick={() => onTermClick(person.name, 'historia')}
                  className="text-[var(--wiki-link)] hover:underline text-left"
                >
                  {person.name}
                </button>{' '}
                <span className="text-[var(--wiki-text-muted)]">({person.role})</span>
              </div>
            ))}
          </dd>
        </div>

        <div className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
          <dt className="font-semibold text-[var(--wiki-text)]">Productos</dt>
          <dd className="space-y-1 text-[var(--wiki-text)]">
            {INFOBOX_DATA.productosPrincipales.map((prod) => (
              <div key={prod}>
                <button
                  type="button"
                  onClick={() => onTermClick(prod, 'productos')}
                  className="text-[var(--wiki-link)] hover:underline text-left"
                >
                  {prod}
                </button>
              </div>
            ))}

            <div>
              <button
                type="button"
                onClick={() => setShowFullProducts((v) => !v)}
                aria-expanded={showFullProducts}
                className="inline-flex items-center gap-1 py-0.5 text-xs font-medium text-[var(--wiki-link)] hover:underline"
              >
                <span>Lista completa</span>
                {showFullProducts ? (
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
            </div>

            {showFullProducts && (
              <div className="pt-1 pb-1 pl-2 border-l border-[var(--wiki-border)] space-y-0.5 text-xs">
                {INFOBOX_DATA.productosExtra.map((extra) => (
                  <div key={extra}>
                    <button
                      type="button"
                      onClick={() => onTermClick(extra, 'productos')}
                      className="text-[var(--wiki-link)] hover:underline text-left"
                    >
                      {extra}
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div>
              <button
                type="button"
                onClick={() => onTermClick('Waze', 'productos')}
                className="text-[var(--wiki-link)] hover:underline text-left"
              >
                Waze
              </button>
            </div>
            <div>
              <button
                type="button"
                onClick={() => onTermClick('YouTube', 'productos')}
                className="text-[var(--wiki-link)] hover:underline text-left"
              >
                YouTube
              </button>
            </div>
          </dd>
        </div>

        <div className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
          <dt className="font-semibold text-[var(--wiki-text)]">Empleados</dt>
          <dd className="text-[var(--wiki-text)] tabular-nums">
            {INFOBOX_DATA.empleados}
            <sup>
              <button
                type="button"
                onClick={(e) => onCitationClick(1, e)}
                className="text-[var(--wiki-link)] hover:underline ml-0.5"
                aria-label="Ver referencia 1"
              >
                [1]
              </button>
            </sup>
          </dd>
        </div>

        <div className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
          <dt className="font-semibold text-[var(--wiki-text)]">Empresa matriz</dt>
          <dd>
            <button
              type="button"
              onClick={() => onTermClick('Alphabet Inc.', 'historia')}
              className="text-[var(--wiki-link)] hover:underline text-left"
            >
              {INFOBOX_DATA.empresaMatriz}
            </button>
          </dd>
        </div>

        <div className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
          <dt className="font-semibold text-[var(--wiki-text)]">Miembro de</dt>
          <dd className="text-[var(--wiki-text)] leading-relaxed">
            {INFOBOX_DATA.miembroDe[0]}, {INFOBOX_DATA.miembroDe[1]}, {INFOBOX_DATA.miembroDe[2]} y{' '}
            {INFOBOX_DATA.miembroDe[3]}
          </dd>
        </div>

        <div className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
          <dt className="font-semibold text-[var(--wiki-text)]">Filiales</dt>
          <dd className="space-y-0.5">
            {INFOBOX_DATA.filiales.map((sub) => (
              <div key={sub}>
                <button
                  type="button"
                  onClick={() => onTermClick(sub, 'productos')}
                  className="text-[var(--wiki-link)] hover:underline text-left"
                >
                  {sub}
                </button>
              </div>
            ))}
          </dd>
        </div>

        <div className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
          <dt className="font-semibold text-[var(--wiki-text)]">Coordenadas</dt>
          <dd>
            <button
              type="button"
              onClick={onOpenGeoHack}
              className="inline-flex items-start gap-1 text-left font-wiki-mono text-[11.5px] text-[var(--wiki-link)] hover:underline tabular-nums"
            >
              <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                {INFOBOX_DATA.coordenadas} / {INFOBOX_DATA.coordenadasDec}
              </span>
            </button>
          </dd>
        </div>

        <div className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
          <dt className="font-semibold text-[var(--wiki-text)]">Sitio web</dt>
          <dd>
            <a
              href="https://about.google"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--wiki-link)] hover:underline"
            >
              <span>{INFOBOX_DATA.sitioWeb}</span>
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
            </a>
          </dd>
        </div>
      </dl>

      {/* Wikidata Footer */}
      <div className="px-3 py-2 bg-[var(--wiki-surface-alt)]/60 border-t border-[var(--wiki-border-light)] text-right">
        <button
          type="button"
          onClick={onOpenWikidata}
          className="inline-flex items-center gap-1.5 text-xs text-[var(--wiki-link)] hover:underline"
        >
          <Database className="w-3 h-3" aria-hidden="true" />
          <span>[editar datos en Wikidata]</span>
        </button>
      </div>
    </aside>
  );
};
