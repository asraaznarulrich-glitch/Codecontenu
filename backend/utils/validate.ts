import { z } from 'zod';
import { GEMINI_CONFIG } from '../config.ts';

export const aiHistoryItemSchema = z.object({
  role: z.enum(['user', 'assistant']),
  text: z.string().trim().min(1).max(GEMINI_CONFIG.maxHistoryMessageLength),
});

export const askQuestionSchema = z.object({
  question: z
    .string()
    .trim()
    .min(2, 'La question est trop courte.')
    .max(GEMINI_CONFIG.maxQuestionLength, 'La question est trop longue.'),
  locale: z.enum(['fr', 'en']).optional().default('fr'),
  history: z
    .array(aiHistoryItemSchema)
    .max(GEMINI_CONFIG.maxHistoryMessages)
    .optional()
    .default([]),
});

export type AskQuestionInput = z.infer<typeof askQuestionSchema>;
export type AiHistoryItem = z.infer<typeof aiHistoryItemSchema>;
