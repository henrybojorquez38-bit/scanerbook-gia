import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const GEMINI_FREE_MODEL = 'gemini-3.5-flash-lite';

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

function mapGeminiError(err: unknown): { status: number; message: string } {
  const rawMessage = err instanceof Error ? err.message : String(err);

  if (rawMessage === 'MISSING_GEMINI_API_KEY') {
    return {
      status: 503,
      message:
        'Falta configurar GEMINI_API_KEY en el servidor (Settings > Secrets en AI Studio).',
    };
  }

  const errObj = err as { status?: number; code?: number; message?: string };
  const status = errObj?.status ?? errObj?.code;

  if (
    status === 400 ||
    status === 403 ||
    rawMessage.includes('API_KEY_INVALID') ||
    rawMessage.includes('PERMISSION_DENIED')
  ) {
    return {
      status: 502,
      message:
        'La clave de Gemini en el servidor no es válida o no tiene permisos. Revisa GEMINI_API_KEY en Settings > Secrets.',
    };
  }

  if (status === 429 || rawMessage.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message:
        'Se alcanzó temporalmente el límite gratuito de solicitudes de Gemini. Espera unos segundos e inténtalo nuevamente.',
    };
  }

  return {
    status: 500,
    message: 'Ocurrió un error al consultar a GIA en el servidor. Inténtalo nuevamente.',
  };
}

function buildConversationInput(
  message: string,
  history: ClientChatMessage[]
): string {
  if (history.length === 0) {
    return message;
  }
  const transcript = history
    .map((m) => `${m.role === 'user' ? 'Usuario' : 'GIA'}: ${m.text.trim()}`)
    .join('\n\n');
  return `Contexto previo de la conversación:\n${transcript}\n\nMensaje actual del usuario:\n${message}`;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '1mb' }));

  app.use('/api', (_req: Request, res: Response, next) => {
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.setHeader('Pragma', 'no-cache');
    next();
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'scanerbook GIA', model: GEMINI_FREE_MODEL });
  });

  app.options('/api/gia-chat', (_req: Request, res: Response) => {
    res.status(204).end();
  });

  app.post('/api/gia-chat', async (req: Request, res: Response) => {
    const body = req.body as {
      message?: unknown;
      history?: unknown;
      stream?: unknown;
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
          .slice(-10)
      : [];

    const wantsStream =
      body?.stream === true ||
      String(req.headers.accept ?? '').includes('text/event-stream');

    const interactionInput = buildConversationInput(message, rawHistory);
    const systemInstruction = buildGiaSystemInstruction(contextArticleTitle);

    if (wantsStream) {
      let ai: GoogleGenAI;
      try {
        ai = getGeminiClient();
      } catch (err) {
        const mapped = mapGeminiError(err);
        res.status(mapped.status).json({ error: mapped.message });
        return;
      }

      res.status(200);
      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.setHeader('X-Accel-Buffering', 'no');
      res.flushHeaders();

      let closed = false;
      res.on('close', () => {
        if (!res.writableEnded) {
          closed = true;
        }
      });

      const sendSse = (payload: Record<string, unknown>) => {
        if (closed || res.writableEnded) return;
        res.write(`data: ${JSON.stringify(payload)}\n\n`);
      };

      // Send immediate comment + periodic heartbeat so gateways never time out waiting for first byte
      res.write(': connected\n\n');
      const heartbeat = setInterval(() => {
        if (!closed && !res.writableEnded) {
          res.write(': ping\n\n');
        }
      }, 4000);

      try {
        let emittedChars = 0;

        for (let attempt = 1; attempt <= 2; attempt++) {
          try {
            const stream = await ai.interactions.create({
              model: GEMINI_FREE_MODEL,
              input: interactionInput,
              system_instruction: systemInstruction,
              stream: true,
              store: false,
            });

            for await (const event of stream) {
              if (closed) break;
              if (
                event.event_type === 'step.delta' &&
                event.delta.type === 'text' &&
                event.delta.text
              ) {
                emittedChars += event.delta.text.length;
                sendSse({ type: 'delta', text: event.delta.text });
              }
            }
            break;
          } catch (err) {
            if (attempt === 1 && emittedChars === 0 && isRetryableStatus(err) && !closed) {
              await new Promise((resolve) => setTimeout(resolve, 350));
              continue;
            }
            throw err;
          }
        }

        if (!closed && !res.writableEnded) {
          if (emittedChars === 0) {
            sendSse({
              type: 'error',
              error: 'GIA no devolvió texto en esta respuesta. Inténtalo de nuevo.',
            });
          } else {
            sendSse({ type: 'done', model: GEMINI_FREE_MODEL });
          }
        }
      } catch (err) {
        console.error('[api/gia-chat] Stream error calling Gemini:', err);
        if (!closed && !res.writableEnded) {
          const mapped = mapGeminiError(err);
          sendSse({ type: 'error', error: mapped.message });
        }
      } finally {
        clearInterval(heartbeat);
        if (!res.writableEnded) {
          res.end();
        }
      }
      return;
    }

    try {
      const ai = getGeminiClient();
      let lastError: unknown;
      let interaction: Awaited<ReturnType<GoogleGenAI['interactions']['create']>> | null = null;

      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          interaction = await ai.interactions.create({
            model: GEMINI_FREE_MODEL,
            input: interactionInput,
            system_instruction: systemInstruction,
            store: false,
          });
          break;
        } catch (err) {
          lastError = err;
          if (attempt < 2 && isRetryableStatus(err)) {
            await new Promise((resolve) => setTimeout(resolve, 350));
            continue;
          }
          throw err;
        }
      }

      if (!interaction) {
        throw lastError ?? new Error('No interaction returned');
      }

      const replyText =
        'output_text' in interaction ? interaction.output_text?.trim() : undefined;
      if (!replyText) {
        res.status(502).json({
          error: 'GIA no devolvió texto en esta respuesta. Inténtalo de nuevo.',
        });
        return;
      }

      res.json({
        reply: replyText,
        model: GEMINI_FREE_MODEL,
      });
    } catch (err) {
      console.error('[api/gia-chat] Error calling Gemini:', err);
      const mapped = mapGeminiError(err);
      res.status(mapped.status).json({ error: mapped.message });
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
