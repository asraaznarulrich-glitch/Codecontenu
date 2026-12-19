import { Router, type Request, type Response } from 'express';
import { GEMINI_CONFIG, isGeminiConfigured } from '../config.ts';
import { askGemini } from '../services/geminiService.ts';
import { createRateLimiter } from '../utils/rateLimiter.ts';
import { askQuestionSchema } from '../utils/validate.ts';

export const aiRouter = Router();

const aiRateLimiter = createRateLimiter(
  GEMINI_CONFIG.rateLimitMax,
  GEMINI_CONFIG.rateLimitWindowMs
);

/**
 * GET /api/ai/status
 * Permet de vérifier si le backend IA est prêt sans exposer de clé.
 */
aiRouter.get('/status', (_req: Request, res: Response) => {
  res.json({
    available: isGeminiConfigured(),
    model: GEMINI_CONFIG.defaultModel,
  });
});

/**
 * POST /api/ai/ask
 * Corps JSON : { question: string, locale?: 'fr' | 'en', history?: Array<{ role: 'user' | 'assistant', text: string }> }
 */
aiRouter.post('/ask', async (req: Request, res: Response) => {
  const ip = req.ip || 'unknown';
  if (aiRateLimiter.isLimited(ip)) {
    res.status(429).json({
      error: 'Trop de questions envoyées récemment. Merci de patienter quelques minutes.',
      code: 'RATE_LIMITED',
    });
    return;
  }

  const parsed = askQuestionSchema.safeParse(req.body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || 'Requête invalide.';
    res.status(400).json({
      error: firstIssue,
      code: 'INVALID_INPUT',
    });
    return;
  }

  const result = await askGemini(parsed.data);
  if (!result.ok) {
    res.status(result.status).json({
      error: result.error,
      code: result.code,
    });
    return;
  }

  res.status(200).json({
    answer: result.answer,
    model: result.model,
  });
});
