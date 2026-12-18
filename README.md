# Codecontenu — Portfolio éditorial

Portfolio personnel de **Codecontenu**, administrateur web et développeur IA basé à Paris, France.  
Design éditorial sobre (fond crème `#F6F2EA`, titres serif `Fraunces` avec accent italique, corps `Plus Jakarta Sans`), mode clair/sombre, bilingue FR/EN (FR par défaut), sans cookie ni publicité.

## Arborescence principale

```text
/
├── index.html                  # Métadonnées SEO, Open Graph, JSON-LD, polices Google
├── server.ts                   # Serveur Express (/api/contact, /api/brief) + Vite
├── vercel.json                 # Réécriture des routes pour le déploiement Vercel
├── .env.example                # Variables d'environnement nécessaires
├── public/
│   ├── books/                  # Couvertures et aperçus téléchargés depuis Chariow
│   ├── robots.txt
│   └── sitemap.xml
└── src/
    ├── App.tsx                 # Routage client, lien d'évitement, thème & langue
    ├── index.css               # Tailwind CSS v4 (@custom-variant dark) & tokens
    ├── types/index.ts          # Types TypeScript centralisés
    ├── contexts/
    │   ├── LanguageContext.tsx # Sélecteur FR/EN et mise à jour des balises SEO
    │   └── ThemeContext.tsx    # Mode clair / sombre
    ├── data/
    │   ├── projects.ts         # 4 projets (Orbitacle, Stuopus Dev Labs, LivingArch, Consultants)
    │   ├── books.ts            # 2 guides Chariow (prix, formats, FAQ, liens locaux)
    │   ├── services.ts         # 8 services (€ + FCFA), processus 4 étapes et FAQ
    │   ├── socials.ts          # 4 réseaux + email de contact
    │   └── translations.ts     # Dictionnaire complet FR/EN
    ├── components/             # Composants réutilisables (Header, Footer, cartes, modale, formulaires)
    └── pages/                  # Accueil, Portfolio, Livres, Services, Réseaux, Contact
```

## Personnaliser les données

- **Projets** : modifiez `src/data/projects.ts`
- **Livres Chariow** : modifiez `src/data/books.ts` et placez les visuels dans `public/books/`
- **Services & prix** : modifiez `src/data/services.ts` et les 3 offres WhatsApp dans `src/data/commercial.ts`
- **Réseaux & email** : modifiez `src/data/socials.ts` (ou les variables `VITE_CONTACT_EMAIL` et `VITE_WHATSAPP_NUMBER`)
- **Traductions FR/EN** : modifiez `src/data/translations.ts`

## Variables d'environnement

Copiez `.env.example` vers `.env` en local :

| Variable | Rôle |
| --- | --- |
| `VITE_CONTACT_EMAIL` | Adresse affichée sur la page Contact et dans le pied de page |
| `VITE_WHATSAPP_NUMBER` | Numéro WhatsApp au format international sans `+` ni espaces (ex. `33612345678`) |
| `CONTACT_EMAIL` | Adresse de destination des formulaires Contact et Brief (côté serveur) |
| `RESEND_API_KEY` | Clé API [Resend](https://resend.com) pour l'envoi d'emails |
| `RESEND_FROM_EMAIL` | Expéditeur vérifié dans Resend (ex. `Codecontenu <bonjour@votredomaine.fr>`) |

> Si `RESEND_API_KEY` ou `CONTACT_EMAIL` n'est pas encore renseigné, les formulaires affichent automatiquement un lien `mailto:` prérempli permettant à l'utilisateur d'envoyer sa demande depuis sa messagerie.

## Déploiement sur Vercel

1. Poussez ce dépôt sur GitHub, GitLab ou Bitbucket.
2. Importez le projet sur [vercel.com](https://vercel.com).
3. Commande de build : `npm run build` · Dossier de sortie : `dist`.
4. Renseignez `VITE_CONTACT_EMAIL`, `CONTACT_EMAIL`, `RESEND_API_KEY` et `RESEND_FROM_EMAIL` dans **Settings → Environment Variables**.
5. Remplacez `https://codecontenu.vercel.app` par votre nom de domaine définitif dans `public/sitemap.xml` et `public/robots.txt`.
6. Si vous utilisez les routes `/api/contact` et `/api/brief` sur Vercel en hébergement statique sans serveur Node persistant, convertissez-les en Vercel Serverless Functions sous `api/contact.ts` et `api/brief.ts` (avec la même logique Resend).

## Développement local

```bash
npm install
npm run dev
```

Le site et l'API Express démarrent sur `http://localhost:3000`.
