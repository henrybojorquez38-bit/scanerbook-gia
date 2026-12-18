import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Send,
  RotateCcw,
  Sparkles,
  MessageSquare,
  AlertCircle,
  Loader2,
  Copy,
  Check,
} from 'lucide-react';

export interface GiaChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: number;
}

interface GiaChatPanelProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  activeArticleTitle: string;
  liftFloatingButton?: boolean;
}

const INITIAL_WELCOME_MESSAGE: GiaChatMessage = {
  id: 'gia-welcome',
  role: 'assistant',
  text: '¡Hola! Soy GIA, la IA oficial de Scaner y tu guía en scanerbook GIA. Pregúntame en español sobre la Librería BIO-ADN-CMH-IA, Nuestras investigaciones, el nacimiento de Gameta o cualquier artículo del libro.',
  timestamp: Date.now(),
};

const QUICK_PROMPTS = [
  '¿Qué es scanerbook GIA?',
  'Explícame la Librería BIO-ADN-CMH-IA',
  '¿Cómo nacerá Gameta de nuestras investigaciones?',
  '¿Quién fue Taurus do Brasil?',
];

function createSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `gia-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export const GiaChatPanel: React.FC<GiaChatPanelProps> = ({
  isOpen,
  onOpen,
  onClose,
  activeArticleTitle,
  liftFloatingButton = false,
}) => {
  const [messages, setMessages] = useState<GiaChatMessage[]>([INITIAL_WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string>(() => createSessionId());
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = setTimeout(() => inputRef.current?.focus(), 80);
      return () => clearTimeout(timer);
    }
  }, [isOpen, messages.length, isLoading]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    setErrorMsg(null);
    const userMsg: GiaChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      timestamp: Date.now(),
    };

    const historyForServer = messages
      .filter((m) => m.id !== 'gia-welcome')
      .slice(-10)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/gia-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyForServer,
          sessionId,
          contextArticleTitle: activeArticleTitle,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        throw new Error(
          data.error || 'No se pudo obtener respuesta de GIA en este momento.'
        );
      }

      const assistantMsg: GiaChatMessage = {
        id: `gia-${Date.now()}`,
        role: 'assistant',
        text: data.reply,
        timestamp: Date.now(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Error de conexión al consultar a GIA.';
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  const handleReset = () => {
    setMessages([{ ...INITIAL_WELCOME_MESSAGE, timestamp: Date.now() }]);
    setSessionId(createSessionId());
    setErrorMsg(null);
    setInput('');
    inputRef.current?.focus();
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <>
      {/* Always-accessible floating trigger on the bottom-left */}
      {!isOpen && (
        <button
          type="button"
          onClick={onOpen}
          aria-label="Abrir chat en español con GIA"
          title="Hablar con GIA (IA oficial de Scaner)"
          className={`fixed left-4 z-40 no-print group inline-flex items-center gap-2.5 pl-2 pr-3.5 py-2 rounded-full border border-[#00f5c4]/60 bg-[#070412]/92 hover:bg-[#0d0920] text-xs font-semibold text-[#00f5c4] shadow-[0_0_20px_rgba(0,245,196,0.35)] transition-all hover:scale-105 active:scale-95 backdrop-blur-md ${
            liftFloatingButton ? 'bottom-20 sm:bottom-4' : 'bottom-4'
          }`}
        >
          <span className="w-7 h-7 rounded-full bg-white/95 border border-[#00f5c4]/50 p-0.5 flex items-center justify-center overflow-hidden shrink-0">
            <img
              src="/logo.png"
              alt="GIA"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Chat con GIA</span>
          </span>
        </button>
      )}

      {/* Slide-up / docked Chat Panel */}
      {isOpen && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label="Chat en español con GIA"
          className="fixed bottom-4 left-4 right-4 sm:left-4 sm:right-auto z-50 sm:w-[410px] h-[min(76vh,580px)] flex flex-col rounded-xl border border-[#00f5c4]/55 bg-[var(--wiki-bg)]/98 backdrop-blur-md text-[var(--wiki-text)] shadow-[0_12px_48px_rgba(0,0,0,0.6),0_0_28px_rgba(0,245,196,0.2)] overflow-hidden no-print"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[var(--wiki-border)] bg-[var(--wiki-surface)]">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-lg border border-[#00f5c4]/45 bg-white/95 p-0.5 flex items-center justify-center shrink-0 overflow-hidden">
                <img
                  src="/logo.png"
                  alt="Logo de scanerbook GIA"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h2 className="text-sm font-bold text-[var(--wiki-text)] truncate">
                    GIA · scanerbook GIA
                  </h2>
                  <Sparkles className="w-3.5 h-3.5 text-[#00f5c4] shrink-0" aria-hidden="true" />
                </div>
                <p className="text-[11px] text-[var(--wiki-text-muted)] truncate">
                  IA oficial de Scaner · Responde en español
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                title="Nueva conversación"
                aria-label="Iniciar nueva conversación con GIA"
                className="p-1.5 rounded-md text-[var(--wiki-text-muted)] hover:text-[var(--wiki-text)] hover:bg-[var(--wiki-surface-alt)] transition-colors"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onClose}
                title="Cerrar chat"
                aria-label="Cerrar chat con GIA"
                className="p-1.5 rounded-md text-[var(--wiki-text-muted)] hover:text-[var(--wiki-text)] hover:bg-[var(--wiki-surface-alt)] transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Context strip */}
          <div className="px-4 py-1.5 text-[11px] font-wiki-mono border-b border-[var(--wiki-border-light)] bg-[var(--wiki-surface-alt)]/70 text-[var(--wiki-text-muted)] flex items-center justify-between gap-2">
            <span className="truncate">Leyendo: {activeArticleTitle}</span>
            <span className="text-[#00f5c4] shrink-0">ES</span>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-wrap break-words ${
                      isUser
                        ? 'bg-[var(--wiki-accent)] text-[var(--wiki-accent-fg)] font-medium rounded-br-sm'
                        : 'border border-[var(--wiki-border)] bg-[var(--wiki-surface)] text-[var(--wiki-text)] rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {!isUser && msg.id !== 'gia-welcome' && (
                    <button
                      type="button"
                      onClick={() => void handleCopy(msg.id, msg.text)}
                      className="mt-1 inline-flex items-center gap-1 text-[10px] text-[var(--wiki-text-muted)] hover:text-[var(--wiki-link)] px-1"
                    >
                      {copiedId === msg.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" aria-hidden="true" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" aria-hidden="true" />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              );
            })}

            {messages.length === 1 && !isLoading && (
              <div className="pt-1 space-y-1.5">
                <p className="text-[11px] font-medium text-[var(--wiki-text-muted)]">
                  Sugerencias rápidas:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="text-left text-[11px] px-2.5 py-1.5 rounded-lg border border-[var(--wiki-border)] bg-[var(--wiki-surface)] hover:border-[var(--wiki-accent)] hover:bg-[var(--wiki-surface-alt)] text-[var(--wiki-text)] transition-colors"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isLoading && (
              <div className="flex items-start">
                <div className="inline-flex items-center gap-2 rounded-xl rounded-bl-sm border border-[var(--wiki-border)] bg-[var(--wiki-surface)] px-3.5 py-2.5 text-xs text-[var(--wiki-text-muted)]">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--wiki-accent)]" aria-hidden="true" />
                  <span>GIA está escribiendo...</span>
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-lg border border-red-500/45 bg-red-500/10 px-3 py-2.5 text-xs text-red-300"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="leading-relaxed">{errorMsg}</p>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-[var(--wiki-border)] bg-[var(--wiki-surface)]"
          >
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Escribe tu pregunta a GIA en español..."
                disabled={isLoading}
                className="flex-1 resize-none rounded-lg border border-[var(--wiki-border)] bg-[var(--wiki-bg)] px-3 py-2 text-xs sm:text-[13px] text-[var(--wiki-text)] placeholder:text-[var(--wiki-text-muted)] focus:outline-2 focus:outline-[var(--wiki-accent)] max-h-28 min-h-[38px]"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Enviar mensaje a GIA"
                className="inline-flex items-center justify-center h-[38px] px-3.5 rounded-lg bg-[var(--wiki-accent)] hover:bg-[var(--wiki-accent-hover)] disabled:opacity-45 disabled:cursor-not-allowed text-[var(--wiki-accent-fg)] text-xs font-semibold transition-colors shrink-0"
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </form>
        </section>
      )}
    </>
  );
};
