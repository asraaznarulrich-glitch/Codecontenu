import { GEMINI_CONFIG } from '../config.ts';
import { getGeminiClient } from '../geminiClient.ts';
import { buildCodecontenuSystemInstruction } from '../prompts/codecontenuContext.ts';
import type { AskQuestionInput } from '../utils/validate.ts';

export interface GeminiAnswerResult {
  ok: true;
  answer: string;
  model: string;
}

export interface GeminiErrorResult {
  ok: false;
  status: number;
  code: string;
  error: string;
}

export type AskGeminiResult = GeminiAnswerResult | GeminiErrorResult;

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getHttpStatusFromError(err: unknown): number | undefined {
  if (!err || typeof err !== 'object') return undefined;
  const candidate = err as { status?: unknown; statusCode?: unknown };
  if (typeof candidate.status === 'number') return candidate.status;
  if (typeof candidate.statusCode === 'number') return candidate.statusCode;
  return undefined;
}

function buildInputTurns(payload: AskQuestionInput) {
  if (payload.history.length === 0) {
    return payload.question;
  }

  return [
    ...payload.history.map((item) =>
      item.role === 'user'
        ? {
            type: 'user_input' as const,
            content: [{ type: 'text' as const, text: item.text }],
          }
        : {
            type: 'model_output' as const,
            content: [{ type: 'text' as const, text: item.text }],
          }
    ),
    {
      type: 'user_input' as const,
      content: [{ type: 'text' as const, text: payload.question }],
    },
  ];
}

function mapGeminiError(err: unknown, locale: 'fr' | 'en'): GeminiErrorResult {
  const status = getHttpStatusFromError(err);
  const message = err instanceof Error ? err.message : String(err);

  if (status === 403 || /PERMISSION_DENIED|API_KEY_INVALID/i.test(message)) {
    return {
      ok: false,
      status: 403,
      code: 'API_KEY_INVALID',
      error:
        locale === 'en'
          ? 'Please verify the Gemini API key in Settings > Secrets.'
          : 'Merci de vérifier la clé API Gemini dans Settings > Secrets.',
    };
  }

  if (status === 429 || /RESOURCE_EXHAUSTED/i.test(message)) {
    return {
      ok: false,
      status: 429,
      code: 'RATE_LIMITED',
      error:
        locale === 'en'
          ? 'The AI quota is temporarily reached. Please try again in a moment.'
          : 'Le quota de l’assistant IA est momentanément atteint. Merci de réessayer dans un instant.',
    };
  }

  if (status === 404 || /NOT_FOUND/i.test(message)) {
    return {
      ok: false,
      status: 404,
      code: 'MODEL_NOT_FOUND',
      error:
        locale === 'en'
          ? `The configured model "${GEMINI_CONFIG.defaultModel}" could not be found.`
          : `Le modèle configuré « ${GEMINI_CONFIG.defaultModel} » est introuvable.`,
    };
  }

  console.error('[gemini-service-error]', status ?? 'unknown', message.slice(0, 300));
  return {
    ok: false,
    status: 502,
    code: 'UPSTREAM_ERROR',
    error:
      locale === 'en'
        ? 'The AI service is temporarily unavailable. Please try again later.'
        : 'Le service IA est momentanément indisponible. Merci de réessayer plus tard.',
  };
}

/**
 * Interroge Gemini via l'API Interactions (@google/genai) en mode sans conservation serveur (store: false).
 */
export async function askGemini(payload: AskQuestionInput): Promise<AskGeminiResult> {
  const ai = getGeminiClient();

  if (!ai) {
    return {
      ok: false,
      status: 503,
      code: 'GEMINI_NOT_CONFIGURED',
      error:
        payload.locale === 'en'
          ? 'The Gemini API key is not configured on the server yet (Settings > Secrets).'
          : 'La clé API Gemini n’est pas encore configurée sur le serveur (Settings > Secrets).',
    };
  }

  const systemInstruction = buildCodecontenuSystemInstruction(payload.locale);
  const input = buildInputTurns(payload);

  let lastError: unknown;
  for (let attempt = 0; attempt <= GEMINI_CONFIG.maxRetries; attempt += 1) {
    try {
      const interaction = await ai.interactions.create({
        model: GEMINI_CONFIG.defaultModel,
        input,
        system_instruction: systemInstruction,
        generation_config: {
          thinking_level: GEMINI_CONFIG.thinkingLevel,
        },
        store: false,
      });

      const answer = interaction.output_text?.trim();
      if (!answer) {
        return {
          ok: false,
          status: 502,
          code: 'EMPTY_RESPONSE',
          error:
            payload.locale === 'en'
              ? 'No response text was returned by the model.'
              : 'Aucune réponse textuelle n’a été retournée par le modèle.',
        };
      }

      return {
        ok: true,
        answer,
        model: GEMINI_CONFIG.defaultModel,
      };
    } catch (err) {
      lastError = err;
      const status = getHttpStatusFromError(err);
      const isTransient = status === 429 || status === 503 || status === 500;
      if (!isTransient || attempt === GEMINI_CONFIG.maxRetries) {
        break;
      }
      await wait(GEMINI_CONFIG.retryBaseDelayMs * 2 ** attempt);
    }
  }

  return mapGeminiError(lastError, payload.locale);
}
