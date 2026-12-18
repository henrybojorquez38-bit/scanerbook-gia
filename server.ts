import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const GEMINI_FREE_MODEL = 'gemini-4-hydrogen';

let cachedAiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('MISSING_GEMINI_API_KEY');
  }
  if (!cachedAiClient) {
    cachedAiClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });
  }
  return cachedAiClient;
}

interface ClientChatMessage {
  role: 'user' | 'assistant';
  text: string;
}

interface ChatSessionState {
  steps: unknown[];
  updatedAt: number;
}

const sessionStore = new Map<string, ChatSessionState>();
const MAX_SESSIONS = 200;

function pruneSessionStore() {
  if (sessionStore.size <= MAX_SESSIONS) return;
  let oldestKey: string | null = null;
  let oldestTime = Infinity;
  for (const [key, value] of sessionStore.entries()) {
    if (value.updatedAt < oldestTime) {
      oldestTime = value.updatedAt;
      oldestKey = key;
    }
  }
  if (oldestKey) {
    sessionStore.delete(oldestKey);
  }
}

function buildGiaSystemInstruction(contextArticleTitle?: string): string {
  const articleHint = contextArticleTitle
    ? `\nEl lector está consultando actualmente la sección o artículo: «${contextArticleTitle}».`
    : '';

  return [
    'Eres GIA, la inteligencia artificial oficial de Scaner y la guía interactiva de «scanerbook GIA» ("GIA es la IA oficial de Scaner; es el libro de la IA de Scaner").',
    'Responde SIEMPRE en español claro, cercano, preciso y bien estructurado.',
    'Conoces a fondo la plataforma scanerbook GIA y puedes orientar al usuario sobre:',
    '- Portada de scanerbook GIA y sus herramientas (lectura en voz alta, exportación a PDF, historial persistente, temas Matrix Verde Cian y conversor Hexadecimal / Unicode).',
    '- Librería BIO-ADN-CMH-IA: librería bio-inspirada de criaturas míticas para uso como herramienta de IA con modelos educativos y no organismos reales, respaldada por UniProtKB y el Genoma Humano GRCh38 (módulos: Dragón Escupefuego, Kraken Gigante, Unicornio, Ave Fénix y Genoma Humano GRCh38).',
    '- Nuestras investigaciones: fuentes propias del ecosistema Scaner (Sistemobile, Sistemobile DC, GAMETA, SXcaner, MSN Correo Digital, Mobile Store, Xtudio/Gadrael, Bot Táctico CODM y Librería BIO-ADN-CMH-IA), recordando que de la Librería BIO-ADN-CMH-IA nacerá Gameta con toda nuestra información.',
    '- Artículos del catálogo: Taurus do Brasil (Milton Motta Pellegrinetti, 1925–2009), Historial de Google, Android, Google Gemini, Unicode, Sistema hexadecimal y Referencias.',
    'Si te preguntan algo general fuera del libro, responde igualmente en español con rigor y claridad.',
    'Mantén respuestas concisas y útiles (usa listas breves cuando ayuden a la lectura).',
    articleHint,
  ]
    .filter(Boolean)
    .join('\n');
}

function isRetryableStatus(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const record = err as { status?: number; code?: number; message?: string };
  const status = record.status ?? record.code;
  if (status === 429 || status === 500 || status === 502 || status === 503 || status === 504) {
    return true;
  }
  const msg = String(record.message ?? '').toLowerCase();
  return msg.includes('timeout') || msg.includes('temporarily') || msg.includes('econnreset');
}

type CreateInteractionArgs = Parameters<GoogleGenAI['interactions']['create']>[0];
type ModelInteractionInput = CreateInteractionArgs extends { input?: infer I } ? I : string;

async function createInteractionWithRetry(
  ai: GoogleGenAI,
  args: {
    input: unknown;
    systemInstruction: string;
  },
  maxAttempts = 3
) {
  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await ai.interactions.create({
        model: GEMINI_FREE_MODEL,
        input: args.input as ModelInteractionInput,
        system_instruction: args.systemInstruction,
        store: false,
      });
    } catch (err) {
      lastError = err;
      if (attempt < maxAttempts && isRetryableStatus(err)) {
        const delayMs = 350 * Math.pow(2, attempt - 1);
        await new Promise((resolve) => setTimeout(resolve, delayMs));
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'scanerbook GIA', model: GEMINI_FREE_MODEL });
  });

  app.post('/api/gia-chat', async (req: Request, res: Response) => {
    try {
      const body = req.body as {
        message?: unknown;
        history?: unknown;
        sessionId?: unknown;
        contextArticleTitle?: unknown;
      };

      const message = typeof body?.message === 'string' ? body.message.trim() : '';
      if (!message) {
        res.status(400).json({ error: 'Escribe un mensaje para conversar con GIA.' });
        return;
      }
      if (message.length > 4000) {
        res.status(400).json({ error: 'El mensaje es demasiado largo (máximo 4000 caracteres).' });
        return;
      }

      const sessionId =
        typeof body?.sessionId === 'string' && body.sessionId.trim().length <= 120
          ? body.sessionId.trim()
          : '';
      const contextArticleTitle =
        typeof body?.contextArticleTitle === 'string'
          ? body.contextArticleTitle.trim().slice(0, 140)
          : undefined;

      const rawHistory: ClientChatMessage[] = Array.isArray(body?.history)
        ? body.history
            .filter(
              (item): item is ClientChatMessage =>
                Boolean(item) &&
                typeof item === 'object' &&
                ((item as ClientChatMessage).role === 'user' ||
                  (item as ClientChatMessage).role === 'assistant') &&
                typeof (item as ClientChatMessage).text === 'string' &&
                (item as ClientChatMessage).text.trim().length > 0
            )
            .slice(-12)
        : [];

      const ai = getGeminiClient();
      const systemInstruction = buildGiaSystemInstruction(contextArticleTitle);

      const existingSession = sessionId ? sessionStore.get(sessionId) : undefined;
      let interactionInput: unknown;

      if (existingSession && existingSession.steps.length > 0) {
        interactionInput = [
          ...existingSession.steps,
          { type: 'user_input', content: [{ type: 'text', text: message }] },
        ];
      } else if (rawHistory.length > 0) {
        const transcript = rawHistory
          .map((m) => `${m.role === 'user' ? 'Usuario' : 'GIA'}: ${m.text.trim()}`)
          .join('\n\n');
        interactionInput = `Contexto previo de la conversación:\n${transcript}\n\nMensaje actual del usuario:\n${message}`;
      } else {
        interactionInput = message;
      }

      const interaction = await createInteractionWithRetry(ai, {
        input: interactionInput,
        systemInstruction,
      });

      const replyText = interaction.output_text?.trim();
      if (!replyText) {
        res.status(502).json({
          error: 'GIA no devolvió texto en esta respuesta. Inténtalo de nuevo.',
        });
        return;
      }

      if (sessionId) {
        const baseSteps =
          existingSession && existingSession.steps.length > 0
            ? existingSession.steps
            : [{ type: 'user_input', content: [{ type: 'text', text: message }] }];

        const nextSteps =
          existingSession && existingSession.steps.length > 0
            ? [
                ...baseSteps,
                { type: 'user_input', content: [{ type: 'text', text: message }] },
                ...(interaction.steps ?? []),
              ]
            : [
                {
                  type: 'user_input',
                  content: [
                    {
                      type: 'text',
                      text: typeof interactionInput === 'string' ? interactionInput : message,
                    },
                  ],
                },
                ...(interaction.steps ?? []),
              ];

        sessionStore.set(sessionId, {
          steps: nextSteps.slice(-28),
          updatedAt: Date.now(),
        });
        pruneSessionStore();
      }

      res.json({
        reply: replyText,
        model: GEMINI_FREE_MODEL,
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);

      if (message === 'MISSING_GEMINI_API_KEY') {
        res.status(503).json({
          error:
            'Falta configurar GEMINI_API_KEY en el servidor (Settings > Secrets en AI Studio).',
        });
        return;
      }

      const errObj = err as { status?: number; code?: number; message?: string };
      const status = errObj?.status ?? errObj?.code;

      if (status === 400 || status === 403 || message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')) {
        res.status(502).json({
          error:
            'La clave de Gemini en el servidor no es válida o no tiene permisos. Revisa GEMINI_API_KEY en Settings > Secrets.',
        });
        return;
      }

      if (status === 429 || message.includes('RESOURCE_EXHAUSTED')) {
        res.status(429).json({
          error:
            'Se alcanzó temporalmente el límite gratuito de solicitudes de Gemini. Espera unos segundos e inténtalo nuevamente.',
        });
        return;
      }

      console.error('[api/gia-chat] Error calling Gemini:', err);
      res.status(500).json({
        error: 'Ocurrió un error al consultar a GIA en el servidor. Inténtalo nuevamente.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`scanerbook GIA server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
