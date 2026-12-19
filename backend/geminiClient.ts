import { GoogleGenAI } from '@google/genai';
import { getGeminiApiKey, isGeminiConfigured } from './config.ts';

let cachedClient: GoogleGenAI | null = null;
let cachedKey = '';

/**
 * Retourne un client @google/genai partagé côté serveur.
 * L'en-tête User-Agent 'aistudio-build' est systématiquement défini.
 */
export function getGeminiClient(): GoogleGenAI | null {
  if (!isGeminiConfigured()) {
    return null;
  }

  const apiKey = getGeminiApiKey();
  if (cachedClient && cachedKey === apiKey) {
    return cachedClient;
  }

  cachedClient = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
  cachedKey = apiKey;

  return cachedClient;
}
