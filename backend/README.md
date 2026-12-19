# Backend IA — Codecontenu

Ce dossier centralise toute la logique serveur dédiée à l'intégration de l'API **Gemini** (`@google/genai` via l'API **Interactions**). Il est déjà branché dans `server.ts` sous le préfixe `/api/ai`.

## Structure

- `config.ts` — Modèle par défaut (`gemini-helium`), limites de validation et limitation de débit.
- `geminiClient.ts` — Instance serveur partagée `GoogleGenAI` configurée à partir de `process.env.GEMINI_API_KEY`.
- `prompts/codecontenuContext.ts` — Contexte officiel de Codecontenu (services, tarifs FCFA/€, projets, guides, conditions) transmis à Gemini.
- `services/geminiService.ts` — Appel `ai.interactions.create` en mode sans conservation serveur (`store: false`), reprise automatique et gestion claire des erreurs.
- `routes/aiRoutes.ts` — Routes Express prêtes à l'emploi :
  - `GET /api/ai/status` — Indique si la clé serveur est configurée et quel modèle est actif.
  - `POST /api/ai/ask` — Répond à une question utilisateur (`{ question, locale?, history? }`).
- `utils/validate.ts` — Validation des requêtes avec `zod`.
- `utils/rateLimiter.ts` — Limitation de débit par IP en mémoire (sans cookie).

## Exemple d'appel depuis le front-end

```ts
const res = await fetch('/api/ai/ask', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    question: 'Combien coûte un site vitrine ?',
    locale: 'fr',
  }),
});
const data = await res.json();
```

## Variables d'environnement (côté serveur uniquement)

- `GEMINI_API_KEY` — Clé API Gemini gérée dans **Settings > Secrets**.
- `GEMINI_MODEL` — *(Optionnel)* Remplace le modèle par défaut (`gemini-helium`).
