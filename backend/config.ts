export const GEMINI_CONFIG = {
  /** Modèle par défaut recommandé pour les questions-réponses rapides. */
  defaultModel: process.env.GEMINI_MODEL?.trim() || 'gemini-helium',
  /** Niveau de raisonnement léger pour des réponses rapides et sobres. */
  thinkingLevel: 'low' as const,
  /** Limites de validation pour les requêtes utilisateur. */
  maxQuestionLength: 1500,
  maxHistoryMessages: 10,
  maxHistoryMessageLength: 1500,
  /** Limitation de débit par IP (en mémoire, sans cookie). */
  rateLimitMax: 12,
  rateLimitWindowMs: 10 * 60 * 1000,
  /** Paramètres de reprise automatique sur erreur transitoire. */
  maxRetries: 2,
  retryBaseDelayMs: 400,
} as const;

export function getGeminiApiKey(): string {
  return (process.env.GEMINI_API_KEY || '').trim();
}

export function isGeminiConfigured(): boolean {
  const key = getGeminiApiKey();
  return key.length > 0 && key !== 'MY_GEMINI_API_KEY';
}
