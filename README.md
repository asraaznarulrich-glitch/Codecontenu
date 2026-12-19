# Codecontenu — Portfolio éditorial

Portfolio personnel bilingue (FR/EN) de Codecontenu : administration web, développement d'applications et intégration de solutions IA.

## Stack

- React 19, TypeScript, Vite 8 et Tailwind CSS 4
- Netlify pour l'hébergement du front-end et des fonctions serverless
- Netlify Functions pour le chat IA, le formulaire de contact et les briefs
- Gemini API pour l'assistant IA
- Resend pour l'envoi des formulaires par email

## Déploiement Netlify

Le dépôt est préparé pour Netlify avec les réglages suivants :

- Build command : `npm run build`
- Publish directory : `dist`
- Functions directory : `netlify/functions`
- Runtime Node.js : 22

### Étapes

1. Connecter le dépôt GitHub à Netlify et choisir la branche `main` (ou la branche de préparation après validation).
2. Vérifier les paramètres de build ci-dessus ; Netlify les lit aussi dans `netlify.toml`.
3. Ajouter les variables d'environnement décrites ci-dessous dans **Site configuration → Environment variables**.
4. Déployer, puis tester les routes `/api/chat`, `/api/contact` et `/api/brief`.
5. Connecter le domaine personnalisé et vérifier le HTTPS avant de communiquer l'adresse publique.

### Variables Netlify

| Variable | Obligatoire | Utilité |
| --- | --- | --- |
| `GEMINI_API_KEY` | Oui pour le chat IA | Clé privée Gemini, utilisée uniquement côté fonction |
| `GEMINI_MODEL` | Non | Modèle Gemini ; valeur par défaut : `gemini-helium` |
| `SECONDARY_API_KEY` | Non | Clé du fournisseur IA de secours |
| `SECONDARY_API_URL` | Non | Endpoint HTTPS compatible OpenAI du fournisseur secondaire |
| `SECONDARY_API_MODEL` | Non | Modèle du fournisseur secondaire |
| `AI_ROTATION_HOURS` | Non | Intervalle de rotation entre fournisseurs |
| `CONTACT_EMAIL` | Oui pour recevoir les formulaires | Adresse destinataire |
| `RESEND_API_KEY` | Oui pour l'envoi email | Clé API Resend |
| `RESEND_FROM_EMAIL` | Oui en production | Expéditeur vérifié dans Resend |
| `VITE_CONTACT_EMAIL` | Non | Adresse affichée sur le site |
| `VITE_WHATSAPP_NUMBER` | Non | Numéro WhatsApp international, sans + ni espaces |

Ne jamais préfixer les clés privées par `VITE_` : toute variable `VITE_*` est intégrée au code client.

### Domaines et référencement

Les fichiers SEO utilisent actuellement `https://codecontenu.fr` comme domaine canonique. Avant le lancement, confirmer que ce domaine est bien celui connecté à Netlify ; sinon remplacer ce domaine dans `index.html`, `public/robots.txt` et `public/sitemap.xml`.

### Fonctions serverless

- `POST /api/chat` : assistant Gemini.
- `POST /api/contact` : formulaire de contact.
- `POST /api/brief` : demandes de devis.

Les fonctions partagent la logique email et la validation côté serveur. Le limiteur de débit en mémoire reste une protection de base par instance serverless ; pour un trafic important, le remplacer par un stockage partagé (Redis/Upstash ou équivalent).

## Développement local

```bash
npm install
npm run dev
```

Le serveur Express de développement démarre le site et les routes API sur `http://localhost:3000`. Le déploiement Netlify n'utilise pas ce serveur Express : il utilise les fonctions dans `netlify/functions/`.
