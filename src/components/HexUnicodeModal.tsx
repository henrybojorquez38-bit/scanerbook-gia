import React, { useState, useMemo, useEffect } from 'react';
import { X, Binary, Copy, Check } from 'lucide-react';

interface HexUnicodeModalProps {
  onClose: () => void;
  onOpenArticle: (slug: string) => void;
}

export const HexUnicodeModal: React.FC<HexUnicodeModalProps> = ({
  onClose,
  onOpenArticle,
}) => {
  const [inputText, setInputText] = useState('Core 1.618 Φ');
  const [nibble, setNibble] = useState<[0 | 1, 0 | 1, 0 | 1, 0 | 1]>([1, 0, 1, 0]);
  const [copiedHex, setCopiedHex] = useState(false);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const charBreakdown = useMemo(() => {
    const encoder = new TextEncoder();
    return Array.from(inputText.slice(0, 24)).map((ch) => {
      const cp = ch.codePointAt(0) ?? 0;
      const utf8Bytes = Array.from(encoder.encode(ch))
        .map((b) => b.toString(16).toUpperCase().padStart(2, '0'))
        .join(' ');
      return {
        char: ch === ' ' ? '␣' : ch,
        codePoint: `U+${cp.toString(16).toUpperCase().padStart(4, '0')}`,
        utf8Hex: utf8Bytes,
        decimal: cp,
      };
    });
  }, [inputText]);

  const fullHexString = useMemo(() => {
    const encoder = new TextEncoder();
    return Array.from(encoder.encode(inputText))
      .map((b) => b.toString(16).toUpperCase().padStart(2, '0'))
      .join(' ');
  }, [inputText]);

  const nibbleDecimal = nibble[0] * 8 + nibble[1] * 4 + nibble[2] * 2 + nibble[3];
  const nibbleHex = nibbleDecimal.toString(16).toUpperCase();

  const toggleBit = (index: 0 | 1 | 2 | 3) => {
    setNibble((prev) => {
      const next = [...prev] as [0 | 1, 0 | 1, 0 | 1, 0 | 1];
      next[index] = next[index] === 1 ? 0 : 1;
      return next;
    });
  };

  const handleCopyHex = async () => {
    try {
      await navigator.clipboard.writeText(fullHexString);
      setCopiedHex(true);
      setTimeout(() => setCopiedHex(false), 1800);
    } catch {
      setCopiedHex(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px] no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Inspector Unicode y Hexadecimal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[88vh] flex flex-col rounded-md border border-[var(--wiki-border)] bg-[var(--wiki-bg)] text-[var(--wiki-text)] shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--wiki-border-light)] bg-[var(--wiki-surface)]">
          <div className="flex items-center gap-2 min-w-0">
            <Binary className="w-4 h-4 text-[var(--wiki-accent)] shrink-0" aria-hidden="true" />
            <h2 className="font-semibold text-base text-[var(--wiki-text)] truncate">
              Herramienta de consulta · Hexadecimal y Unicode
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar herramienta"
            className="p-1.5 rounded text-[var(--wiki-text-muted)] hover:text-[var(--wiki-text)] hover:bg-[var(--wiki-surface-alt)] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 space-y-6 text-sm">
          {/* Interactive 4-Bit Binary to Hexadecimal Nibble */}
          <section className="border border-[var(--wiki-border-light)] rounded bg-[var(--wiki-surface)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <h3 className="font-semibold text-sm text-[var(--wiki-text)]">
                  Conversor de 4 bits (nibble) a hexadecimal
                </h3>
                <p className="text-xs text-[var(--wiki-text-muted)]">
                  Pulsa cada bit (0 o 1) para calcular su valor decimal y hexadecimal en tiempo real.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onOpenArticle('sistema-hexadecimal');
                  onClose();
                }}
                className="text-xs font-medium text-[var(--wiki-link)] hover:underline whitespace-nowrap shrink-0"
              >
                Leer artículo: Sistema hexadecimal →
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {([0, 1, 2, 3] as const).map((idx) => {
                  const bit = nibble[idx];
                  const weight = 8 >> idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => toggleBit(idx)}
                      aria-pressed={bit === 1}
                      className={`w-14 py-2 rounded border text-center transition-colors focus-visible:outline-2 focus-visible:outline-[var(--wiki-accent)] ${
                        bit === 1
                          ? 'bg-[var(--wiki-accent)] text-[var(--wiki-accent-fg)] border-[var(--wiki-accent)]'
                          : 'bg-[var(--wiki-bg)] text-[var(--wiki-text)] border-[var(--wiki-border)] hover:bg-[var(--wiki-surface-alt)]'
                      }`}
                    >
                      <div className="font-wiki-mono text-base font-semibold tabular-nums">
                        {bit}
                      </div>
                      <div className="text-[10px] opacity-80 tabular-nums">2^{3 - idx} ({weight})</div>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-5 font-wiki-mono tabular-nums">
                <div>
                  <span className="block text-[11px] text-[var(--wiki-text-muted)]">Decimal</span>
                  <span className="text-lg font-semibold text-[var(--wiki-text)]">
                    {nibbleDecimal}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] text-[var(--wiki-text-muted)]">Hexadecimal</span>
                  <span className="text-lg font-semibold text-[var(--wiki-accent)]">
                    0x{nibbleHex}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Unicode & UTF-8 Inspector */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-semibold text-sm text-[var(--wiki-text)]">
                  Inspector de puntos de código Unicode y UTF-8
                </h3>
                <p className="text-xs text-[var(--wiki-text-muted)]">
                  Introduce cualquier texto o símbolo (hasta 24 caracteres) para ver su codificación.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onOpenArticle('unicode');
                  onClose();
                }}
                className="text-xs font-medium text-[var(--wiki-link)] hover:underline whitespace-nowrap shrink-0"
              >
                Leer artículo: Unicode →
              </button>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Escribe texto o símbolos (ej. Google, Φ, 1+0)..."
                className="flex-1 px-3 py-2 text-sm font-wiki-mono rounded border border-[var(--wiki-border)] bg-[var(--wiki-surface)] text-[var(--wiki-text)] focus:outline-2 focus:outline-[var(--wiki-accent)]"
              />
              <button
                type="button"
                onClick={handleCopyHex}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded border border-[var(--wiki-border)] bg-[var(--wiki-surface)] hover:bg-[var(--wiki-surface-alt)] text-[var(--wiki-text)] transition-colors whitespace-nowrap shrink-0"
              >
                {copiedHex ? (
                  <Check className="w-3.5 h-3.5 text-[var(--wiki-accent)]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedHex ? 'Hex copiado' : 'Copiar UTF-8 Hex'}</span>
              </button>
            </div>

            {charBreakdown.length > 0 && (
              <div className="border border-[var(--wiki-border)] rounded overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse font-wiki-mono tabular-nums">
                  <thead>
                    <tr className="bg-[var(--wiki-surface)] border-b border-[var(--wiki-border)] text-[var(--wiki-text)]">
                      <th className="py-2 px-3 font-semibold">Carácter</th>
                      <th className="py-2 px-3 font-semibold">Punto Unicode</th>
                      <th className="py-2 px-3 font-semibold">Bytes UTF-8 (Hex)</th>
                      <th className="py-2 px-3 font-semibold">Decimal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--wiki-border-light)]">
                    {charBreakdown.map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-1.5 px-3 font-semibold text-sm text-[var(--wiki-text)]">
                          {row.char}
                        </td>
                        <td className="py-1.5 px-3 text-[var(--wiki-accent)]">{row.codePoint}</td>
                        <td className="py-1.5 px-3 text-[var(--wiki-text)]">{row.utf8Hex}</td>
                        <td className="py-1.5 px-3 text-[var(--wiki-text-muted)]">{row.decimal}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
