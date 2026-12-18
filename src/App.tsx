import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import {
  Volume2,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Monitor,
  Smartphone,
  Info,
  ChevronsUpDown,
  ArrowLeft,
  Binary,
  History,
  Dna,
  Cpu,
  Layers,
  BookMarked,
  Sparkles,
  ArrowRight,
  MessageSquare,
} from 'lucide-react';
import {
  WikiHeader,
  type ReadingTheme,
  type TextSize,
  type AccentChoice,
  type ContentWidth,
} from './components/WikiHeader';
import { MatrixCyberSpaceBackground } from './components/MatrixCyberSpaceBackground';
import { ArticleInfobox, type MediaPreviewData } from './components/ArticleInfobox';
import {
  ReadingHistorySidebar,
  type ReadingHistoryItem,
} from './components/ReadingHistorySidebar';
import { ReadAloudBar } from './components/ReadAloudBar';
import { useReadAloud, type ReadSegment } from './hooks/useReadAloud';
import { useReaderTelemetry } from './hooks/useReaderTelemetry';
import { HexUnicodeModal } from './components/HexUnicodeModal';
import {
  SearchModal,
  SourceCodeModal,
  WikidataModal,
  MediaViewerModal,
  GeoHackModal,
  InstallAppModal,
  LanguageModal,
  ReferencePopover,
} from './components/ArticleModals';
import { MediaWikiBadge, WikimediaBadge } from './components/WikiMarks';
import { BioLibrarySection } from './components/BioLibrarySection';
import { ResearchSection } from './components/ResearchSection';
import { GiaChatPanel } from './components/GiaChatPanel';
import {
  PORTADA_SECTIONS,
  GOOGLE_HISTORY_SECTIONS,
  LANGUAGE_EDITIONS,
  type LanguageEdition,
} from './data/googleArticleData';
import { WIKI_ARTICLES, LINKABLE_ARTICLE_MAP } from './data/wikiArticles';

const HISTORY_STORAGE_KEY = 'wiki-reading-history-v1';
const SAVED_STORAGE_KEY = 'wiki-saved-articles-v1';

const GOOGLE_LEAD_SEGMENTS: { id: string; text: string }[] = [
  {
    id: 'google-lead-0',
    text: 'scanerbook GIA es la plataforma editorial y biblioteca cibernética de Scaner. GIA es la IA oficial de Scaner; es el libro de la IA de Scaner, diseñado para reunir conocimiento técnico, investigación del ecosistema, lectura guiada por voz, exportación en PDF e historial de lectura persistente en el ciberespacio.',
  },
  {
    id: 'google-lead-1',
    text: 'Desde su portada interactiva, scanerbook GIA conecta el catálogo tecnológico principal —sistemas operativos como Android, modelos multimodales como Google Gemini, infraestructura en la nube y estándares como Unicode y sistema hexadecimal— con nuevas líneas de conocimiento propio.',
  },
  {
    id: 'google-lead-2',
    text: 'La plataforma integra la pestaña Librería BIO-ADN-CMH-IA, una librería bio-inspirada de criaturas míticas para uso como herramienta de IA con modelos educativos y no organismos reales, apoyada en la fuente UniProtKB y módulos como Dragón Escupefuego, Kraken Gigante, Unicornio, Ave Fénix y Genoma Humano GRCh38.',
  },
  {
    id: 'google-lead-3',
    text: 'Asimismo, incorpora la sección Nuestras investigaciones con las fuentes propias del ecosistema: Sistemobile, Sistemobile DC, GAMETA, SXcaner, MSN Correo Digital, Mobile Store, Xtudio/Gadrael, Bot Táctico CODM y Librería BIO-ADN-CMH-IA, dejando claro que de esta librería bio nacerá Gameta con toda nuestra información.',
  },
  {
    id: 'google-lead-4',
    text: 'Con entorno visual Matrix en letras verde cian, ciudad cibernética de fondo, conversor hexadecimal y Unicode, telemetría de lectura y síntesis de voz en tiempo real, scanerbook GIA ofrece un espacio abierto y estructurado para el estudio continuo.',
  },
];

function loadInitialHistory(): ReadingHistoryItem[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed
          .filter(
            (item) =>
              item &&
              typeof item.slug === 'string' &&
              typeof item.title === 'string' &&
              WIKI_ARTICLES[item.slug]
          )
          .map((item) => ({
            ...item,
            title: WIKI_ARTICLES[item.slug].title,
            subtitle: WIKI_ARTICLES[item.slug].subtitle,
          }));
      }
    }
  } catch {
    // ignore storage errors
  }
  const initialArticle = WIKI_ARTICLES.google;
  return [
    {
      slug: initialArticle.slug,
      title: initialArticle.title,
      subtitle: initialArticle.subtitle,
      visitedAt: Date.now(),
    },
  ];
}

function loadSavedSlugs(): string[] {
  try {
    const raw = localStorage.getItem(SAVED_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
    if (localStorage.getItem('wiki-google-saved') === 'true') {
      return ['google'];
    }
  } catch {
    // ignore storage errors
  }
  return [];
}

export default function App() {
  const [showAppBanner, setShowAppBanner] = useState(true);
  const [theme, setTheme] = useState<ReadingTheme>(() => {
    try {
      const saved = localStorage.getItem('wiki-pref-theme');
      if (
        saved === 'cyber-matrix' ||
        saved === 'obsidian' ||
        saved === 'terminal' ||
        saved === 'dark' ||
        saved === 'sepia' ||
        saved === 'light'
      ) {
        return saved as ReadingTheme;
      }
    } catch {
      // ignore
    }
    return 'cyber-matrix';
  });
  const [accent, setAccent] = useState<AccentChoice>(() => {
    try {
      const saved = localStorage.getItem('wiki-pref-accent');
      if (
        saved === 'auto' ||
        saved === 'lilac' ||
        saved === 'crimson' ||
        saved === 'blue' ||
        saved === 'cyan' ||
        saved === 'green' ||
        saved === 'amber'
      ) {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'auto';
  });
  const [textSize, setTextSize] = useState<TextSize>(() => {
    try {
      const saved = localStorage.getItem('wiki-pref-size');
      if (saved === 'small' || saved === 'standard' || saved === 'large') return saved;
    } catch {
      // ignore
    }
    return 'standard';
  });
  const [contentWidth, setContentWidth] = useState<ContentWidth>(() => {
    try {
      const saved = localStorage.getItem('wiki-pref-width');
      if (saved === 'standard' || saved === 'wide') return saved;
    } catch {
      // ignore
    }
    return 'standard';
  });
function getSlugFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash.replace(/^#/, '').trim();
  if (!hash || hash === 'top' || hash === 'introduccion') return null;
  return WIKI_ARTICLES[hash] ? hash : null;
}

  const [activeSlug, setActiveSlug] = useState<string>(() => getSlugFromHash() ?? 'google');
  const [readingHistory, setReadingHistory] = useState<ReadingHistoryItem[]>(loadInitialHistory);
  const [savedSlugs, setSavedSlugs] = useState<string[]>(loadSavedSlugs);
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [activeLang, setActiveLang] = useState<LanguageEdition>(LANGUAGE_EDITIONS[0]);

  const currentArticle = WIKI_ARTICLES[activeSlug] || WIKI_ARTICLES.google;
  const isSaved = savedSlugs.includes(currentArticle.slug);

  // Collapsible sections state
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    const initialArticle = WIKI_ARTICLES[getSlugFromHash() ?? 'google'] || WIKI_ARTICLES.google;
    initialArticle.sections.forEach((s) => {
      initial[s.id] = true;
    });
    initial['referencias'] = true;
    return initial;
  });

  // Active TOC section tracking
  const [activeTocId, setActiveTocId] = useState<string>('introduccion');
  const [scrollProgress, setScrollProgress] = useState(0);

  // Modals & Popovers
  const [searchOpen, setSearchOpen] = useState(false);
  const [sourceOpen, setSourceOpen] = useState(false);
  const [wikidataOpen, setWikidataOpen] = useState(false);
  const [geoHackOpen, setGeoHackOpen] = useState(false);
  const [installOpen, setInstallOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [hexUnicodeOpen, setHexUnicodeOpen] = useState(false);
  const [giaChatOpen, setGiaChatOpen] = useState(false);
  const [activeMedia, setActiveMedia] = useState<MediaPreviewData | null>(null);
  const [previewRefId, setPreviewRefId] = useState<number | null>(null);
  const [highlightedRefId, setHighlightedRefId] = useState<number | null>(null);

  // Pronunciation audio state
  const [isSpeakingWord, setIsSpeakingWord] = useState(false);

  // Toast feedback
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  // Persist Reading History to localStorage whenever updated
  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(readingHistory));
    } catch {
      // ignore storage errors
    }
  }, [readingHistory]);

  // Record active article in readingHistory on navigation
  const recordHistoryVisit = useCallback((slug: string) => {
    const article = WIKI_ARTICLES[slug];
    if (!article) return;
    setReadingHistory((prev) => {
      const filtered = prev.filter((item) => item.slug !== slug);
      const next: ReadingHistoryItem[] = [
        {
          slug: article.slug,
          title: article.title,
          subtitle: article.subtitle,
          visitedAt: Date.now(),
        },
        ...filtered,
      ];
      return next.slice(0, 10);
    });
  }, []);

  // Ensure section is expanded (used by TOC & Read Aloud)
  const ensureSectionOpen = useCallback((sectionId: string) => {
    if (sectionId === 'introduccion') return;
    setExpandedSections((prev) => (prev[sectionId] ? prev : { ...prev, [sectionId]: true }));
  }, []);

  // Build speakable segments for Read Aloud
  const readSegments = useMemo<ReadSegment[]>(() => {
    const segs: ReadSegment[] = [];
    if (currentArticle.slug === 'google') {
      GOOGLE_LEAD_SEGMENTS.forEach((seg) => {
        segs.push({
          id: seg.id,
          sectionId: 'introduccion',
          sectionTitle: 'Introducción',
          text: seg.text,
        });
      });
    } else {
      currentArticle.leadParagraphs.forEach((p, idx) => {
        segs.push({
          id: `${currentArticle.slug}-lead-${idx}`,
          sectionId: 'introduccion',
          sectionTitle: 'Introducción',
          text: p,
        });
      });
    }

    currentArticle.sections.forEach((sec) => {
      sec.paragraphs.forEach((p, idx) => {
        segs.push({
          id: `${currentArticle.slug}-${sec.id}-${idx}`,
          sectionId: sec.id,
          sectionTitle: sec.title,
          text: p,
        });
      });
    });

    return segs;
  }, [currentArticle]);

  const readAloud = useReadAloud({
    segments: readSegments,
    onEnsureSectionOpen: ensureSectionOpen,
    onUnsupported: () =>
      showToast('Tu navegador no admite la lectura en voz alta mediante Web Speech API.'),
  });

  const telemetry = useReaderTelemetry({
    readAloudStatus: readAloud.status,
    activeSlug: currentArticle.slug,
  });

  // Navigate to an article slug
  const navigateToArticle = useCallback(
    (slug: string, options?: { skipHashUpdate?: boolean }) => {
      const target = WIKI_ARTICLES[slug];
      if (!target) return;
      readAloud.stop();
      setPreviewRefId(null);
      setActiveSlug(slug);
      setActiveLang(LANGUAGE_EDITIONS[0]);
      setExpandedSections(() => {
        const next: Record<string, boolean> = {};
        target.sections.forEach((s, idx) => {
          next[s.id] = viewMode === 'desktop' ? true : idx === 0;
        });
        next['referencias'] = target.slug === 'referencias' ? true : viewMode === 'desktop';
        return next;
      });
      if (typeof window !== 'undefined' && !options?.skipHashUpdate) {
        const nextHash = slug === 'google' ? '#top' : `#${slug}`;
        if (window.location.hash !== nextHash) {
          window.history.replaceState(null, '', nextHash);
        }
      }
      recordHistoryVisit(slug);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [readAloud, recordHistoryVisit, viewMode]
  );

  // Record direct hash visit on initial load (#taurus-do-brasil, etc.)
  useEffect(() => {
    const initialHashSlug = getSlugFromHash();
    if (initialHashSlug && initialHashSlug !== 'google') {
      recordHistoryVisit(initialHashSlug);
    }
  }, [recordHistoryVisit]);

  // Listen for URL hash changes (#taurus-do-brasil, etc.)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace(/^#/, '').trim();
      if (!hash || hash === 'top' || hash === 'introduccion') {
        if (activeSlug !== 'google') {
          navigateToArticle('google', { skipHashUpdate: true });
        }
        return;
      }
      if (WIKI_ARTICLES[hash] && hash !== activeSlug) {
        navigateToArticle(hash, { skipHashUpdate: true });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [activeSlug, navigateToArticle]);

  // Apply theme & accent tokens to <html> and persist preferences
  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('dark', 'sepia', 'obsidian', 'terminal', 'cyber-matrix');
    if (theme !== 'light') root.classList.add(theme);

    const isDarkSurface =
      theme === 'dark' ||
      theme === 'obsidian' ||
      theme === 'terminal' ||
      theme === 'cyber-matrix';

    if (accent === 'auto') {
      root.style.removeProperty('--wiki-accent');
      root.style.removeProperty('--wiki-accent-hover');
      root.style.removeProperty('--wiki-accent-fg');
    } else {
      const palette: Record<
        Exclude<AccentChoice, 'auto'>,
        { light: [string, string, string]; dark: [string, string, string] }
      > = {
        'verde-ciat': {
          light: ['#059669', '#047857', '#ffffff'],
          dark: ['#00f5c4', '#34d399', '#030208'],
        },
        lilac: {
          light: ['#9333ea', '#7e22ce', '#ffffff'],
          dark: ['#c084fc', '#e879f9', '#030208'],
        },
        crimson: {
          light: ['#e11d48', '#be123c', '#ffffff'],
          dark: ['#ff2453', '#fb7185', '#030208'],
        },
        blue: {
          light: ['#3366cc', '#2a4b8d', '#ffffff'],
          dark: ['#6b9eff', '#8fb6ff', '#0b1120'],
        },
        cyan: {
          light: ['#0369a1', '#075985', '#ffffff'],
          dark: ['#38bdf8', '#7dd3fc', '#060913'],
        },
        green: {
          light: ['#15803d', '#166534', '#ffffff'],
          dark: ['#4ade80', '#86efac', '#041208'],
        },
        amber: {
          light: ['#b45309', '#92400e', '#ffffff'],
          dark: ['#fbbf24', '#fcd34d', '#1c1204'],
        },
      };
      const [main, hover, fg] = isDarkSurface
        ? palette[accent].dark
        : palette[accent].light;
      root.style.setProperty('--wiki-accent', main);
      root.style.setProperty('--wiki-accent-hover', hover);
      root.style.setProperty('--wiki-accent-fg', fg);
    }

    try {
      localStorage.setItem('wiki-pref-theme', theme);
      localStorage.setItem('wiki-pref-accent', accent);
      localStorage.setItem('wiki-pref-size', textSize);
      localStorage.setItem('wiki-pref-width', contentWidth);
    } catch {
      // ignore storage errors
    }
  }, [theme, accent, textSize, contentWidth]);

  // Keyboard shortcut `/` to open search
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName || '')
      ) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, []);

  // Scroll progress & TOC spy
  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)));
      }

      const sectionIds = [
        'introduccion',
        ...currentArticle.sections.map((s) => s.id),
        ...(currentArticle.slug !== 'google' ? ['referencias'] : []),
      ];
      let current = 'introduccion';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = id;
          }
        }
      }
      setActiveTocId(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentArticle.sections, currentArticle.slug]);

  const handleToggleSave = () => {
    const next = isSaved
      ? savedSlugs.filter((s) => s !== currentArticle.slug)
      : [...savedSlugs, currentArticle.slug];
    setSavedSlugs(next);
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
      localStorage.setItem('wiki-google-saved', String(next.includes('google')));
    } catch {
      // ignore storage errors
    }
    showToast(
      !isSaved
        ? `Artículo «${currentArticle.title}» guardado en tu lista de lectura.`
        : `Artículo «${currentArticle.title}» retirado de tu lista de lectura.`
    );
  };

  const handleDownloadPdf = () => {
    showToast('Preparando versión imprimible en PDF...');
    setTimeout(() => {
      window.print();
    }, 250);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const articleTitle =
      currentArticle.slug === 'google' ? 'scanerbook GIA' : currentArticle.title;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${articleTitle} - scanerbook GIA`,
          text: currentArticle.subtitle,
          url: shareUrl,
        });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Enlace de scanerbook GIA copiado al portapapeles.');
    } catch {
      showToast(`Enlace listo: scanerbook.gia/${currentArticle.slug}`);
    }
  };

  const handlePlayPronunciation = () => {
    const word = currentArticle.slug === 'google' ? 'scanerbook GIA' : currentArticle.title;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      readAloud.stop();
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'es-ES';
      utterance.rate = 0.9;
      utterance.onstart = () => setIsSpeakingWord(true);
      utterance.onend = () => setIsSpeakingWord(false);
      utterance.onerror = () => setIsSpeakingWord(false);
      window.speechSynthesis.speak(utterance);
      showToast(`Reproduciendo pronunciación de ${word}`);
    } else {
      showToast(`Lectura de ${word} en ciberespacio`);
    }
  };

  const scrollToSection = useCallback(
    (sectionId: string) => {
      if (sectionId === 'infobox') {
        const el = document.getElementById('infobox');
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (sectionId === 'libreria-bio-adn-cmh-ia') {
        navigateToArticle('libreria-bio-adn-cmh-ia');
        return;
      }
      if (sectionId === 'modulos-bio' || sectionId === 'modulos-bio-adn-cmh-ia') {
        navigateToArticle('modulos-bio-adn-cmh-ia');
        return;
      }
      if (sectionId === 'nuestras-investigaciones') {
        navigateToArticle('nuestras-investigaciones');
        return;
      }
      if (sectionId === 'taurus-do-brasil') {
        navigateToArticle('taurus-do-brasil');
        return;
      }
      if (sectionId === 'referencias' && currentArticle.slug === 'google') {
        navigateToArticle('referencias');
        return;
      }
      const isPortadaSection = PORTADA_SECTIONS.some((s) => s.id === sectionId);
      const isGoogleHistorySection = GOOGLE_HISTORY_SECTIONS.some((s) => s.id === sectionId);

      if (
        !currentArticle.sections.some((s) => s.id === sectionId) &&
        sectionId !== 'referencias'
      ) {
        const targetArticle = isGoogleHistorySection
          ? 'historial-de-google'
          : isPortadaSection
          ? 'google'
          : 'google';
        navigateToArticle(targetArticle);
        setTimeout(() => {
          setExpandedSections((prev) => ({ ...prev, [sectionId]: true }));
          const el = document.getElementById(sectionId);
          if (el) {
            const y = el.getBoundingClientRect().top + window.scrollY - 72;
            window.scrollTo({ top: y, behavior: 'smooth' });
          }
        }, 60);
        return;
      }
      setExpandedSections((prev) => ({ ...prev, [sectionId]: true }));
      requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 72;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      });
    },
    [currentArticle, navigateToArticle]
  );

  const handleCitationClick = (refId: number, e: React.MouseEvent) => {
    e.preventDefault();
    setPreviewRefId((prev) => (prev === refId ? null : refId));
  };

  const handleJumpToReferences = (refId: number) => {
    setPreviewRefId(null);
    if (currentArticle.slug === 'google') {
      navigateToArticle('referencias');
      setTimeout(() => {
        const el = document.getElementById(`ref-item-${refId}`);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 88;
          window.scrollTo({ top: y, behavior: 'smooth' });
          setHighlightedRefId(refId);
          setTimeout(() => setHighlightedRefId(null), 2500);
        }
      }, 90);
      return;
    }
    setExpandedSections((prev) => ({ ...prev, referencias: true }));
    requestAnimationFrame(() => {
      const el = document.getElementById(`ref-item-${refId}`);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 88;
        window.scrollTo({ top: y, behavior: 'smooth' });
        setHighlightedRefId(refId);
        setTimeout(() => setHighlightedRefId(null), 2500);
      }
    });
  };

  // Handles clicking blue encyclopedic terms — opens linked article if available, otherwise scrolls to section
  const handleTermClick = (term: string, targetSection?: string) => {
    const linkedSlug = LINKABLE_ARTICLE_MAP[term];
    if (linkedSlug && linkedSlug !== currentArticle.slug) {
      navigateToArticle(linkedSlug);
      return;
    }
    if (targetSection) {
      scrollToSection(targetSection);
    }
    showToast(`Navegando a referencia de «${term}» en el artículo.`);
  };

  const toggleSection = (id: string) => {
    setExpandedSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAllSections = () => {
    const allOpen = currentArticle.sections.every((s) => expandedSections[s.id]);
    const nextState: Record<string, boolean> = {};
    currentArticle.sections.forEach((s) => {
      nextState[s.id] = !allOpen;
    });
    nextState['referencias'] = !allOpen;
    setExpandedSections(nextState);
  };

  const handleToggleViewMode = () => {
    const nextMode = viewMode === 'desktop' ? 'mobile' : 'desktop';
    setViewMode(nextMode);
    if (nextMode === 'mobile') {
      const collapsed: Record<string, boolean> = {};
      currentArticle.sections.forEach((s, idx) => {
        collapsed[s.id] = idx === 0;
      });
      collapsed['referencias'] = false;
      setExpandedSections(collapsed);
      showToast('Cambiado a Vista móvil (secciones contraídas).');
    } else {
      const expanded: Record<string, boolean> = {};
      currentArticle.sections.forEach((s) => {
        expanded[s.id] = true;
      });
      expanded['referencias'] = true;
      setExpandedSections(expanded);
      showToast('Cambiado a Vista de escritorio.');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRemoveHistoryEntry = (slug: string) => {
    setReadingHistory((prev) => prev.filter((item) => item.slug !== slug));
  };

  const handleClearHistory = () => {
    setReadingHistory([
      {
        slug: currentArticle.slug,
        title: currentArticle.title,
        subtitle: currentArticle.subtitle,
        visitedAt: Date.now(),
      },
    ]);
    showToast('Historial de lectura borrado.');
  };

  const renderParagraphWithCitations = (text: string) => {
    const parts = text.split(/(\[\d+\])/g);
    return parts.map((part, i) => {
      const match = part.match(/^\[(\d+)\]$/);
      if (match) {
        const num = Number(match[1]);
        return (
          <sup key={i}>
            <button
              type="button"
              onClick={(e) => handleCitationClick(num, e)}
              aria-label={`Ver referencia ${num}`}
              className="text-[var(--wiki-link)] hover:underline font-medium px-0.5 focus-visible:outline-2 focus-visible:outline-[var(--wiki-accent)] rounded"
            >
              [{num}]
            </button>
          </sup>
        );
      }
      return <React.Fragment key={i}>{part}</React.Fragment>;
    });
  };

  const proseSizeClass =
    textSize === 'small'
      ? 'text-[14.5px] leading-[1.68]'
      : textSize === 'large'
      ? 'text-[17.5px] leading-[1.75]'
      : 'text-[16px] leading-[1.72]';

  const savedArticlesList = useMemo(
    () =>
      savedSlugs
        .filter((s) => WIKI_ARTICLES[s])
        .map((s) => ({ slug: s, title: WIKI_ARTICLES[s].title })),
    [savedSlugs]
  );

  const activeSegmentId = readAloud.activeSegment?.id ?? null;

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="min-h-screen flex flex-col bg-[var(--wiki-bg)] text-[var(--wiki-text)] transition-colors duration-150 relative overflow-x-hidden"
      >
        {/* Universal Matrix Cyber Space Background */}
        <MatrixCyberSpaceBackground currentTheme={theme} />

        {/* Reading progress hairline */}
        <div
          className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none no-print"
          aria-hidden="true"
        >
          <div
            className="h-full bg-[var(--wiki-accent)] transition-transform duration-100 origin-left"
            style={{ transform: `scaleX(${scrollProgress / 100})` }}
          />
        </div>

        <WikiHeader
          showAppBanner={showAppBanner}
          onDismissBanner={() => setShowAppBanner(false)}
          onOpenInstallModal={() => setInstallOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenHexUnicodeTool={() => setHexUnicodeOpen(true)}
          onOpenLanguage={() => setLangOpen(true)}
          onDownloadPdf={handleDownloadPdf}
          onOpenSource={() => setSourceOpen(true)}
          onShare={handleShare}
          onToggleReadAloud={() => {
            if (readAloud.status === 'playing') {
              readAloud.pause();
            } else if (readAloud.status === 'paused') {
              readAloud.resume();
            } else {
              readAloud.startFromScroll();
            }
          }}
          viewMode={viewMode}
          onToggleViewMode={handleToggleViewMode}
          theme={theme}
          onThemeChange={setTheme}
          accent={accent}
          onAccentChange={setAccent}
          textSize={textSize}
          onTextSizeChange={setTextSize}
          contentWidth={contentWidth}
          onContentWidthChange={setContentWidth}
          isSaved={isSaved}
          savedArticles={savedArticlesList}
          onToggleSave={handleToggleSave}
          onSelectSavedArticle={navigateToArticle}
          onNavigateSection={scrollToSection}
          activeSlug={currentArticle.slug}
          onSelectTab={navigateToArticle}
          telemetry={telemetry}
          readAloudStatus={readAloud.status}
          scrollProgress={scrollProgress}
          onOpenGiaChat={() => setGiaChatOpen((prev) => !prev)}
          giaChatOpen={giaChatOpen}
        />

        {/* Main Layout Container */}
        <main
          className={`flex-1 w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 relative z-10 ${
            viewMode === 'mobile'
              ? 'max-w-[680px]'
              : contentWidth === 'wide'
              ? 'max-w-[1440px]'
              : 'max-w-[1280px]'
          }`}
        >
          <div
            className={
              viewMode === 'desktop'
                ? 'grid grid-cols-1 lg:grid-cols-[225px_minmax(0,1fr)] gap-8 items-start'
                : 'block'
            }
          >
            {/* Left Column: Sticky Table of Contents + Reading History (Desktop) */}
            {viewMode === 'desktop' && (
              <aside
                aria-label="Índice de contenidos e historial"
                className="hidden lg:block sticky top-20 text-[13px] no-print max-h-[calc(100vh-6rem)] overflow-y-auto pr-1"
              >
                <div className="pb-2.5 mb-2.5 border-b border-[var(--wiki-border-light)] flex items-center justify-between">
                  <span className="font-semibold text-[var(--wiki-text)]">Contenidos</span>
                  <button
                    type="button"
                    onClick={toggleAllSections}
                    title="Expandir o contraer todas las secciones"
                    className="text-xs text-[var(--wiki-link)] hover:underline inline-flex items-center gap-0.5"
                  >
                    <ChevronsUpDown className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
                <nav aria-label="Tabla de contenidos">
                  <ol className="space-y-1.5">
                    <li>
                      <button
                        type="button"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className={`text-left w-full py-0.5 transition-colors ${
                          activeTocId === 'introduccion'
                            ? 'font-semibold text-[var(--wiki-text)]'
                            : 'text-[var(--wiki-link)] hover:underline'
                        }`}
                      >
                        Inicio
                      </button>
                    </li>
                    {currentArticle.sections.map((sec, idx) => (
                      <li key={sec.id}>
                        <button
                          type="button"
                          onClick={() => scrollToSection(sec.id)}
                          className={`text-left w-full py-0.5 transition-colors leading-snug ${
                            activeTocId === sec.id
                              ? 'font-semibold text-[var(--wiki-text)]'
                              : 'text-[var(--wiki-link)] hover:underline'
                          }`}
                        >
                          <span className="tabular-nums text-[var(--wiki-text-muted)] mr-1.5 text-xs">
                            {idx + 1}.
                          </span>
                          <span>{sec.title}</span>
                        </button>
                      </li>
                    ))}
                    {currentArticle.slug !== 'google' && (
                      <li>
                        <button
                          type="button"
                          onClick={() => scrollToSection('referencias')}
                          className={`text-left w-full py-0.5 transition-colors ${
                            activeTocId === 'referencias'
                              ? 'font-semibold text-[var(--wiki-text)]'
                              : 'text-[var(--wiki-link)] hover:underline'
                          }`}
                        >
                          <span className="tabular-nums text-[var(--wiki-text-muted)] mr-1.5 text-xs">
                            {currentArticle.sections.length + 1}.
                          </span>
                          <span>Referencias</span>
                        </button>
                      </li>
                    )}
                  </ol>
                </nav>

                {currentArticle.slug === 'google' && (
                  <div className="mt-4 pt-3 border-t border-[var(--wiki-border-light)] space-y-1.5">
                    <p className="text-[11px] font-wiki-mono uppercase tracking-wider text-[var(--wiki-text-muted)] mb-1">
                      Secciones de la plataforma
                    </p>
                    <button
                      type="button"
                      onClick={() => navigateToArticle('libreria-bio-adn-cmh-ia')}
                      className="w-full inline-flex items-center gap-2 px-2.5 py-1.5 text-xs font-medium rounded border border-[var(--wiki-border-light)] bg-[var(--wiki-surface)] hover:border-[var(--wiki-accent)] text-[var(--wiki-text)] transition-colors text-left"
                    >
                      <Dna className="w-3.5 h-3.5 text-[#00f5c4] shrink-0" aria-hidden="true" />
                      <span className="truncate">Librería BIO-ADN-CMH-IA</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateToArticle('modulos-bio-adn-cmh-ia')}
                      className="w-full inline-flex items-center gap-2 px-2.5 py-1.5 text-xs font-medium rounded border border-[var(--wiki-border-light)] bg-[var(--wiki-surface)] hover:border-[var(--wiki-accent)] text-[var(--wiki-text)] transition-colors text-left"
                    >
                      <Cpu className="w-3.5 h-3.5 text-teal-300 shrink-0" aria-hidden="true" />
                      <span className="truncate">Módulos BIO-ADN-CMH-IA</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateToArticle('nuestras-investigaciones')}
                      className="w-full inline-flex items-center gap-2 px-2.5 py-1.5 text-xs font-medium rounded border border-[var(--wiki-border-light)] bg-[var(--wiki-surface)] hover:border-[var(--wiki-accent)] text-[var(--wiki-text)] transition-colors text-left"
                    >
                      <Layers className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                      <span className="truncate">Nuestras investigaciones</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateToArticle('taurus-do-brasil')}
                      className="w-full inline-flex items-center gap-2 px-2.5 py-1.5 text-xs font-medium rounded border border-[var(--wiki-border-light)] bg-[var(--wiki-surface)] hover:border-[var(--wiki-accent)] text-[var(--wiki-text)] transition-colors text-left"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#00f5c4] shrink-0" aria-hidden="true" />
                      <span className="truncate">Taurus do Brasil</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateToArticle('referencias')}
                      className="w-full inline-flex items-center gap-2 px-2.5 py-1.5 text-xs font-medium rounded border border-[var(--wiki-border-light)] bg-[var(--wiki-surface)] hover:border-[var(--wiki-accent)] text-[var(--wiki-text)] transition-colors text-left"
                    >
                      <BookMarked className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                      <span className="truncate">Referencias</span>
                    </button>
                  </div>
                )}

                {currentArticle.slug !== 'historial-de-google' && (
                  <div className="mt-4 pt-3 border-t border-[var(--wiki-border-light)]">
                    <button
                      type="button"
                      onClick={() => navigateToArticle('historial-de-google')}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-2.5 py-2 text-xs font-semibold rounded border border-[var(--wiki-border)] bg-[var(--wiki-surface)] hover:border-[var(--wiki-accent)] text-[var(--wiki-link)] transition-colors"
                    >
                      <History className="w-3.5 h-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                      <span>Historial de Google</span>
                    </button>
                  </div>
                )}

                {/* LocalStorage-backed Reading History Sidebar */}
                <ReadingHistorySidebar
                  history={readingHistory}
                  activeSlug={currentArticle.slug}
                  onSelectArticle={navigateToArticle}
                  onRemoveEntry={handleRemoveHistoryEntry}
                  onClearHistory={handleClearHistory}
                />
              </aside>
            )}

            {/* Center + Right Article Workspace */}
            <article
              id={currentArticle.slug === 'taurus-do-brasil' ? 'taurus-do-brasil' : undefined}
              className="min-w-0"
            >
              {/* Prominent Back button ("Atrás") in every section to return to main view */}
              {currentArticle.slug !== 'google' && (
                <div className="mb-4 no-print">
                  <button
                    type="button"
                    onClick={() => navigateToArticle('google')}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded border border-[var(--wiki-border)] bg-[var(--wiki-surface)] hover:border-[var(--wiki-accent)] hover:bg-[var(--wiki-surface-alt)] text-xs font-semibold text-[var(--wiki-accent)] transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Atrás · Volver a vista principal (scanerbook GIA)</span>
                  </button>
                </div>
              )}

              {/* Article Title & Subtitle / Hero with Official Logo on Portada */}
              <header id="introduccion" className="pb-4 border-b border-[var(--wiki-border)]">
                {currentArticle.slug === 'google' ? (
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="shrink-0 self-start rounded-xl border border-[#00f5c4]/45 bg-white/95 px-3 py-2 shadow-[0_0_24px_rgba(0,245,196,0.22)]">
                      <img
                        src="/logo.png"
                        alt="Logo oficial de scanerbook GIA"
                        className="h-20 sm:h-24 w-auto object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <h1 className="font-wiki-sans text-3xl sm:text-[2.35rem] font-bold tracking-tight text-[var(--wiki-text)] leading-tight text-balance">
                          <span className="bg-gradient-to-r from-[#00f5c4] via-teal-300 to-amber-300 bg-clip-text text-transparent">
                            scanerbook GIA
                          </span>
                        </h1>
                        {activeLang.code !== 'es' && (
                          <button
                            type="button"
                            onClick={() => setActiveLang(LANGUAGE_EDITIONS[0])}
                            className="text-xs font-medium text-[var(--wiki-link)] hover:underline whitespace-nowrap shrink-0"
                          >
                            Volver a Español
                          </button>
                        )}
                      </div>
                      <p className="mt-1.5 text-sm text-[var(--wiki-text-muted)] font-medium">
                        GIA es la IA oficial de Scaner; es el libro de la IA de Scaner.
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-2 no-print">
                        <button
                          type="button"
                          onClick={() => setGiaChatOpen(true)}
                          className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-md bg-[var(--wiki-accent)] hover:bg-[var(--wiki-accent-hover)] text-[var(--wiki-accent-fg)] shadow-[0_0_16px_rgba(0,245,196,0.28)] transition-colors"
                        >
                          <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Chatear con GIA en español</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-wrap items-baseline justify-between gap-4">
                      <h1 className="font-wiki-sans text-3xl sm:text-[2.35rem] font-bold tracking-tight text-[var(--wiki-text)] leading-tight text-balance">
                        <span className="bg-gradient-to-r from-[#00f5c4] via-teal-300 to-amber-300 bg-clip-text text-transparent">
                          {currentArticle.title}
                        </span>
                      </h1>
                    </div>
                    <p className="mt-1.5 text-sm text-[var(--wiki-text-muted)] font-medium">
                      {currentArticle.subtitle}
                    </p>
                  </>
                )}

                {(currentArticle.slug === 'unicode' ||
                  currentArticle.slug === 'sistema-hexadecimal') && (
                  <div className="mt-3 pt-2.5 border-t border-[var(--wiki-border-light)] flex items-center no-print">
                    <button
                      type="button"
                      onClick={() => setHexUnicodeOpen(true)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs sm:text-[13px] font-medium text-[var(--wiki-accent)] hover:bg-[var(--wiki-surface)] rounded transition-colors whitespace-nowrap shrink-0"
                    >
                      <Binary className="w-4 h-4" aria-hidden="true" />
                      <span>Conversor Hex / Unicode</span>
                    </button>
                  </div>
                )}
              </header>

              {/* Compact Reading History on mobile/tablet or Mobile View Mode */}
              <div className={viewMode === 'desktop' ? 'lg:hidden mt-4' : 'mt-4'}>
                <ReadingHistorySidebar
                  history={readingHistory}
                  activeSlug={currentArticle.slug}
                  onSelectArticle={navigateToArticle}
                  onRemoveEntry={handleRemoveHistoryEntry}
                  onClearHistory={handleClearHistory}
                  compact
                />
              </div>

              {/* Hatnotes / Disambiguation */}
              {currentArticle.slug === 'google' ? (
                <div className="mt-4 py-2.5 px-3.5 bg-[var(--wiki-surface)] border-y border-[var(--wiki-border-light)] text-[13px] italic text-[var(--wiki-text-muted)] space-y-1.5">
                  <p>
                    <strong className="not-italic text-[var(--wiki-text)]">scanerbook GIA</strong> presenta nuestra portada e investigaciones propias. Explora{' '}
                    <button
                      type="button"
                      onClick={() => navigateToArticle('libreria-bio-adn-cmh-ia')}
                      className="text-[var(--wiki-link)] hover:underline not-italic font-medium"
                    >
                      Librería BIO-ADN-CMH-IA
                    </button>{' '}
                    y{' '}
                    <button
                      type="button"
                      onClick={() => navigateToArticle('nuestras-investigaciones')}
                      className="text-[var(--wiki-link)] hover:underline not-italic font-medium"
                    >
                      Nuestras investigaciones
                    </button>
                    .
                  </p>
                  <div className="flex flex-wrap items-center gap-2 not-italic pt-0.5">
                    <span className="text-xs text-[var(--wiki-text-muted)]">
                      Archivo enciclopédico separado:
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateToArticle('historial-de-google')}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded border border-[var(--wiki-border)] bg-[var(--wiki-bg)] hover:border-[var(--wiki-accent)] text-[var(--wiki-link)] transition-colors"
                    >
                      <History className="w-3.5 h-3.5 text-amber-300" aria-hidden="true" />
                      <span>Historial de Google</span>
                    </button>
                  </div>
                </div>
              ) : (
                currentArticle.hatnotes.length > 0 && (
                  <div className="mt-4 py-2.5 px-3.5 bg-[var(--wiki-surface)] border-y border-[var(--wiki-border-light)] text-[13px] italic text-[var(--wiki-text-muted)] space-y-1">
                    {currentArticle.hatnotes.map((note, idx) => (
                      <p key={idx}>
                        {note.includes('Google.') ? (
                          <>
                            {note.replace('Google.', '')}
                            <button
                              type="button"
                              onClick={() => navigateToArticle('google')}
                              className="text-[var(--wiki-link)] hover:underline not-italic font-medium"
                            >
                              scanerbook GIA
                            </button>
                            .
                          </>
                        ) : (
                          note
                        )}
                      </p>
                    ))}
                  </div>
                )
              )}

              {/* Article Lead + Infobox Grid */}
              <div
                className={`mt-6 ${
                  viewMode === 'desktop'
                    ? 'grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_320px] gap-8 items-start'
                    : 'flex flex-col gap-6'
                }`}
              >
                {/* Main Lead + Sections Column */}
                <div
                  className={`min-w-0 ${
                    contentWidth === 'wide' ? 'max-w-[82ch]' : 'max-w-[70ch]'
                  } ${proseSizeClass}`}
                >
                  {currentArticle.slug === 'google' && activeLang.code !== 'es' ? (
                    <div className="mb-6 p-4 rounded border border-[var(--wiki-border)] bg-[var(--wiki-surface)]">
                      <p className="text-xs font-medium text-[var(--wiki-text-muted)] mb-2">
                        Vista previa en {activeLang.nativeName}
                      </p>
                      <p className="text-[var(--wiki-text)]">{activeLang.leadIntro}</p>
                    </div>
                  ) : null}

                  {currentArticle.slug === 'google' ? (
                    <div className="space-y-4">
                      <p
                        data-read-segment="google-lead-0"
                        className={`rounded transition-colors duration-200 ${
                          activeSegmentId === 'google-lead-0'
                            ? 'bg-[var(--wiki-highlight)] px-2 py-1 -mx-2'
                            : ''
                        }`}
                      >
                        <strong className="font-semibold">scanerbook GIA</strong>{' '}
                        <button
                          type="button"
                          onClick={handlePlayPronunciation}
                          aria-label="Escuchar pronunciación de scanerbook GIA"
                          className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-xs font-medium text-[var(--wiki-link)] hover:bg-[var(--wiki-surface)] align-baseline transition-colors"
                        >
                          <Volume2
                            className={`w-3.5 h-3.5 ${isSpeakingWord ? 'text-[var(--wiki-accent)]' : ''}`}
                            aria-hidden="true"
                          />
                          <span>(escuchar</span>
                          <Info className="w-3 h-3" aria-hidden="true" />
                          <span>)</span>
                        </button>{' '}
                        es la plataforma editorial y biblioteca cibernética oficial de Scaner.{' '}
                        <strong className="font-semibold">
                          GIA es la IA oficial de Scaner; es el libro de la IA de Scaner.
                        </strong>{' '}
                        Diseñada como un espacio de consulta continua en el ciberespacio, combina lectura interactiva por voz, historial de lectura persistente, exportación a PDF y herramientas técnicas de alta legibilidad.
                      </p>

                      {viewMode === 'mobile' && (
                        <div className="my-5">
                          <ArticleInfobox
                            variant="portada"
                            onCitationClick={handleCitationClick}
                            onOpenMedia={setActiveMedia}
                            onOpenGeoHack={() => setGeoHackOpen(true)}
                            onOpenWikidata={() => setWikidataOpen(true)}
                            onTermClick={handleTermClick}
                            onOpenGoogleHistory={() => navigateToArticle('historial-de-google')}
                            onOpenBioLibrary={() => navigateToArticle('libreria-bio-adn-cmh-ia')}
                            onOpenResearch={() => navigateToArticle('nuestras-investigaciones')}
                          />
                        </div>
                      )}

                      <p
                        data-read-segment="google-lead-1"
                        className={`rounded transition-colors duration-200 ${
                          activeSegmentId === 'google-lead-1'
                            ? 'bg-[var(--wiki-highlight)] px-2 py-1 -mx-2'
                            : ''
                        }`}
                      >
                        Su arquitectura de contenidos abarca documentación de sistemas y tecnología —como{' '}
                        <button
                          type="button"
                          onClick={() => handleTermClick('Android', 'sistemas-operativos')}
                          className="text-[var(--wiki-link)] hover:underline"
                        >
                          Android
                        </button>
                        ,{' '}
                        <button
                          type="button"
                          onClick={() => handleTermClick('Google Gemini', 'productos')}
                          className="text-[var(--wiki-link)] hover:underline"
                        >
                          Google Gemini
                        </button>
                        ,{' '}
                        <button
                          type="button"
                          onClick={() => handleTermClick('Unicode', 'productos')}
                          className="text-[var(--wiki-link)] hover:underline"
                        >
                          Unicode
                        </button>{' '}
                        y{' '}
                        <button
                          type="button"
                          onClick={() => handleTermClick('Sistema hexadecimal', 'infraestructura')}
                          className="text-[var(--wiki-link)] hover:underline"
                        >
                          Sistema hexadecimal
                        </button>
                        — junto con módulos especializados de investigación y modelado educativo.
                      </p>

                      <p
                        data-read-segment="google-lead-2"
                        className={`rounded transition-colors duration-200 ${
                          activeSegmentId === 'google-lead-2'
                            ? 'bg-[var(--wiki-highlight)] px-2 py-1 -mx-2'
                            : ''
                        }`}
                      >
                        En la pestaña{' '}
                        <button
                          type="button"
                          onClick={() => navigateToArticle('libreria-bio-adn-cmh-ia')}
                          className="text-[var(--wiki-link)] hover:underline font-medium"
                        >
                          Librería BIO-ADN-CMH-IA
                        </button>
                        , scanerbook GIA reúne una librería bio-inspirada de criaturas míticas para uso como herramienta de IA con modelos educativos y no organismos reales, respaldada por la fuente{' '}
                        <strong className="font-semibold">UniProtKB</strong>
                        <sup>
                          <button
                            type="button"
                            onClick={(e) => handleCitationClick(11, e)}
                            className="text-[var(--wiki-link)] hover:underline ml-0.5"
                          >
                            [11]
                          </button>
                        </sup>{' '}
                        y el estándar del Genoma Humano GRCh38.
                      </p>

                      <p
                        data-read-segment="google-lead-3"
                        className={`rounded transition-colors duration-200 ${
                          activeSegmentId === 'google-lead-3'
                            ? 'bg-[var(--wiki-highlight)] px-2 py-1 -mx-2'
                            : ''
                        }`}
                      >
                        Además, en la sección{' '}
                        <button
                          type="button"
                          onClick={() => navigateToArticle('nuestras-investigaciones')}
                          className="text-[var(--wiki-link)] hover:underline font-medium"
                        >
                          Nuestras investigaciones
                        </button>{' '}
                        se articulan todas las fuentes propias del ecosistema Scaner y se establece que de esta librería bio nacerá <strong className="font-semibold">Gameta</strong> con toda nuestra información.
                      </p>

                      <p
                        data-read-segment="google-lead-4"
                        className={`rounded transition-colors duration-200 ${
                          activeSegmentId === 'google-lead-4'
                            ? 'bg-[var(--wiki-highlight)] px-2 py-1 -mx-2'
                            : ''
                        }`}
                      >
                        Con estética Matrix en verde cian, ciudad cibernética de fondo, controles de lectura en voz alta, compartir directo y conversor Hex / Unicode integrado, scanerbook GIA constituye el libro vivo y oficial de la IA de Scaner.
                      </p>

                      {/* Visible Featured Article Card in Main View: Taurus do Brasil */}
                      <div className="mt-6 rounded-md border border-[var(--wiki-accent)]/60 bg-[var(--wiki-surface)] p-4 shadow-[0_0_20px_rgba(0,245,196,0.12)] no-print">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="space-y-1 min-w-0">
                            <p className="text-[11px] font-wiki-mono uppercase tracking-wider text-[#00f5c4] flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>Artículo destacado · #taurus-do-brasil</span>
                            </p>
                            <h2 className="font-wiki-serif text-lg font-semibold text-[var(--wiki-text)]">
                              Taurus do Brasil (Milton Motta Pellegrinetti, 1925–2009)
                            </h2>
                            <p className="text-xs sm:text-[13px] text-[var(--wiki-text-muted)] leading-relaxed">
                              Explora la biografía completa sobre su trayectoria en hipnosis teatral y clínica, sus 35 libros, demostraciones públicas, legado e historia de la hipnosis en contexto.
                            </p>
                          </div>
                          <a
                            href="#taurus-do-brasil"
                            onClick={(e) => {
                              e.preventDefault();
                              navigateToArticle('taurus-do-brasil');
                            }}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded bg-[var(--wiki-accent)] hover:bg-[var(--wiki-accent-hover)] text-[var(--wiki-accent-fg)] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
                          >
                            <span>Abrir artículo</span>
                            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {currentArticle.leadParagraphs.map((p, idx) => {
                        const segId = `${currentArticle.slug}-lead-${idx}`;
                        return (
                          <p
                            key={segId}
                            data-read-segment={segId}
                            className={`rounded transition-colors duration-200 ${
                              activeSegmentId === segId
                                ? 'bg-[var(--wiki-highlight)] px-2 py-1 -mx-2'
                                : ''
                            }`}
                          >
                            {p}
                          </p>
                        );
                      })}
                      {currentArticle.slug === 'libreria-bio-adn-cmh-ia' && (
                        <div className="pt-2">
                          <BioLibrarySection
                            isStandaloneView
                            onOpenResearch={() => navigateToArticle('nuestras-investigaciones')}
                          />
                        </div>
                      )}
                      {currentArticle.slug === 'modulos-bio-adn-cmh-ia' && (
                        <div className="pt-2">
                          <BioLibrarySection
                            mode="modules-only"
                            isStandaloneView
                            onOpenFullLibrary={() => navigateToArticle('libreria-bio-adn-cmh-ia')}
                            onOpenResearch={() => navigateToArticle('nuestras-investigaciones')}
                          />
                        </div>
                      )}
                      {currentArticle.slug === 'nuestras-investigaciones' && (
                        <div className="pt-2">
                          <ResearchSection
                            isStandaloneView
                            onOpenBioLibrary={() => navigateToArticle('libreria-bio-adn-cmh-ia')}
                            onOpenTaurus={() => navigateToArticle('taurus-do-brasil')}
                          />
                        </div>
                      )}
                      {currentArticle.slug === 'historial-de-google' && viewMode === 'mobile' && (
                        <div className="my-5">
                          <ArticleInfobox
                            variant="google-history"
                            onCitationClick={handleCitationClick}
                            onOpenMedia={setActiveMedia}
                            onOpenGeoHack={() => setGeoHackOpen(true)}
                            onOpenWikidata={() => setWikidataOpen(true)}
                            onTermClick={handleTermClick}
                          />
                        </div>
                      )}
                    </div>
                  )}

                  {/* Collapsible Encyclopedic Sections with Slide-Down Motion */}
                  <div className="mt-8 space-y-6">
                    {currentArticle.sections.map((section) => {
                      const isOpen = !!expandedSections[section.id];
                      return (
                        <section
                          key={section.id}
                          id={section.id}
                          className="scroll-mt-20 border-t border-[var(--wiki-border-light)] pt-4"
                        >
                          <button
                            type="button"
                            onClick={() => toggleSection(section.id)}
                            aria-expanded={isOpen}
                            className="w-full flex items-center justify-between gap-3 text-left group py-1 focus-visible:outline-2 focus-visible:outline-[var(--wiki-accent)] rounded"
                          >
                            <h2 className="font-wiki-serif text-[1.45rem] sm:text-[1.6rem] font-normal text-[var(--wiki-text)] leading-snug group-hover:text-[var(--wiki-link)] transition-colors">
                              {section.title}
                            </h2>
                            <span className="p-1.5 rounded text-[var(--wiki-text-muted)] group-hover:bg-[var(--wiki-surface)] transition-colors shrink-0">
                              {isOpen ? (
                                <ChevronDown className="w-5 h-5" aria-hidden="true" />
                              ) : (
                                <ChevronRight className="w-5 h-5" aria-hidden="true" />
                              )}
                            </span>
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                key={`${section.id}-content`}
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -6 }}
                                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                                className="mt-3 space-y-4 print-expand"
                              >
                                {section.paragraphs.map((p, idx) => {
                                  const segId = `${currentArticle.slug}-${section.id}-${idx}`;
                                  return (
                                    <p
                                      key={idx}
                                      data-read-segment={segId}
                                      className={`rounded transition-colors duration-200 ${
                                        activeSegmentId === segId
                                          ? 'bg-[var(--wiki-highlight)] px-2 py-1 -mx-2'
                                          : ''
                                      }`}
                                    >
                                      {renderParagraphWithCitations(p)}
                                    </p>
                                  );
                                })}

                                {currentArticle.slug === 'google' &&
                                  section.id === 'libreria-bio-adn-cmh-ia' && (
                                    <div className="pt-2">
                                      <BioLibrarySection
                                        onOpenResearch={() =>
                                          scrollToSection('nuestras-investigaciones')
                                        }
                                        onOpenStandalone={() =>
                                          navigateToArticle('libreria-bio-adn-cmh-ia')
                                        }
                                      />
                                    </div>
                                  )}

                                {currentArticle.slug === 'google' &&
                                  section.id === 'nuestras-investigaciones' && (
                                    <div className="pt-2">
                                      <ResearchSection
                                        onOpenBioLibrary={() =>
                                          navigateToArticle('libreria-bio-adn-cmh-ia')
                                        }
                                        onOpenStandalone={() =>
                                          navigateToArticle('nuestras-investigaciones')
                                        }
                                      />
                                    </div>
                                  )}

                                {section.timeline && (
                                  <div className="my-4 border border-[var(--wiki-border-light)] rounded bg-[var(--wiki-surface)] p-4">
                                    <h3 className="text-xs font-semibold text-[var(--wiki-text-muted)] mb-3">
                                      Hitos cronológicos principales
                                    </h3>
                                    <dl className="space-y-2 text-sm">
                                      {section.timeline.map((item) => (
                                        <div
                                          key={item.year}
                                          className="grid grid-cols-[88px_1fr] gap-3 items-baseline"
                                        >
                                          <dt className="font-wiki-mono text-xs font-semibold text-[var(--wiki-text)] tabular-nums">
                                            {item.year}
                                          </dt>
                                          <dd className="text-[var(--wiki-text)]">{item.event}</dd>
                                        </div>
                                      ))}
                                    </dl>
                                  </div>
                                )}

                                {section.table && (
                                  <div className="my-4 overflow-x-auto border border-[var(--wiki-border)] rounded">
                                    <table className="w-full text-left text-xs sm:text-sm border-collapse">
                                      <caption className="px-3 py-2 text-left text-xs font-medium text-[var(--wiki-text-muted)] bg-[var(--wiki-surface)] border-b border-[var(--wiki-border-light)]">
                                        {section.table.caption}
                                      </caption>
                                      <thead>
                                        <tr className="bg-[var(--wiki-surface-alt)] border-b border-[var(--wiki-border)]">
                                          {section.table.headers.map((h) => (
                                            <th
                                              key={h}
                                              className="py-2 px-3 font-semibold text-[var(--wiki-text)]"
                                            >
                                              {h}
                                            </th>
                                          ))}
                                        </tr>
                                      </thead>
                                      <tbody className="divide-y divide-[var(--wiki-border-light)]">
                                        {section.table.rows.map((row, rIdx) => (
                                          <tr
                                            key={rIdx}
                                            className="hover:bg-[var(--wiki-surface)]/70 transition-colors"
                                          >
                                            {row.map((cell, cIdx) => (
                                              <td
                                                key={cIdx}
                                                className={`py-2 px-3 align-top ${
                                                  cIdx === 0 ? 'font-medium text-[var(--wiki-text)]' : ''
                                                }`}
                                              >
                                                {cell}
                                              </td>
                                            ))}
                                          </tr>
                                        ))}
                                      </tbody>
                                    </table>
                                  </div>
                                )}

                                {section.image && (
                                  <figure className="my-4 border border-[var(--wiki-border-light)] rounded bg-[var(--wiki-surface)] p-2.5 max-w-lg">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setActiveMedia({
                                          id: `media-${section.id}`,
                                          title: `${section.title}.jpg`,
                                          caption: section.image!.caption,
                                          resolution: section.image!.resolution,
                                          author: section.image!.author,
                                          date: section.image!.date,
                                          type: 'photo',
                                          src: section.image!.src,
                                          alt: section.image!.alt,
                                        })
                                      }
                                      className="block w-full text-left group focus-visible:outline-2 focus-visible:outline-[var(--wiki-accent)] rounded"
                                    >
                                      <div className="aspect-video w-full overflow-hidden rounded-sm bg-[var(--wiki-surface-alt)]">
                                        <img
                                          src={section.image.src}
                                          alt={section.image.alt}
                                          referrerPolicy="no-referrer"
                                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                                        />
                                      </div>
                                    </button>
                                    <figcaption className="mt-2 text-xs text-[var(--wiki-text-muted)] leading-relaxed">
                                      {section.image.caption}
                                    </figcaption>
                                  </figure>
                                )}
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </section>
                      );
                    })}

                    {/* Referencias Section (kept in dedicated section & companion articles, hidden from main portada view) */}
                    {currentArticle.slug !== 'google' && (
                      <section
                        id="referencias"
                        className="scroll-mt-20 border-t border-[var(--wiki-border-light)] pt-4"
                      >
                        <button
                          type="button"
                          onClick={() => toggleSection('referencias')}
                          aria-expanded={
                            currentArticle.slug === 'referencias'
                              ? true
                              : !!expandedSections['referencias']
                          }
                          className="w-full flex items-center justify-between gap-3 text-left group py-1 focus-visible:outline-2 focus-visible:outline-[var(--wiki-accent)] rounded"
                        >
                          <h2 className="font-wiki-serif text-[1.45rem] sm:text-[1.6rem] font-normal text-[var(--wiki-text)] leading-snug group-hover:text-[var(--wiki-link)] transition-colors">
                            {currentArticle.slug === 'referencias'
                              ? 'Listado de referencias verificadas'
                              : 'Referencias'}
                          </h2>
                          <span className="p-1.5 rounded text-[var(--wiki-text-muted)] group-hover:bg-[var(--wiki-surface)] transition-colors shrink-0">
                            {currentArticle.slug === 'referencias' ||
                            expandedSections['referencias'] ? (
                              <ChevronDown className="w-5 h-5" aria-hidden="true" />
                            ) : (
                              <ChevronRight className="w-5 h-5" aria-hidden="true" />
                            )}
                          </span>
                        </button>

                        <AnimatePresence initial={false}>
                          {(currentArticle.slug === 'referencias' ||
                            expandedSections['referencias']) && (
                            <motion.div
                              key="referencias-content"
                              initial={{ opacity: 0, y: -8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                              className="print-expand"
                            >
                              <ol className="mt-3 space-y-2.5 text-[13px] leading-relaxed text-[var(--wiki-text)]">
                                {currentArticle.references.map((ref) => (
                                  <li
                                    key={ref.id}
                                    id={`ref-item-${ref.id}`}
                                    className={`flex items-start gap-2.5 p-2 rounded transition-colors ${
                                      highlightedRefId === ref.id ? 'ref-highlighted' : ''
                                    }`}
                                  >
                                    <span className="font-wiki-mono text-xs text-[var(--wiki-text-muted)] tabular-nums shrink-0 w-6">
                                      {ref.id}.
                                    </span>
                                    <div className="min-w-0">
                                      {ref.authors && <span className="font-medium">{ref.authors}. </span>}
                                      <a
                                        href={ref.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-[var(--wiki-link)] hover:underline inline-flex items-baseline gap-1"
                                      >
                                        <span>«{ref.title}»</span>
                                        <ExternalLink className="w-3 h-3 shrink-0 self-center" aria-hidden="true" />
                                      </a>
                                      {'. '}
                                      <em className="text-[var(--wiki-text-muted)]">{ref.publication}</em>
                                      <span> ({ref.date}).</span>
                                      {ref.archiveDate && (
                                        <span className="text-[var(--wiki-text-muted)]">
                                          {' '}
                                          Archivado el {ref.archiveDate}.
                                        </span>
                                      )}
                                    </div>
                                  </li>
                                ))}
                              </ol>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </section>
                    )}

                    {/* Bottom Back button ("Atrás") in every section */}
                    {currentArticle.slug !== 'google' && (
                      <div className="pt-4 border-t border-[var(--wiki-border-light)] no-print">
                        <button
                          type="button"
                          onClick={() => navigateToArticle('google')}
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded border border-[var(--wiki-border)] bg-[var(--wiki-surface)] hover:border-[var(--wiki-accent)] hover:bg-[var(--wiki-surface-alt)] text-xs font-semibold text-[var(--wiki-accent)] transition-colors"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Atrás · Regresar a la vista principal</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column Infobox (Desktop) */}
                {viewMode === 'desktop' && (
                  <div className="w-full">
                    {currentArticle.slug === 'google' ||
                    currentArticle.slug === 'historial-de-google' ? (
                      <ArticleInfobox
                        variant={
                          currentArticle.slug === 'historial-de-google'
                            ? 'google-history'
                            : 'portada'
                        }
                        onCitationClick={handleCitationClick}
                        onOpenMedia={setActiveMedia}
                        onOpenGeoHack={() => setGeoHackOpen(true)}
                        onOpenWikidata={() => setWikidataOpen(true)}
                        onTermClick={handleTermClick}
                        onOpenGoogleHistory={() => navigateToArticle('historial-de-google')}
                        onOpenBioLibrary={() => navigateToArticle('libreria-bio-adn-cmh-ia')}
                        onOpenResearch={() => navigateToArticle('nuestras-investigaciones')}
                      />
                    ) : (
                      <aside
                        id="infobox"
                        aria-label={`Ficha de entidad: ${currentArticle.title}`}
                        className="border border-[var(--wiki-border)] bg-[var(--wiki-surface)] text-[13px] leading-snug rounded-sm overflow-hidden"
                      >
                        <div className="bg-[var(--wiki-surface-alt)] px-3 py-2 text-center border-b border-[var(--wiki-border)]">
                          <h2 className="font-semibold text-[15px] text-[var(--wiki-text)]">
                            {currentArticle.title}
                          </h2>
                        </div>

                        {currentArticle.infoboxImage && (
                          <div className="px-3 py-3 border-b border-[var(--wiki-border-light)] text-center">
                            <div className="aspect-video w-full overflow-hidden rounded-sm border border-[var(--wiki-border-light)] bg-[var(--wiki-surface-alt)]">
                              <img
                                src={currentArticle.infoboxImage.src}
                                alt={currentArticle.infoboxImage.alt}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <span className="block mt-2 text-xs text-[var(--wiki-text-muted)]">
                              {currentArticle.infoboxImage.caption}
                            </span>
                          </div>
                        )}

                        {currentArticle.infoboxRows && (
                          <dl className="divide-y divide-[var(--wiki-border-light)]">
                            {currentArticle.infoboxRows.map((row) => (
                              <div key={row.label} className="grid grid-cols-[110px_1fr] gap-2 px-3 py-2">
                                <dt className="font-semibold text-[var(--wiki-text)]">{row.label}</dt>
                                <dd className="text-[var(--wiki-text)]">{row.value}</dd>
                              </div>
                            ))}
                          </dl>
                        )}
                      </aside>
                    )}
                  </div>
                )}
              </div>
            </article>
          </div>
        </main>

        {/* Authentic Wikipedia Footer */}
        <footer className="mt-12 border-t border-[var(--wiki-border)] bg-[var(--wiki-surface)] text-[13px] text-[var(--wiki-text-muted)]">
          <div
            className={`mx-auto px-4 sm:px-6 py-6 space-y-4 ${
              viewMode === 'mobile'
                ? 'max-w-[680px]'
                : contentWidth === 'wide'
                ? 'max-w-[1440px]'
                : 'max-w-[1280px]'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--wiki-border-light)]">
              <p className="text-[var(--wiki-text)] font-medium">
                {currentArticle.lastEdited.replace('Componedor', '')}
                <button
                  type="button"
                  onClick={() =>
                    showToast('Componedor · Edición verificada en es.wikipedia.org')
                  }
                  className="text-[var(--wiki-link)] hover:underline"
                >
                  Componedor
                </button>
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <WikimediaBadge />
                <MediaWikiBadge />
              </div>
            </div>

            <div className="space-y-1.5 text-xs leading-relaxed">
              <p className="font-semibold text-[var(--wiki-text)]">scanerbook GIA · Libro Oficial de la IA de Scaner</p>
              <p>GIA es la IA oficial de Scaner; es el libro de la IA de Scaner. Plataforma digital interactiva con tema Matrix Neón y Ciudad Futurista.</p>
              <p>
                El contenido está disponible bajo la licencia{' '}
                <a
                  href="https://creativecommons.org/licenses/by-sa/4.0/deed.es"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--wiki-link)] hover:underline"
                >
                  CC BY-SA 4.0
                </a>
                , salvo que se indique lo contrario.
              </p>
            </div>

            <nav
              aria-label="Enlaces institucionales de scanerbook GIA"
              className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs no-print"
            >
              <a
                href="https://foundation.wikimedia.org/wiki/Policy:Privacy_policy/es"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--wiki-link)] hover:underline"
              >
                Política de privacidad
              </a>
              <a
                href="https://es.wikipedia.org/wiki/Wikipedia:Contacto"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--wiki-link)] hover:underline"
              >
                Contacto legal y de seguridad
              </a>
              <a
                href="https://foundation.wikimedia.org/wiki/Policy:Universal_Code_of_Conduct/es"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--wiki-link)] hover:underline"
              >
                Código de conducta
              </a>
              <a
                href="https://developer.wikimedia.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--wiki-link)] hover:underline"
              >
                Desarrolladores
              </a>
              <a
                href="https://stats.wikimedia.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--wiki-link)] hover:underline"
              >
                Estadísticas
              </a>
              <a
                href="https://foundation.wikimedia.org/wiki/Policy:Cookie_statement/es"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--wiki-link)] hover:underline"
              >
                Declaración de cookies
              </a>
              <a
                href="https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use/es"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--wiki-link)] hover:underline"
              >
                Términos de uso
              </a>
              <button
                type="button"
                onClick={handleToggleViewMode}
                className="inline-flex items-center gap-1.5 text-[var(--wiki-link)] hover:underline font-medium"
              >
                {viewMode === 'mobile' ? (
                  <>
                    <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Vista de escritorio</span>
                  </>
                ) : (
                  <>
                    <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Vista móvil</span>
                  </>
                )}
              </button>
            </nav>
            <div className="pt-3 border-t border-[var(--wiki-border-light)] text-xs text-[var(--wiki-text-muted)] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-wiki-mono text-cyan-400">⚡ Matriz Ciberespacial Neón</span>
                <span>·</span>
                <span>Negro neón, rojo carmesí, lila y azul en el espacio</span>
              </div>
              <div className="text-[11px] text-[var(--wiki-text-muted)]">
                Scaner GIA · Henry Bojorquez
              </div>
            </div>

            {/* Bottom Emblem Icon */}
            <div className="pt-4 border-t border-[var(--wiki-border-light)] flex justify-center">
              <a
                href="#top"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToArticle('google');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-label="scanerbook GIA · Volver arriba"
                className="inline-flex items-center justify-center rounded-xl border border-[#00f5c4]/40 bg-white/95 px-4 py-2 shadow-[0_0_22px_rgba(0,245,196,0.22)] hover:scale-[1.03] hover:shadow-[0_0_28px_rgba(0,245,196,0.35)] transition-all"
              >
                <img
                  src="/logo.png"
                  alt="Logo oficial de scanerbook GIA"
                  className="h-24 w-auto object-contain"
                />
              </a>
            </div>
          </div>
        </footer>

        {/* Spanish GIA Chat Panel & Floating Trigger */}
        <GiaChatPanel
          isOpen={giaChatOpen}
          onOpen={() => setGiaChatOpen(true)}
          onClose={() => setGiaChatOpen(false)}
          activeArticleTitle={currentArticle.title}
          liftFloatingButton={readAloud.status !== 'idle'}
        />

        {/* Read Aloud Floating Controller */}
        <ReadAloudBar
          status={readAloud.status}
          activeSegment={readAloud.activeSegment}
          currentIndex={readAloud.currentIndex}
          totalSegments={readAloud.totalSegments}
          rate={readAloud.rate}
          onPause={readAloud.pause}
          onResume={readAloud.resume}
          onStop={readAloud.stop}
          onPrevSection={readAloud.skipPrevSection}
          onNextSection={readAloud.skipNextSection}
          onCycleRate={readAloud.cycleRate}
        />

        {/* Interactive Modals & Popovers */}
        {searchOpen && (
          <SearchModal
            onClose={() => setSearchOpen(false)}
            onSelectSection={scrollToSection}
            onSelectArticle={(term, fallbackSec) => handleTermClick(term, fallbackSec)}
          />
        )}
        {sourceOpen && <SourceCodeModal onClose={() => setSourceOpen(false)} />}
        {wikidataOpen && <WikidataModal onClose={() => setWikidataOpen(false)} />}
        {geoHackOpen && <GeoHackModal onClose={() => setGeoHackOpen(false)} />}
        {installOpen && <InstallAppModal onClose={() => setInstallOpen(false)} />}
        {langOpen && (
          <LanguageModal
            activeLang={activeLang}
            onSelectLang={setActiveLang}
            onClose={() => setLangOpen(false)}
          />
        )}
        {activeMedia && (
          <MediaViewerModal media={activeMedia} onClose={() => setActiveMedia(null)} />
        )}
        {hexUnicodeOpen && (
          <HexUnicodeModal
            onClose={() => setHexUnicodeOpen(false)}
            onOpenArticle={navigateToArticle}
          />
        )}
        {previewRefId !== null && (
          <ReferencePopover
            refId={previewRefId}
            referencesList={currentArticle.references}
            liftAbovePlayer={readAloud.status !== 'idle'}
            onJumpToReferences={handleJumpToReferences}
            onClose={() => setPreviewRefId(null)}
          />
        )}

        {/* Subtle Toast Notification */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className={`fixed left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-md border border-[var(--wiki-border)] bg-[var(--wiki-text)] text-[var(--wiki-bg)] text-xs font-medium shadow-lg no-print ${
              readAloud.status !== 'idle' ? 'bottom-20' : 'bottom-5'
            }`}
          >
            {toastMessage}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
