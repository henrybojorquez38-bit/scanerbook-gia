import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Menu,
  X,
  Sun,
  Moon,
  BookOpen,
  Bookmark,
  Check,
  Smartphone,
  Terminal,
  Sparkles,
  Binary,
  Maximize2,
  Minimize2,
  Dna,
  Layers,
  History,
  Settings,
  Languages,
  FileDown,
  Code2,
  Share2,
  Headphones,
  BookMarked,
  Cpu,
  ChevronDown,
  ChevronRight,
  Monitor,
  Home,
  ExternalLink,
  Newspaper,
  MessageSquare,
} from 'lucide-react';
import { WikipediaGlobeIcon } from './WikiMarks';
import { NeuralBitrateHud } from './NeuralBitrateHud';
import type { ReaderTelemetry } from '../hooks/useReaderTelemetry';
import type { ReadAloudStatus } from '../hooks/useReadAloud';

const LaptopGlobeIcon: React.FC<{ className?: string }> = ({ className = 'w-8 h-6' }) => (
  <svg
    viewBox="0 0 32 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Laptop screen frame */}
    <rect
      x="4.5"
      y="2"
      width="23"
      height="15.5"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.6"
      fill="rgba(0, 245, 196, 0.08)"
    />
    {/* Globe inside the laptop screen */}
    <circle
      cx="16"
      cy="9.75"
      r="5.1"
      stroke="#38bdf8"
      strokeWidth="1.35"
      fill="rgba(56, 189, 248, 0.16)"
    />
    <ellipse
      cx="16"
      cy="9.75"
      rx="2.3"
      ry="5.1"
      stroke="#38bdf8"
      strokeWidth="1.05"
    />
    <path d="M10.9 9.75h10.2" stroke="#38bdf8" strokeWidth="1.05" />
    <path
      d="M12.1 7.15h7.8M12.1 12.35h7.8"
      stroke="#38bdf8"
      strokeWidth="0.9"
      strokeOpacity="0.85"
    />
    {/* Laptop base */}
    <path
      d="M1.75 19.5h28.5l-1.35 2.1a1.2 1.2 0 0 1-1 .55H4.1a1.2 1.2 0 0 1-1-.55L1.75 19.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      fill="currentColor"
      fillOpacity="0.22"
    />
  </svg>
);

export type ReadingTheme =
  | 'light'
  | 'sepia'
  | 'dark'
  | 'obsidian'
  | 'terminal'
  | 'cyber-matrix';
export type TextSize = 'small' | 'standard' | 'large';
export type AccentChoice =
  | 'auto'
  | 'verde-ciat'
  | 'blue'
  | 'cyan'
  | 'green'
  | 'amber'
  | 'lilac'
  | 'crimson';
export type ContentWidth = 'standard' | 'wide';

interface WikiHeaderProps {
  showAppBanner: boolean;
  onDismissBanner: () => void;
  onOpenInstallModal: () => void;
  onOpenSearch: () => void;
  onOpenHexUnicodeTool: () => void;
  onOpenLanguage: () => void;
  onDownloadPdf: () => void;
  onOpenSource: () => void;
  onShare: () => void;
  onToggleReadAloud: () => void;
  viewMode: 'desktop' | 'mobile';
  onToggleViewMode: () => void;
  theme: ReadingTheme;
  onThemeChange: (theme: ReadingTheme) => void;
  accent: AccentChoice;
  onAccentChange: (accent: AccentChoice) => void;
  textSize: TextSize;
  onTextSizeChange: (size: TextSize) => void;
  contentWidth: ContentWidth;
  onContentWidthChange: (width: ContentWidth) => void;
  isSaved: boolean;
  savedArticles: { slug: string; title: string }[];
  onToggleSave: () => void;
  onSelectSavedArticle: (slug: string) => void;
  onNavigateSection: (sectionId: string) => void;
  activeSlug: string;
  onSelectTab: (slug: string) => void;
  telemetry: ReaderTelemetry;
  readAloudStatus: ReadAloudStatus;
  scrollProgress: number;
  onOpenGiaChat: () => void;
  giaChatOpen?: boolean;
}

const THEME_OPTIONS: {
  id: ReadingTheme;
  label: string;
  swatch: string;
  Icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'cyber-matrix', label: 'Ciber Matrix', swatch: '#030208', Icon: Binary },
  { id: 'obsidian', label: 'Obsidiana', swatch: '#060913', Icon: Sparkles },
  { id: 'terminal', label: 'Terminal', swatch: '#050505', Icon: Terminal },
  { id: 'dark', label: 'Oscuro', swatch: '#101418', Icon: Moon },
  { id: 'light', label: 'Claro', swatch: '#ffffff', Icon: Sun },
  { id: 'sepia', label: 'Sepia', swatch: '#fbf7ef', Icon: BookOpen },
];

const ACCENT_OPTIONS: { id: AccentChoice; label: string; color: string }[] = [
  { id: 'auto', label: 'Tema', color: 'linear-gradient(135deg, #00f5c4 33%, #fbbf24 33% 66%, #38bdf8 66%)' },
  { id: 'verde-ciat', label: 'Verde Ciat', color: '#00f5c4' },
  { id: 'lilac', label: 'Lila', color: '#c084fc' },
  { id: 'crimson', label: 'Rojo', color: '#ff2453' },
  { id: 'blue', label: 'Azul', color: '#38bdf8' },
  { id: 'cyan', label: 'Cian', color: '#0284c7' },
  { id: 'green', label: 'Verde', color: '#16a34a' },
  { id: 'amber', label: 'Ámbar', color: '#b45309' },
];

export const WikiHeader: React.FC<WikiHeaderProps> = ({
  showAppBanner,
  onDismissBanner,
  onOpenInstallModal,
  onOpenSearch,
  onOpenHexUnicodeTool,
  onOpenLanguage,
  onDownloadPdf,
  onOpenSource,
  onShare,
  onToggleReadAloud,
  viewMode,
  onToggleViewMode,
  theme,
  onThemeChange,
  accent,
  onAccentChange,
  textSize,
  onTextSizeChange,
  contentWidth,
  onContentWidthChange,
  isSaved,
  savedArticles,
  onToggleSave,
  onSelectSavedArticle,
  onNavigateSection,
  activeSlug,
  onSelectTab,
  telemetry,
  readAloudStatus,
  scrollProgress,
  onOpenGiaChat,
  giaChatOpen = false,
}) => {
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [settingsExpanded, setSettingsExpanded] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setUserMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  return (
    <div className="no-print">
      {showAppBanner && (
        <div
          role="region"
          aria-label="Presentación de la plataforma scanerbook GIA"
          className="border-b border-[var(--wiki-border-light)] bg-[var(--wiki-banner)] text-[var(--wiki-text)]"
        >
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3 min-w-0">
              <div className="w-11 h-11 rounded-lg border border-[#00f5c4]/45 bg-white/95 p-0.5 flex items-center justify-center shrink-0 overflow-hidden shadow-[0_0_12px_rgba(0,245,196,0.2)]">
                <img
                  src="/logo.png"
                  alt="Logo oficial de scanerbook GIA"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[var(--wiki-text-muted)]">
                  scanerbook GIA · Libro Oficial de la IA de Scaner
                </p>
                <p className="text-sm font-semibold text-[var(--wiki-text)] leading-snug">
                  ¡Bienvenido a scanerbook GIA! GIA es la IA oficial de Scaner; es el libro de la IA de Scaner.
                </p>
                <p className="text-xs text-[var(--wiki-text-muted)] mt-0.5 leading-relaxed">
                  Explora la biblioteca digital cibernética, conversa en español con GIA, consulta la Librería BIO-ADN-CMH-IA y Nuestras investigaciones.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
              <button
                type="button"
                onClick={onOpenInstallModal}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded bg-[var(--wiki-accent)] hover:bg-[var(--wiki-accent-hover)] text-[var(--wiki-accent-fg)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wiki-accent)]"
              >
                <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Instalar</span>
              </button>
              <button
                type="button"
                onClick={onDismissBanner}
                aria-label="Cerrar aviso de la aplicación"
                className="p-2 rounded text-[var(--wiki-text-muted)] hover:text-[var(--wiki-text)] hover:bg-[var(--wiki-surface-alt)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wiki-accent)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-30 border-b border-[var(--wiki-border-light)] bg-[var(--wiki-bg)]/95 backdrop-blur-sm">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3 md:gap-6">
          {/* Zone 1: Single-line Brand Wordmark with official logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              onSelectTab('google');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2.5 text-[var(--wiki-text)] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wiki-accent)] rounded"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#00f5c4]/45 bg-white/95 p-0.5 shadow-[0_0_12px_rgba(0,245,196,0.22)] shrink-0 overflow-hidden">
              <img
                src="/logo.png"
                alt="Logo de scanerbook GIA"
                className="w-full h-full object-contain"
              />
            </span>
            <span className="font-wiki-sans text-lg sm:text-xl font-bold tracking-tight bg-gradient-to-r from-[#00f5c4] via-cyan-400 to-amber-300 bg-clip-text text-transparent">
              scanerbook GIA
            </span>
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Navegación rápida del artículo"
            className="hidden lg:flex items-center gap-5 text-sm text-[var(--wiki-text-muted)]"
          >
            <button
              type="button"
              onClick={() => onSelectTab('libreria-bio-adn-cmh-ia')}
              className={`hover:text-[var(--wiki-link)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activeSlug === 'libreria-bio-adn-cmh-ia'
                  ? 'text-[var(--wiki-accent)] font-semibold'
                  : ''
              }`}
            >
              Librería BIO-ADN-CMH-IA
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('nuestras-investigaciones')}
              className={`hover:text-[var(--wiki-link)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activeSlug === 'nuestras-investigaciones'
                  ? 'text-[var(--wiki-accent)] font-semibold'
                  : ''
              }`}
            >
              Nuestras investigaciones
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('historial-de-google')}
              className={`hover:text-[var(--wiki-link)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activeSlug === 'historial-de-google'
                  ? 'text-[var(--wiki-accent)] font-semibold'
                  : ''
              }`}
            >
              Historial de Google
            </button>
            <button
              type="button"
              onClick={() => onSelectTab('referencias')}
              className={`hover:text-[var(--wiki-link)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 ${
                activeSlug === 'referencias'
                  ? 'text-[var(--wiki-accent)] font-semibold'
                  : ''
              }`}
            >
              Referencias
            </button>
          </nav>

          {/* Zone 3: HUD, Chat GIA, Matrix, Search & Menú de usuario */}
          <div className="flex items-center gap-2 shrink-0">
            <NeuralBitrateHud
              telemetry={telemetry}
              readAloudStatus={readAloudStatus}
              scrollProgress={scrollProgress}
            />

            <button
              type="button"
              onClick={onOpenGiaChat}
              aria-label="Abrir chat en español con GIA"
              title="Chatear con GIA (IA oficial de Scaner)"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] border text-xs font-semibold rounded-[var(--wiki-radius)] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wiki-accent)] ${
                giaChatOpen
                  ? 'border-[var(--wiki-accent)] bg-[var(--wiki-accent)] text-[var(--wiki-accent-fg)] shadow-[0_0_16px_rgba(0,245,196,0.4)]'
                  : 'border-[#00f5c4]/55 bg-[#00f5c4]/12 hover:bg-[#00f5c4]/22 text-[#00f5c4] shadow-[0_0_12px_rgba(0,245,196,0.2)]'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Chat GIA</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onThemeChange(theme === 'cyber-matrix' ? 'obsidian' : 'cyber-matrix')
              }
              aria-label="Alternar Ciberespacio Matrix"
              title={
                theme === 'cyber-matrix'
                  ? 'Ciberespacio Matrix activo (haz clic para alternar)'
                  : 'Activar Ciberespacio Matrix'
              }
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 min-h-[38px] border text-xs font-wiki-mono rounded-[var(--wiki-radius)] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wiki-accent)] ${
                theme === 'cyber-matrix'
                  ? 'border-purple-500 bg-purple-500/20 text-purple-200 shadow-[0_0_12px_rgba(168,85,247,0.4)]'
                  : 'border-[var(--wiki-border)] bg-[var(--wiki-surface)] hover:bg-[var(--wiki-surface-alt)] text-[var(--wiki-text-muted)]'
              }`}
            >
              <Binary className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
              <span className="hidden sm:inline">Matrix</span>
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Buscar en scanerbook GIA"
              className="inline-flex items-center gap-2 px-3 py-1.5 min-h-[38px] border border-[var(--wiki-border)] bg-[var(--wiki-surface)] hover:bg-[var(--wiki-surface-alt)] text-sm text-[var(--wiki-text-muted)] rounded-[var(--wiki-radius)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wiki-accent)]"
            >
              <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Buscar</span>
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[11px] font-wiki-mono bg-[var(--wiki-bg)] border border-[var(--wiki-border-light)] rounded text-[var(--wiki-text-muted)]">
                /
              </kbd>
            </button>

            <div className="relative" ref={menuRef}>
              <button
                type="button"
                onClick={() => setUserMenuOpen((prev) => !prev)}
                aria-expanded={userMenuOpen}
                aria-haspopup="menu"
                aria-label="Menú principal y ajustes"
                title="Menú de plataforma, herramientas y ajustes"
                className={`inline-flex items-center justify-center gap-2 px-3 py-1.5 min-h-[38px] border text-sm font-medium rounded-[var(--wiki-radius)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wiki-accent)] ${
                  userMenuOpen
                    ? 'border-[var(--wiki-accent)] bg-[var(--wiki-accent)] text-[var(--wiki-accent-fg)]'
                    : 'border-[var(--wiki-border)] bg-[var(--wiki-bg)] hover:bg-[var(--wiki-surface)] text-[var(--wiki-text)]'
                }`}
              >
                {userMenuOpen ? (
                  <X className="w-5 h-5 shrink-0" aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5 shrink-0 text-[#00f5c4]" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">Menú</span>
              </button>

              {userMenuOpen && (
                <div
                  role="menu"
                  aria-label="Menú ordenado de la plataforma y ajustes"
                  className="absolute right-0 mt-2 w-[min(92vw,340px)] max-h-[82vh] overflow-y-auto rounded-md border border-[var(--wiki-border)] bg-[var(--wiki-bg)] shadow-2xl p-4 z-50 text-sm space-y-4"
                >
                  {/* 1. Ordered Platform Sections */}
                  <div>
                    <p className="text-[11px] font-wiki-mono uppercase tracking-wider text-[var(--wiki-text-muted)] mb-2">
                      Secciones de la plataforma
                    </p>
                    <div className="space-y-1">
                      <button
                        type="button"
                        onClick={() => {
                          onSelectTab('google');
                          setUserMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between py-2 px-2.5 rounded text-left transition-colors ${
                          activeSlug === 'google'
                            ? 'bg-[var(--wiki-surface-alt)] text-[var(--wiki-accent)] font-semibold border border-[var(--wiki-accent)]/40'
                            : 'hover:bg-[var(--wiki-surface)] text-[var(--wiki-text)]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <Home className="w-4 h-4 text-[#00f5c4] shrink-0" aria-hidden="true" />
                          <span>Vista principal · scanerbook GIA</span>
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onSelectTab('libreria-bio-adn-cmh-ia');
                          setUserMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between py-2 px-2.5 rounded text-left transition-colors ${
                          activeSlug === 'libreria-bio-adn-cmh-ia'
                            ? 'bg-[var(--wiki-surface-alt)] text-[var(--wiki-accent)] font-semibold border border-[var(--wiki-accent)]/40'
                            : 'hover:bg-[var(--wiki-surface)] text-[var(--wiki-text)]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <Dna className="w-4 h-4 text-[#00f5c4] shrink-0" aria-hidden="true" />
                          <span>Librería BIO-ADN-CMH-IA</span>
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onSelectTab('modulos-bio-adn-cmh-ia');
                          setUserMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between py-2 px-2.5 rounded text-left transition-colors ${
                          activeSlug === 'modulos-bio-adn-cmh-ia'
                            ? 'bg-[var(--wiki-surface-alt)] text-[var(--wiki-accent)] font-semibold border border-[var(--wiki-accent)]/40'
                            : 'hover:bg-[var(--wiki-surface)] text-[var(--wiki-text)]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <Cpu className="w-4 h-4 text-teal-300 shrink-0" aria-hidden="true" />
                          <span>Módulos de la Librería BIO-ADN-CMH-IA</span>
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onSelectTab('nuestras-investigaciones');
                          setUserMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between py-2 px-2.5 rounded text-left transition-colors ${
                          activeSlug === 'nuestras-investigaciones'
                            ? 'bg-[var(--wiki-surface-alt)] text-[var(--wiki-accent)] font-semibold border border-[var(--wiki-accent)]/40'
                            : 'hover:bg-[var(--wiki-surface)] text-[var(--wiki-text)]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <Layers className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                          <span>Nuestras investigaciones</span>
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onSelectTab('taurus-do-brasil');
                          setUserMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between py-2 px-2.5 rounded text-left transition-colors ${
                          activeSlug === 'taurus-do-brasil'
                            ? 'bg-[var(--wiki-surface-alt)] text-[var(--wiki-accent)] font-semibold border border-[var(--wiki-accent)]/40'
                            : 'hover:bg-[var(--wiki-surface)] text-[var(--wiki-text)]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <Sparkles className="w-4 h-4 text-[#00f5c4] shrink-0" aria-hidden="true" />
                          <span>Taurus do Brasil</span>
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onSelectTab('referencias');
                          setUserMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between py-2 px-2.5 rounded text-left transition-colors ${
                          activeSlug === 'referencias'
                            ? 'bg-[var(--wiki-surface-alt)] text-[var(--wiki-accent)] font-semibold border border-[var(--wiki-accent)]/40'
                            : 'hover:bg-[var(--wiki-surface)] text-[var(--wiki-text)]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <BookMarked className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                          <span>Referencias</span>
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onSelectTab('historial-de-google');
                          setUserMenuOpen(false);
                        }}
                        className={`w-full flex items-center justify-between py-2 px-2.5 rounded text-left transition-colors ${
                          activeSlug === 'historial-de-google'
                            ? 'bg-[var(--wiki-surface-alt)] text-[var(--wiki-accent)] font-semibold border border-[var(--wiki-accent)]/40'
                            : 'hover:bg-[var(--wiki-surface)] text-[var(--wiki-text)]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <History className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                          <span>Historial de Google</span>
                        </span>
                      </button>

                      <a
                        href="https://aistudio.google.com/u/2/apps/d5525661-bca6-43fc-87e7-c0470cafecf5?showPreview=true&showAssistant=true"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setUserMenuOpen(false)}
                        className="w-full flex items-center justify-between py-2 px-2.5 rounded text-left transition-colors border border-[var(--wiki-accent)]/30 bg-[var(--wiki-accent)]/10 hover:bg-[var(--wiki-accent)]/20 text-[var(--wiki-text)]"
                      >
                        <span className="inline-flex items-center gap-2.5 font-medium text-[var(--wiki-accent)]">
                          <Sparkles className="w-4 h-4 text-[#00f5c4] shrink-0" aria-hidden="true" />
                          <span>studio book GAMETA Ai</span>
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-[var(--wiki-text-muted)] shrink-0" aria-hidden="true" />
                      </a>

                      <a
                        href="https://kwoon-dojo-imperial.ai.studio"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setUserMenuOpen(false)}
                        className="w-full flex items-center justify-between py-2 px-2.5 rounded text-left transition-colors border border-[var(--wiki-accent)]/30 bg-[var(--wiki-accent)]/10 hover:bg-[var(--wiki-accent)]/20 text-[var(--wiki-text)]"
                      >
                        <span className="inline-flex items-center gap-2.5 font-medium text-[var(--wiki-accent)]">
                          <BookOpen className="w-4 h-4 text-[#00f5c4] shrink-0" aria-hidden="true" />
                          <span>art.artes marciales</span>
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-[var(--wiki-text-muted)] shrink-0" aria-hidden="true" />
                      </a>

                      <a
                        href="https://dragon-way-academy.ai.studio/"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setUserMenuOpen(false)}
                        className="w-full flex items-center justify-between py-2 px-2.5 rounded text-left transition-colors border border-[var(--wiki-accent)]/30 bg-[var(--wiki-accent)]/10 hover:bg-[var(--wiki-accent)]/20 text-[var(--wiki-text)]"
                      >
                        <span className="inline-flex items-center gap-2.5 font-medium text-[var(--wiki-accent)]">
                          <BookOpen className="w-4 h-4 text-[#00f5c4] shrink-0" aria-hidden="true" />
                          <span>studio de artes marciales</span>
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-[var(--wiki-text-muted)] shrink-0" aria-hidden="true" />
                      </a>

                      <a
                        href="https://aistudio.google.com/u/1/apps/e8819793-dfb1-4fa2-960d-7035872b6e9c?showPreview=true&showAssistant=true"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setUserMenuOpen(false)}
                        className="w-full flex items-center justify-between py-2 px-2.5 rounded text-left transition-colors border border-[var(--wiki-accent)]/30 bg-[var(--wiki-accent)]/10 hover:bg-[var(--wiki-accent)]/20 text-[var(--wiki-text)]"
                      >
                        <span className="inline-flex items-center gap-2.5 font-medium text-[var(--wiki-accent)]">
                          <Newspaper className="w-4 h-4 text-[#00f5c4] shrink-0" aria-hidden="true" />
                          <span>noticiero AI</span>
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-[var(--wiki-text-muted)] shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* 2. Reading & Document Tools (moved from portada) */}
                  <div className="pt-3 border-t border-[var(--wiki-border-light)]">
                    <p className="text-[11px] font-wiki-mono uppercase tracking-wider text-[var(--wiki-text-muted)] mb-2">
                      Herramientas de lectura
                    </p>
                    <div className="grid grid-cols-2 gap-1.5 text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          onOpenLanguage();
                        }}
                        className="inline-flex items-center gap-2 py-2 px-2.5 rounded border border-[var(--wiki-border-light)] hover:bg-[var(--wiki-surface)] text-[var(--wiki-text)] text-left transition-colors"
                      >
                        <Languages className="w-3.5 h-3.5 text-[var(--wiki-text-muted)] shrink-0" aria-hidden="true" />
                        <span>Idioma</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          onDownloadPdf();
                        }}
                        className="inline-flex items-center gap-2 py-2 px-2.5 rounded border border-[var(--wiki-border-light)] hover:bg-[var(--wiki-surface)] text-[var(--wiki-text)] text-left transition-colors"
                      >
                        <FileDown className="w-3.5 h-3.5 text-[var(--wiki-text-muted)] shrink-0" aria-hidden="true" />
                        <span>Descargar en PDF</span>
                      </button>

                      <button
                        type="button"
                        onClick={onToggleSave}
                        className={`inline-flex items-center gap-2 py-2 px-2.5 rounded border text-left transition-colors ${
                          isSaved
                            ? 'border-[var(--wiki-accent)] bg-[var(--wiki-surface)] text-[var(--wiki-accent)] font-medium'
                            : 'border-[var(--wiki-border-light)] hover:bg-[var(--wiki-surface)] text-[var(--wiki-text)]'
                        }`}
                      >
                        {isSaved ? (
                          <Check className="w-3.5 h-3.5 text-[var(--wiki-accent)] shrink-0" aria-hidden="true" />
                        ) : (
                          <Bookmark className="w-3.5 h-3.5 text-[var(--wiki-text-muted)] shrink-0" aria-hidden="true" />
                        )}
                        <span>{isSaved ? 'Guardado' : 'Guardar'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          onOpenSource();
                        }}
                        className="inline-flex items-center gap-2 py-2 px-2.5 rounded border border-[var(--wiki-border-light)] hover:bg-[var(--wiki-surface)] text-[var(--wiki-text)] text-left transition-colors"
                      >
                        <Code2 className="w-3.5 h-3.5 text-[var(--wiki-text-muted)] shrink-0" aria-hidden="true" />
                        <span>Ver código fuente</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          onShare();
                        }}
                        className="inline-flex items-center gap-2 py-2 px-2.5 rounded border border-[var(--wiki-border-light)] hover:bg-[var(--wiki-surface)] text-[var(--wiki-text)] text-left transition-colors"
                      >
                        <Share2 className="w-3.5 h-3.5 text-[var(--wiki-text-muted)] shrink-0" aria-hidden="true" />
                        <span>Compartir</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          onToggleReadAloud();
                          setUserMenuOpen(false);
                        }}
                        className={`inline-flex items-center gap-2 py-2 px-2.5 rounded border text-left transition-colors ${
                          readAloudStatus !== 'idle'
                            ? 'border-[var(--wiki-accent)] bg-[var(--wiki-accent)] text-[var(--wiki-accent-fg)] font-semibold'
                            : 'border-[var(--wiki-border-light)] hover:bg-[var(--wiki-surface)] text-[var(--wiki-text)]'
                        }`}
                      >
                        <Headphones className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span className="truncate">
                          {readAloudStatus === 'playing'
                            ? 'Pausar lectura'
                            : readAloudStatus === 'paused'
                            ? 'Reanudar lectura'
                            : 'Leer en voz alta'}
                        </span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false);
                        onOpenHexUnicodeTool();
                      }}
                      className="mt-1.5 w-full flex items-center justify-between py-2 px-2.5 rounded border border-[var(--wiki-border-light)] hover:bg-[var(--wiki-surface)] text-left text-xs transition-colors"
                    >
                      <span className="inline-flex items-center gap-2 text-[var(--wiki-text)] font-medium">
                        <Binary className="w-3.5 h-3.5 text-[var(--wiki-accent)]" aria-hidden="true" />
                        <span>Conversor Hex y Unicode</span>
                      </span>
                      <span className="text-[11px] font-wiki-mono text-[var(--wiki-text-muted)]">
                        0x / U+
                      </span>
                    </button>
                  </div>

                  {/* 3. Ajustes Button & Expandable Panel */}
                  <div className="pt-3 border-t border-[var(--wiki-border-light)]">
                    <button
                      type="button"
                      onClick={() => setSettingsExpanded((prev) => !prev)}
                      aria-expanded={settingsExpanded}
                      className="w-full flex items-center justify-between py-2 px-2.5 rounded border border-[var(--wiki-border)] bg-[var(--wiki-surface)] hover:bg-[var(--wiki-surface-alt)] text-[var(--wiki-text)] font-semibold transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Settings className="w-4 h-4 text-[var(--wiki-accent)]" aria-hidden="true" />
                        <span>Ajustes</span>
                      </span>
                      {settingsExpanded ? (
                        <ChevronDown className="w-4 h-4 text-[var(--wiki-text-muted)]" aria-hidden="true" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-[var(--wiki-text-muted)]" aria-hidden="true" />
                      )}
                    </button>

                    {settingsExpanded && (
                      <div className="mt-3 space-y-4 pt-2 border-t border-[var(--wiki-border-light)]">
                        {/* Background Colors / Theme Modes */}
                        <div>
                          <span className="block text-xs font-medium text-[var(--wiki-text-muted)] mb-2">
                            Color de fondo
                          </span>
                          <div className="grid grid-cols-2 gap-1.5">
                            {THEME_OPTIONS.map((opt) => {
                              const Icon = opt.Icon;
                              const active = theme === opt.id;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => onThemeChange(opt.id)}
                                  className={`inline-flex items-center gap-2 py-2 px-2.5 text-xs font-medium rounded border transition-colors ${
                                    active
                                      ? 'border-[var(--wiki-accent)] bg-[var(--wiki-surface)] text-[var(--wiki-text)]'
                                      : 'border-[var(--wiki-border-light)] text-[var(--wiki-text-muted)] hover:text-[var(--wiki-text)] hover:bg-[var(--wiki-surface)]'
                                  }`}
                                >
                                  <span
                                    className="w-3.5 h-3.5 rounded-sm border border-[var(--wiki-border)] shrink-0"
                                    style={{ backgroundColor: opt.swatch }}
                                    aria-hidden="true"
                                  />
                                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  <span className="truncate">{opt.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Accent Color for Buttons & Links */}
                        <div>
                          <span className="block text-xs font-medium text-[var(--wiki-text-muted)] mb-2">
                            Color de botones y enlaces
                          </span>
                          <div className="grid grid-cols-5 gap-1 p-1 rounded bg-[var(--wiki-surface)] border border-[var(--wiki-border-light)]">
                            {ACCENT_OPTIONS.map((opt) => {
                              const active = accent === opt.id;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => onAccentChange(opt.id)}
                                  title={`Acento: ${opt.label}`}
                                  className={`flex flex-col items-center gap-1 py-1.5 px-1 rounded text-[11px] font-medium transition-colors ${
                                    active
                                      ? 'bg-[var(--wiki-bg)] text-[var(--wiki-text)] shadow-sm border border-[var(--wiki-border)]'
                                      : 'text-[var(--wiki-text-muted)] hover:text-[var(--wiki-text)]'
                                  }`}
                                >
                                  <span
                                    className="w-3.5 h-3.5 rounded-full border border-black/15"
                                    style={{ background: opt.color }}
                                    aria-hidden="true"
                                  />
                                  <span className="truncate max-w-full">{opt.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Text Size */}
                        <div>
                          <span className="block text-xs font-medium text-[var(--wiki-text-muted)] mb-2">
                            Tamaño de texto
                          </span>
                          <div className="grid grid-cols-3 gap-1.5 p-1 rounded bg-[var(--wiki-surface)] border border-[var(--wiki-border-light)]">
                            {(
                              [
                                { id: 'small', label: 'Pequeño' },
                                { id: 'standard', label: 'Estándar' },
                                { id: 'large', label: 'Grande' },
                              ] as const
                            ).map((opt) => (
                              <button
                                key={opt.id}
                                type="button"
                                onClick={() => onTextSizeChange(opt.id)}
                                className={`py-1.5 px-2 text-xs font-medium rounded transition-colors ${
                                  textSize === opt.id
                                    ? 'bg-[var(--wiki-bg)] text-[var(--wiki-text)] shadow-sm border border-[var(--wiki-border)]'
                                    : 'text-[var(--wiki-text-muted)] hover:text-[var(--wiki-text)]'
                                }`}
                              >
                                {opt.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Reading Width */}
                        <div>
                          <span className="block text-xs font-medium text-[var(--wiki-text-muted)] mb-2">
                            Anchura de lectura
                          </span>
                          <div className="grid grid-cols-2 gap-1.5 p-1 rounded bg-[var(--wiki-surface)] border border-[var(--wiki-border-light)]">
                            <button
                              type="button"
                              onClick={() => onContentWidthChange('standard')}
                              className={`inline-flex items-center justify-center gap-1.5 py-1.5 px-2 text-xs font-medium rounded transition-colors ${
                                contentWidth === 'standard'
                                  ? 'bg-[var(--wiki-bg)] text-[var(--wiki-text)] shadow-sm border border-[var(--wiki-border)]'
                                  : 'text-[var(--wiki-text-muted)] hover:text-[var(--wiki-text)]'
                              }`}
                            >
                              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Estándar</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onContentWidthChange('wide')}
                              className={`inline-flex items-center justify-center gap-1.5 py-1.5 px-2 text-xs font-medium rounded transition-colors ${
                                contentWidth === 'wide'
                                  ? 'bg-[var(--wiki-bg)] text-[var(--wiki-text)] shadow-sm border border-[var(--wiki-border)]'
                                  : 'text-[var(--wiki-text-muted)] hover:text-[var(--wiki-text)]'
                              }`}
                            >
                              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Amplia</span>
                            </button>
                          </div>
                        </div>

                        {/* View mode toggle */}
                        <button
                          type="button"
                          onClick={() => {
                            onToggleViewMode();
                            setUserMenuOpen(false);
                          }}
                          className="w-full flex items-center justify-between py-2 px-2.5 rounded border border-[var(--wiki-border-light)] hover:bg-[var(--wiki-surface)] text-xs text-[var(--wiki-text)] transition-colors"
                        >
                          <span className="inline-flex items-center gap-2">
                            {viewMode === 'mobile' ? (
                              <Monitor className="w-3.5 h-3.5 text-[var(--wiki-accent)]" aria-hidden="true" />
                            ) : (
                              <Smartphone className="w-3.5 h-3.5 text-[var(--wiki-accent)]" aria-hidden="true" />
                            )}
                            <span>
                              {viewMode === 'mobile' ? 'Cambiar a Vista escritorio' : 'Cambiar a Vista móvil'}
                            </span>
                          </span>
                        </button>

                        {savedArticles.length > 0 && (
                          <div className="pt-1 space-y-1">
                            <p className="text-[11px] text-[var(--wiki-text-muted)]">
                              Artículos guardados ({savedArticles.length})
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {savedArticles.map((art) => (
                                <button
                                  key={art.slug}
                                  type="button"
                                  onClick={() => {
                                    onSelectSavedArticle(art.slug);
                                    setUserMenuOpen(false);
                                  }}
                                  className="text-xs text-[var(--wiki-link)] hover:underline"
                                >
                                  {art.title}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Developer & AI Companion Attribution */}
                  <div className="pt-2 border-t border-[var(--wiki-border-light)] text-[11px] text-[var(--wiki-text-muted)] space-y-0.5">
                    <div className="flex items-center gap-1.5 font-medium text-[var(--wiki-text)]">
                      <Binary className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                      <span>Scaner GIA · Arquitectura IA</span>
                    </div>
                    <p className="text-[10px] text-[var(--wiki-text-muted)] leading-relaxed">
                      scanerbook GIA · Para Henry Bojorquez
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Persistent Primary Tabs Bar (Desktop & Mobile) */}
        <div className="border-t border-[var(--wiki-border-light)] bg-[var(--wiki-surface)]/75">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 flex items-center gap-1.5 overflow-x-auto py-1.5">
            <button
              type="button"
              onClick={() => onSelectTab('google')}
              aria-current={activeSlug === 'google' ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 ${
                activeSlug === 'google'
                  ? 'border-[var(--wiki-accent)] bg-[var(--wiki-accent)] text-[var(--wiki-accent-fg)] font-semibold'
                  : 'border-transparent text-[var(--wiki-text-muted)] hover:text-[var(--wiki-text)] hover:bg-[var(--wiki-surface-alt)]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
              <span>scanerbook GIA · Portada</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('libreria-bio-adn-cmh-ia')}
              aria-current={activeSlug === 'libreria-bio-adn-cmh-ia' ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 ${
                activeSlug === 'libreria-bio-adn-cmh-ia'
                  ? 'border-[var(--wiki-accent)] bg-[var(--wiki-accent)] text-[var(--wiki-accent-fg)] font-semibold'
                  : 'border-[var(--wiki-border)]/70 bg-[var(--wiki-bg)]/60 text-[var(--wiki-text)] hover:border-[var(--wiki-accent)]'
              }`}
            >
              <Dna className="w-3.5 h-3.5 text-[#00f5c4]" aria-hidden="true" />
              <span>Librería BIO-ADN-CMH-IA</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('nuestras-investigaciones')}
              aria-current={activeSlug === 'nuestras-investigaciones' ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 ${
                activeSlug === 'nuestras-investigaciones'
                  ? 'border-[var(--wiki-accent)] bg-[var(--wiki-accent)] text-[var(--wiki-accent-fg)] font-semibold'
                  : 'border-[var(--wiki-border)]/70 bg-[var(--wiki-bg)]/60 text-[var(--wiki-text)] hover:border-[var(--wiki-accent)]'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
              <span>Nuestras investigaciones</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('historial-de-google')}
              aria-current={activeSlug === 'historial-de-google' ? 'page' : undefined}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 ${
                activeSlug === 'historial-de-google'
                  ? 'border-[var(--wiki-accent)] bg-[var(--wiki-accent)] text-[var(--wiki-accent-fg)] font-semibold'
                  : 'border-[var(--wiki-border)]/70 bg-[var(--wiki-bg)]/60 text-[var(--wiki-text)] hover:border-[var(--wiki-accent)]'
              }`}
            >
              <History className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
              <span>Historial de Google</span>
            </button>
          </div>

          {/* Direct External Portal Buttons below scanerbook GIA · Portada */}
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 pb-2 pt-0.5 flex flex-wrap items-center gap-2">
            <a
              href="https://aistudio.google.com/u/1/apps/eeb06a01-7c17-4c58-bfe8-74339089b33e?showPreview=true&showAssistant=true"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Acceder al sitio web externo"
              title="Acceder al sitio"
              className="group inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#00f5c4]/45 bg-[var(--wiki-bg)]/85 hover:border-[#00f5c4] hover:bg-[#00f5c4]/15 text-[#00f5c4] shadow-[0_0_12px_rgba(0,245,196,0.16)] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wiki-accent)]"
            >
              <LaptopGlobeIcon className="w-8 h-6 shrink-0" />
              <ExternalLink
                className="w-3 h-3 text-cyan-300/80 group-hover:text-[#00f5c4] transition-colors shrink-0"
                aria-hidden="true"
              />
            </a>

            <a
              href="https://aistudio.google.com/u/1/apps/3eaeba20-6a42-45a6-b132-4813480e9c6c?showPreview=true&showAssistant=true"
              target="_blank"
              rel="noopener noreferrer"
              title="Abrir la IA de literatura"
              className="group inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded border border-[#00f5c4]/45 bg-[var(--wiki-bg)]/85 hover:border-[#00f5c4] hover:bg-[#00f5c4]/15 text-[#00f5c4] shadow-[0_0_12px_rgba(0,245,196,0.16)] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--wiki-accent)]"
            >
              <span>la IA de literatura ✨</span>
              <ExternalLink
                className="w-3 h-3 text-cyan-300/80 group-hover:text-[#00f5c4] transition-colors shrink-0"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </header>
    </div>
  );
};
