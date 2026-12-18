import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Eye, EyeOff, Sparkles, Sliders, RefreshCw, Zap, Building2, Sun } from 'lucide-react';

export type MatrixColorScheme = 'verde-ciat' | 'tricolor' | 'lilac-blue' | 'crimson-neon' | 'cyber-space';

interface MatrixConfig {
  enabled: boolean;
  colorScheme: MatrixColorScheme;
  density: 'low' | 'medium' | 'high';
  speed: 'slow' | 'normal' | 'fast';
  showNebula: boolean;
  showGrid: boolean;
  showStars: boolean;
  showCity: boolean;
  showGoldAura: boolean;
  opacity: number;
}

const STORAGE_KEY = 'wiki-matrix-cyber-prefs-v3';

const DEFAULT_CONFIG: MatrixConfig = {
  enabled: true,
  colorScheme: 'verde-ciat',
  density: 'medium',
  speed: 'normal',
  showNebula: true,
  showGrid: true,
  showStars: true,
  showCity: true,
  showGoldAura: true,
  opacity: 0.88,
};

// Authentic Matrix glyph catalog: Katakana + Hex + Tech Math + Binary
const GLYPH_CHARS =
  'ｦｱｳｴｵｶｷｹｺｻｼｽｾｿﾀﾂﾃﾅﾆﾇﾈﾊﾋﾎﾏﾐﾑﾒﾓﾔﾕﾗﾘﾜ0123456789ABCDEF01∆∇λπΣΩ⌁◈⬡⟠';

const CYBER_CITY_IMAGE_PATH = '/src/assets/images/cyber_futuristic_city_1797323790324.jpg';

interface StreamColumn {
  x: number;
  y: number;
  speed: number;
  length: number;
  fontSize: number;
  chars: string[];
  depth: 'near' | 'mid' | 'far';
  colorPalette: {
    head: string;
    lead: string;
    body: string;
    tail: string;
    glow: string;
  };
  mutationTimer: number;
}

interface CosmicStar {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  alphaSpeed: number;
  color: string;
}

interface MatrixCyberSpaceBackgroundProps {
  currentTheme?: string;
}

export const MatrixCyberSpaceBackground: React.FC<MatrixCyberSpaceBackgroundProps> = ({
  currentTheme = 'cyber-matrix',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animFrameRef = useRef<number | null>(null);
  const cityImageRef = useRef<HTMLImageElement | null>(null);

  const [config, setConfig] = useState<MatrixConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...DEFAULT_CONFIG, ...JSON.parse(saved) };
    } catch {
      // ignore
    }
    return DEFAULT_CONFIG;
  });

  const [showControls, setShowControls] = useState(false);

  // Preload city image for canvas drawing
  useEffect(() => {
    const img = new Image();
    img.src = CYBER_CITY_IMAGE_PATH;
    cityImageRef.current = img;
  }, []);

  // Persist preferences
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // ignore
    }
  }, [config]);

  // Determine palette colors according to user selection
  // "letras en color verde ciat", lila, azul espacial y rojo neón
  const getColorPalette = useCallback(
    (scheme: MatrixColorScheme, depth: 'near' | 'mid' | 'far') => {
      switch (scheme) {
        case 'verde-ciat':
          // Verde ciat neón dominante con transiciones cibernéticas
          if (depth === 'near') {
            return {
              head: '#ffffff',
              lead: '#5eead4', // Menta cian brillante
              body: '#00f5c4', // Verde ciat neón
              tail: '#0d9488',
              glow: 'rgba(0, 245, 196, 0.85)',
            };
          } else if (depth === 'mid') {
            return {
              head: '#ffffff',
              lead: '#2dd4bf',
              body: '#10f0b8', // Verde ciat
              tail: '#0284c7', // Transición a azul espacial
              glow: 'rgba(16, 240, 184, 0.7)',
            };
          } else {
            return {
              head: '#ccfbf1',
              lead: '#5eead4',
              body: '#34d399', // Esmeralda suave
              tail: '#064e3b',
              glow: 'rgba(52, 211, 153, 0.5)',
            };
          }
        case 'crimson-neon':
          return {
            head: '#ffffff',
            lead: '#ff7096',
            body: '#ff2453',
            tail: '#9f1239',
            glow: 'rgba(255, 36, 83, 0.65)',
          };
        case 'lilac-blue':
          return {
            head: '#ffffff',
            lead: '#e879f9',
            body: '#c084fc',
            tail: '#38bdf8',
            glow: 'rgba(192, 132, 252, 0.65)',
          };
        case 'cyber-space':
          return {
            head: '#ffffff',
            lead: '#7dd3fc',
            body: '#38bdf8',
            tail: '#1d4ed8',
            glow: 'rgba(56, 189, 248, 0.65)',
          };
        case 'tricolor':
        default:
          if (depth === 'near') {
            return {
              head: '#ffffff',
              lead: '#5eead4',
              body: '#00f5c4', // Verde ciat
              tail: '#c084fc', // Lila
              glow: 'rgba(0, 245, 196, 0.8)',
            };
          } else if (depth === 'mid') {
            return {
              head: '#ffffff',
              lead: '#f0abfc',
              body: '#c084fc', // Lila neón
              tail: '#38bdf8', // Azul espacial
              glow: 'rgba(192, 132, 252, 0.65)',
            };
          } else {
            return {
              head: '#e0f2fe',
              lead: '#7dd3fc',
              body: '#38bdf8', // Azul espacial
              tail: '#ff2453', // Rojo neón cósmico
              glow: 'rgba(56, 189, 248, 0.45)',
            };
          }
      }
    },
    []
  );

  // Initialize and run the Canvas animation
  useEffect(() => {
    if (!config.enabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initStreams();
      initStars();
    };

    window.addEventListener('resize', handleResize);

    // Speed multiplier
    const speedMult =
      config.speed === 'slow' ? 0.6 : config.speed === 'fast' ? 1.6 : 1.0;

    // Stream density count
    const columnSpacing =
      config.density === 'low' ? 32 : config.density === 'high' ? 16 : 22;

    let columns: StreamColumn[] = [];
    let stars: CosmicStar[] = [];

    const initStreams = () => {
      columns = [];
      const numCols = Math.ceil(width / columnSpacing);

      for (let i = 0; i < numCols; i++) {
        const x = i * columnSpacing + (Math.random() * 4 - 2);
        const depthChoice = Math.random();
        const depth: 'near' | 'mid' | 'far' =
          depthChoice > 0.65 ? 'near' : depthChoice > 0.25 ? 'mid' : 'far';

        const fontSize = depth === 'near' ? 16 : depth === 'mid' ? 13 : 10;
        const length = Math.floor(Math.random() * 20) + 12;
        const speed =
          (depth === 'near'
            ? Math.random() * 2.5 + 2.2
            : depth === 'mid'
            ? Math.random() * 1.8 + 1.2
            : Math.random() * 1.2 + 0.6) * speedMult;

        const chars: string[] = [];
        for (let j = 0; j < length; j++) {
          chars.push(
            GLYPH_CHARS.charAt(Math.floor(Math.random() * GLYPH_CHARS.length))
          );
        }

        columns.push({
          x,
          y: Math.random() * -height * 1.5,
          speed,
          length,
          fontSize,
          chars,
          depth,
          colorPalette: getColorPalette(config.colorScheme, depth),
          mutationTimer: Math.random() * 20,
        });
      }
    };

    const initStars = () => {
      stars = [];
      if (!config.showStars) return;
      const starCount = Math.floor((width * height) / 10000);
      const starColors = ['#ffffff', '#00f5c4', '#c084fc', '#38bdf8', '#fbbf24'];

      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.2 + 0.4,
          alpha: Math.random() * 0.8 + 0.2,
          alphaSpeed: (Math.random() * 0.02 + 0.005) * (Math.random() > 0.5 ? 1 : -1),
          color: starColors[Math.floor(Math.random() * starColors.length)],
        });
      }
    };

    initStreams();
    initStars();

    let gridOffset = 0;
    let nebulaTime = 0;

    // Check system preference for reduced motion
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const render = () => {
      nebulaTime += 0.004;

      // 1. NEGRO NEÓN BASE BACKGROUND (#030208)
      ctx.fillStyle = '#030208';
      ctx.fillRect(0, 0, width, height);

      // 2. AURA DORADA CELESTIAL AL FONDO (EN LA PARTE SUPERIOR)
      if (config.showGoldAura) {
        ctx.save();
        const goldX = width * 0.5;
        const goldY = 0;
        const goldRadius = Math.max(width * 0.7, 500);
        const goldGrad = ctx.createRadialGradient(
          goldX,
          goldY,
          10,
          goldX,
          goldY,
          goldRadius
        );
        goldGrad.addColorStop(0, 'rgba(255, 215, 0, 0.42)'); // Oro puro brillante
        goldGrad.addColorStop(0.32, 'rgba(251, 191, 36, 0.25)'); // Resplandor ámbar
        goldGrad.addColorStop(0.65, 'rgba(217, 119, 6, 0.10)'); // Tono dorado suave
        goldGrad.addColorStop(1, 'rgba(3, 2, 8, 0)');
        ctx.fillStyle = goldGrad;
        ctx.fillRect(0, 0, width, height * 0.65);
        ctx.restore();
      }

      // 3. COSMIC NEBULAE: AROJOZADO, LILA Y AZUL EN EL ESPACIO
      if (config.showNebula) {
        // Reddish / crimson cosmic nebula (arojozado)
        const redX = width * 0.22 + Math.sin(nebulaTime * 0.7) * (width * 0.08);
        const redY = height * 0.32 + Math.cos(nebulaTime * 0.5) * (height * 0.06);
        const redRadius = Math.max(width, height) * 0.55;
        const redGrad = ctx.createRadialGradient(
          redX,
          redY,
          10,
          redX,
          redY,
          redRadius
        );
        redGrad.addColorStop(0, 'rgba(244, 63, 94, 0.15)');
        redGrad.addColorStop(0.45, 'rgba(225, 29, 72, 0.06)');
        redGrad.addColorStop(1, 'rgba(3, 2, 8, 0)');
        ctx.fillStyle = redGrad;
        ctx.fillRect(0, 0, width, height);

        // Lilac / violet cosmic nebula (lila neón)
        const lilacX = width * 0.78 + Math.cos(nebulaTime * 0.8) * (width * 0.07);
        const lilacY = height * 0.45 + Math.sin(nebulaTime * 0.6) * (height * 0.08);
        const lilacRadius = Math.max(width, height) * 0.6;
        const lilacGrad = ctx.createRadialGradient(
          lilacX,
          lilacY,
          10,
          lilacX,
          lilacY,
          lilacRadius
        );
        lilacGrad.addColorStop(0, 'rgba(168, 85, 247, 0.18)');
        lilacGrad.addColorStop(0.5, 'rgba(192, 132, 252, 0.07)');
        lilacGrad.addColorStop(1, 'rgba(3, 2, 8, 0)');
        ctx.fillStyle = lilacGrad;
        ctx.fillRect(0, 0, width, height);

        // Electric space blue cosmic nebula (azul en el espacio)
        const blueX = width * 0.5 + Math.sin(nebulaTime * 0.6) * (width * 0.09);
        const blueY = height * 0.78 + Math.cos(nebulaTime * 0.4) * (height * 0.05);
        const blueRadius = Math.max(width, height) * 0.65;
        const blueGrad = ctx.createRadialGradient(
          blueX,
          blueY,
          10,
          blueX,
          blueY,
          blueRadius
        );
        blueGrad.addColorStop(0, 'rgba(14, 165, 233, 0.16)');
        blueGrad.addColorStop(0.45, 'rgba(37, 99, 235, 0.07)');
        blueGrad.addColorStop(1, 'rgba(3, 2, 8, 0)');
        ctx.fillStyle = blueGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // 4. TWINKLING COSMIC STARS
      if (config.showStars && stars.length > 0) {
        for (let i = 0; i < stars.length; i++) {
          const star = stars[i];
          if (!prefersReducedMotion) {
            star.alpha += star.alphaSpeed;
            if (star.alpha > 0.95 || star.alpha < 0.15) {
              star.alphaSpeed = -star.alphaSpeed;
            }
          }
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
          ctx.fillStyle = star.color;
          ctx.globalAlpha = star.alpha * 0.75;
          ctx.fill();
        }
        ctx.globalAlpha = 1.0;
      }

      // 5. CIUDAD CIBERNÉTICA FUTURISTA EN LA PLATAFORMA DEL FONDO
      if (config.showCity && cityImageRef.current && cityImageRef.current.complete) {
        const img = cityImageRef.current;
        if (img.naturalWidth > 0) {
          ctx.save();
          const imgAspect = img.naturalWidth / img.naturalHeight;
          const drawWidth = width;
          const drawHeight = drawWidth / imgAspect;
          const drawY = height - Math.max(drawHeight * 0.85, height * 0.65);

          // Alpha blending with space void
          ctx.globalAlpha = 0.48;
          ctx.drawImage(img, 0, drawY, drawWidth, drawHeight);

          // Top gradient mask to blend city smoothly into the black void & golden aura
          const maskGrad = ctx.createLinearGradient(0, drawY, 0, drawY + drawHeight * 0.4);
          maskGrad.addColorStop(0, '#030208');
          maskGrad.addColorStop(1, 'rgba(3, 2, 8, 0)');
          ctx.fillStyle = maskGrad;
          ctx.fillRect(0, drawY, drawWidth, drawHeight * 0.45);

          ctx.restore();
        }
      }

      // 6. CYBER PERSPECTIVE GRID HORIZON (PLATAFORMA REFLECTANTE)
      if (config.showGrid) {
        const horizonY = height * 0.68;
        const gridBottom = height;
        const gridHeight = gridBottom - horizonY;

        ctx.save();
        const gridGrad = ctx.createLinearGradient(0, horizonY, 0, gridBottom);
        gridGrad.addColorStop(0, 'rgba(0, 245, 196, 0)');
        gridGrad.addColorStop(0.3, 'rgba(56, 189, 248, 0.12)');
        gridGrad.addColorStop(1, 'rgba(0, 245, 196, 0.32)');
        ctx.strokeStyle = gridGrad;
        ctx.lineWidth = 1;

        // Radiating perspective lines towards center horizon
        const vanishingX = width * 0.5;
        const numVLines = 28;
        for (let i = -numVLines / 2; i <= numVLines / 2; i++) {
          const bottomX = vanishingX + i * (width / (numVLines * 0.35));
          ctx.beginPath();
          ctx.moveTo(vanishingX, horizonY);
          ctx.lineTo(bottomX, gridBottom);
          ctx.stroke();
        }

        // Horizontal scrolling grid lines
        if (!prefersReducedMotion) {
          gridOffset = (gridOffset + 0.35 * speedMult) % 30;
        }

        for (let y = 0; y < gridHeight; y += 14) {
          const normalizedY = (y + gridOffset) % gridHeight;
          const curveY = horizonY + Math.pow(normalizedY / gridHeight, 1.8) * gridHeight;
          ctx.beginPath();
          ctx.moveTo(0, curveY);
          ctx.lineTo(width, curveY);
          ctx.stroke();
        }

        // Glowing horizon platform edge in verde ciat & gold
        ctx.beginPath();
        ctx.moveTo(0, horizonY);
        ctx.lineTo(width, horizonY);
        ctx.strokeStyle = 'rgba(0, 245, 196, 0.45)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.restore();
      }

      // 7. MATRIX DIGITAL RAIN (COLUMNS WITH VERDE CIAT, LILA, AZUL Y CABEZAS BLANCAS)
      ctx.save();
      for (let i = 0; i < columns.length; i++) {
        const col = columns[i];

        ctx.font = `${col.fontSize}px "JetBrains Mono", monospace`;

        // Advance column
        if (!prefersReducedMotion) {
          col.y += col.speed;
          if (col.y - col.length * col.fontSize > height) {
            col.y = -Math.random() * 200;
            col.colorPalette = getColorPalette(config.colorScheme, col.depth);
          }

          // Random character mutation
          col.mutationTimer--;
          if (col.mutationTimer <= 0) {
            const mutIdx = Math.floor(Math.random() * col.chars.length);
            col.chars[mutIdx] = GLYPH_CHARS.charAt(
              Math.floor(Math.random() * GLYPH_CHARS.length)
            );
            col.mutationTimer = Math.random() * 25 + 10;
          }
        }

        // Render characters in this column
        for (let j = 0; j < col.length; j++) {
          const charY = col.y - j * col.fontSize;
          if (charY < -col.fontSize || charY > height + col.fontSize) continue;

          const char = col.chars[j];
          const isHead = j === 0;
          const isLead = j === 1 || j === 2;
          const isBody = j < col.length * 0.65;

          if (isHead) {
            // White-hot matrix head with neon glow
            ctx.fillStyle = col.colorPalette.head;
            ctx.shadowColor = col.colorPalette.glow;
            ctx.shadowBlur = 10;
          } else if (isLead) {
            ctx.fillStyle = col.colorPalette.lead;
            ctx.shadowColor = col.colorPalette.glow;
            ctx.shadowBlur = 6;
          } else if (isBody) {
            ctx.fillStyle = col.colorPalette.body;
            ctx.shadowBlur = 0;
          } else {
            // Fading tail
            ctx.fillStyle = col.colorPalette.tail;
            ctx.shadowBlur = 0;
          }

          // Opacity fade down the stream
          const fadeRatio = 1 - j / col.length;
          const layerAlpha =
            col.depth === 'near' ? 0.95 : col.depth === 'mid' ? 0.68 : 0.4;
          ctx.globalAlpha = Math.max(0.12, fadeRatio * layerAlpha * config.opacity);

          ctx.fillText(char, col.x, charY);
        }
      }
      ctx.restore();

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [config, getColorPalette]);

  return (
    <>
      {/* City skyline fallback / ambient background layer */}
      {config.showCity && (
        <img
          src={CYBER_CITY_IMAGE_PATH}
          alt="Ciudad cibernética futurista en la plataforma"
          className="fixed bottom-0 left-0 right-0 w-full h-[65vh] object-cover object-bottom pointer-events-none z-0 opacity-40 mix-blend-screen select-none transition-opacity duration-300"
        />
      )}

      {/* Luminous Golden Celestial Aura at the top background */}
      {config.showGoldAura && (
        <div
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-80 pointer-events-none z-0 golden-aura-top transition-opacity duration-300"
        />
      )}

      {/* Fixed Matrix Canvas Canvas behind everything */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-300"
        style={{
          opacity: config.enabled ? 1 : 0,
        }}
      />

      {/* Floating Matrix Cyber Space HUD Pill / Control Panel */}
      <div className="fixed bottom-4 right-4 z-40 no-print flex flex-col items-end gap-2 font-wiki-sans">
        {showControls && (
          <div
            role="dialog"
            aria-label="Controles del Ciberespacio Matrix"
            className="w-76 p-3.5 rounded-lg border border-teal-500/40 bg-[#070412]/95 backdrop-blur-md text-white shadow-2xl text-xs space-y-3 animate-in fade-in slide-in-from-bottom-2 duration-200"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-teal-500/30 pb-2">
              <div className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#00f5c4]" />
                <span className="font-semibold tracking-wide text-teal-200 uppercase text-[11px]">
                  Ciberespacio Matrix · scanerbook GIA
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowControls(false)}
                className="text-slate-400 hover:text-white px-1.5 py-0.5 rounded text-[11px]"
              >
                ✕
              </button>
            </div>

            {/* Toggle Matrix Rain */}
            <div className="flex items-center justify-between">
              <span className="text-slate-300">Lluvia de código Matrix</span>
              <button
                type="button"
                onClick={() =>
                  setConfig((prev) => ({ ...prev, enabled: !prev.enabled }))
                }
                className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                  config.enabled
                    ? 'bg-teal-500 text-black font-semibold shadow-[0_0_10px_rgba(0,245,196,0.6)]'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {config.enabled ? 'Activo' : 'Pausado'}
              </button>
            </div>

            {/* Color Scheme selector */}
            <div>
              <span className="block text-[11px] font-medium text-slate-400 mb-1.5">
                Espectro de Glifos y Letras
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setConfig((prev) => ({ ...prev, colorScheme: 'verde-ciat' }))
                  }
                  className={`px-2 py-1.5 rounded text-left border transition-colors ${
                    config.colorScheme === 'verde-ciat'
                      ? 'border-[#00f5c4] bg-[#00f5c4]/20 text-[#00f5c4]'
                      : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-1 font-semibold text-[10px]">
                    <span className="w-2 h-2 rounded-full bg-[#00f5c4]" />
                    <span className="w-2 h-2 rounded-full bg-teal-400" />
                  </div>
                  <span className="truncate block mt-0.5 font-medium">Verde Ciat (Neón)</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setConfig((prev) => ({ ...prev, colorScheme: 'tricolor' }))
                  }
                  className={`px-2 py-1.5 rounded text-left border transition-colors ${
                    config.colorScheme === 'tricolor'
                      ? 'border-rose-500 bg-rose-500/20 text-rose-200'
                      : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-1 font-semibold text-[10px]">
                    <span className="w-2 h-2 rounded-full bg-[#00f5c4]" />
                    <span className="w-2 h-2 rounded-full bg-purple-400" />
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  </div>
                  <span className="truncate block mt-0.5">Tricolor Ciber</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setConfig((prev) => ({ ...prev, colorScheme: 'lilac-blue' }))
                  }
                  className={`px-2 py-1.5 rounded text-left border transition-colors ${
                    config.colorScheme === 'lilac-blue'
                      ? 'border-purple-500 bg-purple-500/20 text-purple-200'
                      : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-1 font-semibold text-[10px]">
                    <span className="w-2 h-2 rounded-full bg-purple-400" />
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  </div>
                  <span className="truncate block mt-0.5">Lila & Azul</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setConfig((prev) => ({ ...prev, colorScheme: 'crimson-neon' }))
                  }
                  className={`px-2 py-1.5 rounded text-left border transition-colors ${
                    config.colorScheme === 'crimson-neon'
                      ? 'border-rose-500 bg-rose-500/20 text-rose-200'
                      : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-1 font-semibold text-[10px]">
                    <span className="w-2 h-2 rounded-full bg-rose-500" />
                    <span className="w-2 h-2 rounded-full bg-red-600" />
                  </div>
                  <span className="truncate block mt-0.5">Rojo Carmesí</span>
                </button>
              </div>
            </div>

            {/* Futuristic Elements Toggles */}
            <div>
              <span className="block text-[11px] font-medium text-slate-400 mb-1.5">
                Capas de Fondo y Entorno
              </span>
              <div className="grid grid-cols-2 gap-1.5 text-[10px]">
                <button
                  type="button"
                  onClick={() =>
                    setConfig((prev) => ({ ...prev, showCity: !prev.showCity }))
                  }
                  className={`py-1.5 px-2 rounded text-left border inline-flex items-center gap-1.5 transition-colors ${
                    config.showCity
                      ? 'border-teal-400 bg-teal-500/20 text-teal-200'
                      : 'border-slate-800 bg-slate-900/40 text-slate-500'
                  }`}
                >
                  <Building2 className="w-3 h-3 text-[#00f5c4]" />
                  <span>Ciudad Cibernética</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setConfig((prev) => ({ ...prev, showGoldAura: !prev.showGoldAura }))
                  }
                  className={`py-1.5 px-2 rounded text-left border inline-flex items-center gap-1.5 transition-colors ${
                    config.showGoldAura
                      ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                      : 'border-slate-800 bg-slate-900/40 text-slate-500'
                  }`}
                >
                  <Sun className="w-3 h-3 text-amber-400" />
                  <span>Aura Dorada (Arriba)</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setConfig((prev) => ({ ...prev, showGrid: !prev.showGrid }))
                  }
                  className={`py-1.5 px-2 rounded text-left border inline-flex items-center gap-1.5 transition-colors ${
                    config.showGrid
                      ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                      : 'border-slate-800 bg-slate-900/40 text-slate-500'
                  }`}
                >
                  <Sparkles className="w-3 h-3 text-cyan-300" />
                  <span>Plataforma Rejilla</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setConfig((prev) => ({ ...prev, showNebula: !prev.showNebula }))
                  }
                  className={`py-1.5 px-2 rounded text-left border inline-flex items-center gap-1.5 transition-colors ${
                    config.showNebula
                      ? 'border-purple-400 bg-purple-500/20 text-purple-200'
                      : 'border-slate-800 bg-slate-900/40 text-slate-500'
                  }`}
                >
                  <Zap className="w-3 h-3 text-purple-300" />
                  <span>Nebulosas Cósmicas</span>
                </button>
              </div>
            </div>

            {/* Velocity / Speed selector */}
            <div className="flex items-center justify-between text-[11px] pt-1 border-t border-teal-500/20">
              <span className="text-slate-400">Velocidad</span>
              <div className="flex gap-1 bg-slate-900 p-0.5 rounded border border-slate-800">
                {(['slow', 'normal', 'fast'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setConfig((prev) => ({ ...prev, speed: s }))}
                    className={`px-2 py-0.5 rounded text-[10px] uppercase font-mono ${
                      config.speed === s
                        ? 'bg-teal-500 text-black font-semibold'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {s === 'slow' ? '1x' : s === 'normal' ? '2x' : '3x'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Floating Matrix Cyber Space trigger button */}
        <button
          type="button"
          onClick={() => setShowControls((prev) => !prev)}
          title="Personalizar Ciberespacio Matrix, Ciudad y Aura Dorada"
          className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-teal-500/50 bg-[#070412]/90 hover:bg-[#0d0920] text-xs font-medium text-teal-200 shadow-[0_0_15px_rgba(0,245,196,0.35)] transition-all hover:scale-105 active:scale-95 backdrop-blur-md"
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse bg-gradient-to-r from-amber-400 via-[#00f5c4] to-cyan-400"
            aria-hidden="true"
          />
          <span className="font-wiki-mono text-[11px] text-[#00f5c4]">
            CIUDAD CIBERNÉTICA
          </span>
          <Sliders className="w-3.5 h-3.5 text-teal-400 group-hover:rotate-45 transition-transform" />
        </button>
      </div>
    </>
  );
};
