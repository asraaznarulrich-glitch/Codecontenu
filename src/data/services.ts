import type { ProcessStep, ServiceFaqItem, ServiceItem } from '../types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'site-vitrine',
    number: '01',
    title: {
      fr: 'Site vitrine ou portfolio',
      en: 'Showcase site or portfolio',
    },
    summary: {
      fr: 'Un site éditorial rapide, responsive et soigné pour présenter votre activité, vos réalisations et convertir vos visiteurs.',
      en: 'A fast, responsive, editorial website crafted to showcase your work, clarify your offer, and turn visitors into inquiries.',
    },
    included: {
      fr: ['Design sur mesure', 'Version bilingue FR/EN', 'SEO de base et Open Graph', 'Mise en ligne complète'],
      en: ['Bespoke editorial design', 'Bilingual FR/EN setup', 'Core SEO & Open Graph', 'Full production deployment'],
    },
    timeline: {
      fr: '1 à 2 semaines',
      en: '1 to 2 weeks',
    },
    priceEur: 400,
    priceFcfaLabel: '262 000 FCFA',
    steps: [
      {
        number: '01',
        title: { fr: 'Brief & direction éditoriale', en: 'Brief & editorial direction' },
        description: {
          fr: 'Définition de la cible, du positionnement, de l’arborescence des pages et du ton typographique avant toute maquette.',
          en: 'Align on audience, positioning, sitemap hierarchy, and typographic voice before starting design.',
        },
        duration: { fr: 'Jour 1 – 2', en: 'Day 1 – 2' },
        deliverable: { fr: 'Plan de site & devis écrit', en: 'Sitemap & written quote' },
        urlPath: 'studio.codecontenu.fr/vitrine/brief',
        screenKey: 'brief',
      },
      {
        number: '02',
        title: { fr: 'Maquette & structure responsive', en: 'Wireframe & responsive layout' },
        description: {
          fr: 'Conception des écrans desktop et mobile : rythme des sections, contrastes AA, hiérarchie claire et aperçu interactif.',
          en: 'Design of desktop and mobile screens: section pacing, AA contrast, clear hierarchy, and interactive preview.',
        },
        duration: { fr: 'Jour 3 – 5', en: 'Day 3 – 5' },
        deliverable: { fr: 'Maquette validée FR/EN', en: 'Approved FR/EN mockup' },
        urlPath: 'studio.codecontenu.fr/vitrine/maquette',
        screenKey: 'wireframe',
      },
      {
        number: '03',
        title: { fr: 'Intégration & bilinguisme FR/EN', en: 'Build & FR/EN localization' },
        description: {
          fr: 'Développement front-end rapide, intégration des textes traduits, mode clair/sombre et optimisation des visuels.',
          en: 'Fast front-end build with localized copy, light/dark themes, and optimized editorial media.',
        },
        duration: { fr: 'Jour 6 – 10', en: 'Day 6 – 10' },
        deliverable: { fr: 'Lien de prévisualisation privé', en: 'Private staging URL' },
        urlPath: 'preview.codecontenu.fr/site-vitrine',
        screenKey: 'build',
      },
      {
        number: '04',
        title: { fr: 'SEO, tests & mise en ligne', en: 'SEO, QA & production launch' },
        description: {
          fr: 'Balises meta, Open Graph, sitemap, vérification mobile et accessibilité, puis connexion au nom de domaine.',
          en: 'Meta tags, Open Graph, sitemap, mobile and accessibility QA, followed by custom domain launch.',
        },
        duration: { fr: 'Jour 11 – 14', en: 'Day 11 – 14' },
        deliverable: { fr: 'Site en ligne & code source', en: 'Live site & source code' },
        urlPath: 'votredomaine.fr',
        screenKey: 'launch',
      },
    ],
  },
  {
    id: 'plateforme-web',
    number: '02',
    title: {
      fr: 'Plateforme ou application web',
      en: 'Web platform or application',
    },
    summary: {
      fr: 'Une application métier ou un SaaS complet conçu avec une architecture claire, sécurisée et prête à évoluer.',
      en: 'A complete SaaS or custom web application engineered with a clean, secure, and scalable architecture.',
    },
    included: {
      fr: ['Comptes utilisateurs et accès', 'Base de données structurée', 'Intégration de paiement', 'Tableau de bord de gestion'],
      en: ['User accounts & permissions', 'Structured database', 'Payment integration', 'Management dashboard'],
    },
    timeline: {
      fr: '3 à 6 semaines',
      en: '3 to 6 weeks',
    },
    priceEur: 1200,
    priceFcfaLabel: '787 000 FCFA',
    steps: [
      {
        number: '01',
        title: { fr: 'Cadrage fonctionnel & schéma', en: 'Scope & data architecture' },
        description: {
          fr: 'Modélisation des rôles utilisateurs, des parcours clés, de la base de données et des règles de sécurité.',
          en: 'Model user roles, core journeys, database tables, and security rules before coding.',
        },
        duration: { fr: 'Semaine 1', en: 'Week 1' },
        deliverable: { fr: 'Schéma BDD & backlog', en: 'Schema & roadmap' },
        urlPath: 'app.codecontenu.fr/architecture/bdd',
        screenKey: 'database',
      },
      {
        number: '02',
        title: { fr: 'Interfaces & parcours d’accès', en: 'UI system & authentication' },
        description: {
          fr: 'Création du tableau de bord, des écrans de connexion/inscription et des formulaires métier responsives.',
          en: 'Build dashboard screens, sign-in flows, and responsive domain forms.',
        },
        duration: { fr: 'Semaine 2', en: 'Week 2' },
        deliverable: { fr: 'Prototype connecté', en: 'Interactive prototype' },
        urlPath: 'app.codecontenu.fr/ui/wireframe',
        screenKey: 'wireframe',
      },
      {
        number: '03',
        title: { fr: 'Logique métier, API & paiement', en: 'Core logic, API & billing' },
        description: {
          fr: 'Connexion des données temps réel, gestion des abonnements ou paiements uniques et vue d’administration.',
          en: 'Connect real data persistence, subscriptions or one-time billing, and admin controls.',
        },
        duration: { fr: 'Semaine 3 – 5', en: 'Week 3 – 5' },
        deliverable: { fr: 'Version bêta testable', en: 'Testable beta build' },
        urlPath: 'app.codecontenu.fr/dashboard',
        screenKey: 'dashboard',
      },
      {
        number: '04',
        title: { fr: 'Tests sécurité & déploiement', en: 'Security QA & deployment' },
        description: {
          fr: 'Recette complète des droits d’accès, sauvegardes automatiques, mise en production et passation technique.',
          en: 'End-to-end permission audit, automated backups, production launch, and handover.',
        },
        duration: { fr: 'Semaine 6', en: 'Week 6' },
        deliverable: { fr: 'Plateforme en production', en: 'Production platform' },
        urlPath: 'votreplateforme.app',
        screenKey: 'launch',
      },
    ],
  },
  {
    id: 'integration-ia',
    number: '03',
    title: {
      fr: 'Intégration d’IA',
      en: 'AI integration',
    },
    summary: {
      fr: 'Ajoutez des fonctionnalités d’intelligence artificielle utiles directement dans votre site ou votre produit existant.',
      en: 'Embed practical artificial intelligence capabilities directly into your existing website or digital product.',
    },
    included: {
      fr: ['Assistant dédié', 'Automatisations métier', 'Génération de contenu intégrée', 'Sécurisation des appels serveur'],
      en: ['Custom AI assistant', 'Workflow automation', 'In-product content generation', 'Secure server-side integration'],
    },
    timeline: {
      fr: '1 à 3 semaines',
      en: '1 to 3 weeks',
    },
    priceEur: 600,
    priceFcfaLabel: '394 000 FCFA',
    steps: [
      {
        number: '01',
        title: { fr: 'Audit des cas d’usage IA', en: 'AI use-case discovery' },
        description: {
          fr: 'Identification des tâches répétitives à automatiser et choix du modèle le plus pertinent selon le coût et la qualité.',
          en: 'Identify high-value tasks to automate and select the optimal model for quality and cost.',
        },
        duration: { fr: 'Jour 1 – 3', en: 'Day 1 – 3' },
        deliverable: { fr: 'Fiche de flux & prompts', en: 'Workflow & prompt spec' },
        urlPath: 'studio.codecontenu.fr/ia/audit',
        screenKey: 'brief',
      },
      {
        number: '02',
        title: { fr: 'Pipeline serveur sécurisé', en: 'Secure server pipeline' },
        description: {
          fr: 'Création des endpoints API côté serveur pour protéger vos clés et encadrer les réponses structurées.',
          en: 'Build protected server-side API endpoints to keep keys private and return structured output.',
        },
        duration: { fr: 'Jour 4 – 8', en: 'Day 4 – 8' },
        deliverable: { fr: 'API IA testée', en: 'Tested AI endpoint' },
        urlPath: 'studio.codecontenu.fr/ia/workflow',
        screenKey: 'ai-flow',
      },
      {
        number: '03',
        title: { fr: 'Interface intégrée au produit', en: 'In-product UI integration' },
        description: {
          fr: 'Intégration sobre de l’assistant ou du générateur dans votre interface existante avec états de chargement clairs.',
          en: 'Seamless integration into your product interface with clear loading and fallback states.',
        },
        duration: { fr: 'Jour 9 – 14', en: 'Day 9 – 14' },
        deliverable: { fr: 'Module fonctionnel', en: 'Working AI module' },
        urlPath: 'produit.fr/assistant',
        screenKey: 'build',
      },
      {
        number: '04',
        title: { fr: 'Calibrage & mise en production', en: 'Tuning & launch' },
        description: {
          fr: 'Tests sur cas réels, limitation des abus, documentation de maintenance et déploiement en production.',
          en: 'Real-world evaluation, rate limiting, concise documentation, and production rollout.',
        },
        duration: { fr: 'Jour 15 – 21', en: 'Day 15 – 21' },
        deliverable: { fr: 'Intégration active & guide', en: 'Live module & guide' },
        urlPath: 'produit.fr/ia-status',
        screenKey: 'launch',
      },
    ],
  },
  {
    id: 'maintenance-web',
    number: '04',
    title: {
      fr: 'Administration et maintenance web',
      en: 'Web administration & maintenance',
    },
    summary: {
      fr: 'Un suivi régulier pour garder votre site rapide, sécurisé, à jour et disponible toute l’année.',
      en: 'Ongoing technical stewardship to keep your platform fast, secure, up to date, and reliable year-round.',
    },
    included: {
      fr: ['Mises à jour techniques', 'Sauvegardes régulières', 'Veille et correctifs sécurité', 'Suivi des performances'],
      en: ['Technical updates', 'Scheduled backups', 'Security monitoring & patches', 'Performance tracking'],
    },
    timeline: {
      fr: 'Suivi continu mensuel',
      en: 'Ongoing monthly retainer',
    },
    priceEur: 80,
    priceSuffix: {
      fr: '/ mois',
      en: '/ month',
    },
    priceFcfaLabel: '52 500 FCFA',
    steps: [
      {
        number: '01',
        title: { fr: 'Audit initial complet', en: 'Initial technical audit' },
        description: {
          fr: 'Vérification de l’hébergement, des certificats SSL, des dépendances, des sauvegardes et de la vitesse.',
          en: 'Review hosting, SSL certificates, dependencies, backups, and Core Web Vitals.',
        },
        duration: { fr: 'Semaine 1', en: 'Week 1' },
        deliverable: { fr: 'Rapport d’état initial', en: 'Baseline audit report' },
        urlPath: 'admin.codecontenu.fr/audit',
        screenKey: 'maintenance',
      },
      {
        number: '02',
        title: { fr: 'Mises à jour & sauvegardes', en: 'Updates & backups' },
        description: {
          fr: 'Mise à jour maîtrisée des paquets, sauvegarde vérifiée avant intervention et plan de retour arrière.',
          en: 'Safe dependency updates, verified backups before changes, and clean rollback plans.',
        },
        duration: { fr: 'Chaque semaine', en: 'Weekly' },
        deliverable: { fr: 'Sauvegardes planifiées', en: 'Verified backups' },
        urlPath: 'admin.codecontenu.fr/backups',
        screenKey: 'database',
      },
      {
        number: '03',
        title: { fr: 'Sécurité & surveillance active', en: 'Security & monitoring' },
        description: {
          fr: 'Suivi de la disponibilité, correction rapide des failles critiques et nettoyage des erreurs serveur.',
          en: 'Uptime monitoring, fast patching of critical vulnerabilities, and error triage.',
        },
        duration: { fr: 'En continu', en: 'Continuous' },
        deliverable: { fr: 'Veille & correctifs', en: 'Monitoring & patches' },
        urlPath: 'admin.codecontenu.fr/security',
        screenKey: 'dashboard',
      },
      {
        number: '04',
        title: { fr: 'Bilan mensuel & optimisations', en: 'Monthly review & tuning' },
        description: {
          fr: 'Envoi d’une synthèse claire des actions menées, des performances et des améliorations recommandées.',
          en: 'Clear monthly summary of maintenance tasks, speed metrics, and next improvements.',
        },
        duration: { fr: 'Fin de mois', en: 'End of month' },
        deliverable: { fr: 'Synthèse mensuelle', en: 'Monthly summary' },
        urlPath: 'admin.codecontenu.fr/rapport',
        screenKey: 'launch',
      },
    ],
  },
  {
    id: 'page-de-vente',
    number: '05',
    title: {
      fr: 'Page de vente et tunnel de conversion',
      en: 'Sales page & conversion funnel',
    },
    summary: {
      fr: 'Une page structurée pour présenter une offre, lever les objections et guider clairement vers l’action.',
      en: 'A focused landing page structured to clarify your offer, answer objections, and guide visitors toward conversion.',
    },
    included: {
      fr: ['Architecture persuasive', 'Design mobile-first rapide', 'Intégration lien de paiement', 'Vérification accessibilité'],
      en: ['Conversion-led copy structure', 'Fast mobile-first layout', 'Checkout link integration', 'Accessibility review'],
    },
    timeline: {
      fr: '5 à 10 jours',
      en: '5 to 10 days',
    },
    priceEur: 300,
    priceFcfaLabel: '197 000 FCFA',
    steps: [
      {
        number: '01',
        title: { fr: 'Offre & message principal', en: 'Offer & core messaging' },
        description: {
          fr: 'Clarification de la promesse, des preuves, du prix et des objections fréquentes avant de dessiner.',
          en: 'Clarify core promise, proof points, pricing, and common objections before layout.',
        },
        duration: { fr: 'Jour 1 – 2', en: 'Day 1 – 2' },
        deliverable: { fr: 'Plan de page structuré', en: 'Structured copy outline' },
        urlPath: 'studio.codecontenu.fr/tunnel/offre',
        screenKey: 'brief',
      },
      {
        number: '02',
        title: { fr: 'Architecture persuasive', en: 'Conversion wireframe' },
        description: {
          fr: 'Hiérarchie des blocs : accroche, démonstration, bénéfices, FAQ et appels à l’action sans distraction.',
          en: 'Section pacing: hero, demo, benefits, FAQ, and distraction-free calls to action.',
        },
        duration: { fr: 'Jour 3 – 4', en: 'Day 3 – 4' },
        deliverable: { fr: 'Parcours de conversion', en: 'Conversion wireframe' },
        urlPath: 'studio.codecontenu.fr/tunnel/structure',
        screenKey: 'funnel',
      },
      {
        number: '03',
        title: { fr: 'Design mobile-first & paiement', en: 'Mobile-first UI & checkout' },
        description: {
          fr: 'Intégration soignée pensée d’abord pour mobile, reliée directement à Chariow, Stripe ou votre lien de vente.',
          en: 'Clean mobile-first implementation wired directly to Chariow, Stripe, or your checkout link.',
        },
        duration: { fr: 'Jour 5 – 8', en: 'Day 5 – 8' },
        deliverable: { fr: 'Page interactive reliée', en: 'Interactive live preview' },
        urlPath: 'offre.votredomaine.fr',
        screenKey: 'build',
      },
      {
        number: '04',
        title: { fr: 'Contrôle vitesse & publication', en: 'Speed check & launch' },
        description: {
          fr: 'Vérification des liens d’achat, rapidité sur réseau mobile, contrastes AA et mise en ligne immédiate.',
          en: 'Checkout QA, mobile speed check, AA contrast audit, and production launch.',
        },
        duration: { fr: 'Jour 9 – 10', en: 'Day 9 – 10' },
        deliverable: { fr: 'Tunnel prêt à vendre', en: 'Ready-to-convert page' },
        urlPath: 'offre.votredomaine.fr/merci',
        screenKey: 'launch',
      },
    ],
  },
  {
    id: 'livre-numerique',
    number: '06',
    title: {
      fr: 'Livre ou guide numérique',
      en: 'Digital book or guide',
    },
    summary: {
      fr: 'Transformation de votre expertise en un guide PDF soigné, structuré et prêt à être commercialisé.',
      en: 'Turn your expertise into a polished, well-structured PDF guide ready for direct online distribution.',
    },
    included: {
      fr: ['Plan et structure éditoriale', 'Rédaction assistée par l’IA', 'Mise en page et couverture', 'Mise en vente sur Chariow'],
      en: ['Editorial outline & structure', 'AI-assisted drafting', 'Typesetting & cover design', 'Chariow store publishing'],
    },
    timeline: {
      fr: '2 à 3 semaines',
      en: '2 to 3 weeks',
    },
    priceEur: 350,
    priceFcfaLabel: '230 000 FCFA',
    steps: [
      {
        number: '01',
        title: { fr: 'Sujet, lecteur & sommaire', en: 'Topic, reader & outline' },
        description: {
          fr: 'Définition de la promesse du guide, de la méthode et du découpage détaillé chapitre par chapitre.',
          en: 'Define the guide promise, teaching method, and detailed chapter-by-chapter outline.',
        },
        duration: { fr: 'Jour 1 – 3', en: 'Day 1 – 3' },
        deliverable: { fr: 'Sommaire éditorial validé', en: 'Approved outline' },
        urlPath: 'edition.codecontenu.fr/sommaire',
        screenKey: 'brief',
      },
      {
        number: '02',
        title: { fr: 'Rédaction assistée & relecture', en: 'Assisted drafting & editing' },
        description: {
          fr: 'Rédaction claire, exemples concrets, exercices pratiques et relecture humaine pour une voix authentique.',
          en: 'Clear drafting, concrete examples, exercises, and human editing for an authentic voice.',
        },
        duration: { fr: 'Jour 4 – 10', en: 'Day 4 – 10' },
        deliverable: { fr: 'Manuscrit complet', en: 'Complete manuscript' },
        urlPath: 'edition.codecontenu.fr/manuscrit',
        screenKey: 'ai-flow',
      },
      {
        number: '03',
        title: { fr: 'Mise en page PDF & couverture', en: 'PDF typesetting & cover' },
        description: {
          fr: 'Conception éditoriale du PDF, création de la couverture et des visuels d’aperçu pour les premières pages.',
          en: 'Editorial PDF layout, cover design, and free-preview page mockups.',
        },
        duration: { fr: 'Jour 11 – 16', en: 'Day 11 – 16' },
        deliverable: { fr: 'PDF final & visuels HD', en: 'Final PDF & HD visuals' },
        urlPath: 'edition.codecontenu.fr/apercu-pdf',
        screenKey: 'book',
      },
      {
        number: '04',
        title: { fr: 'Publication sur Chariow', en: 'Chariow store publishing' },
        description: {
          fr: 'Rédaction de la fiche produit, ajout des visuels, configuration du prix et du téléchargement immédiat.',
          en: 'Product listing copy, preview gallery upload, pricing setup, and instant download delivery.',
        },
        duration: { fr: 'Jour 17 – 21', en: 'Day 17 – 21' },
        deliverable: { fr: 'Page de vente active', en: 'Live store listing' },
        urlPath: 'codecontenu.mychariow.store',
        screenKey: 'launch',
      },
    ],
  },
  {
    id: 'video-reseaux',
    number: '07',
    title: {
      fr: 'Vidéo et contenus pour les réseaux',
      en: 'Short-form video & social content',
    },
    summary: {
      fr: 'Des contenus vidéo courts et percutants pour présenter vos produits, vos guides ou votre savoir-faire.',
      en: 'Concise, engaging short-form videos crafted to introduce your platforms, digital guides, or expertise.',
    },
    included: {
      fr: ['Rédaction du script', 'Montage dynamique', 'Formats courts verticaux', 'Adaptation multi-canaux'],
      en: ['Script writing', 'Clean pacing & editing', 'Vertical short-form exports', 'Multi-channel formatting'],
    },
    timeline: {
      fr: '3 à 7 jours',
      en: '3 to 7 days',
    },
    priceEur: 150,
    priceFcfaLabel: '98 500 FCFA',
    steps: [
      {
        number: '01',
        title: { fr: 'Angle & accroche vidéo', en: 'Concept & hook' },
        description: {
          fr: 'Choix du sujet, de la promesse des 3 premières secondes et de l’appel à l’action selon le canal visé.',
          en: 'Define the angle, opening 3-second hook, and target call to action per platform.',
        },
        duration: { fr: 'Jour 1', en: 'Day 1' },
        deliverable: { fr: 'Brief créatif court', en: 'Short creative brief' },
        urlPath: 'video.codecontenu.fr/concept',
        screenKey: 'brief',
      },
      {
        number: '02',
        title: { fr: 'Script & découpage visuel', en: 'Script & storyboard' },
        description: {
          fr: 'Écriture du texte mot pour mot et sélection des plans d’écran ou démonstrations produit à capturer.',
          en: 'Word-for-word script paired with product screen captures and visual beats.',
        },
        duration: { fr: 'Jour 2', en: 'Day 2' },
        deliverable: { fr: 'Script & storyboard', en: 'Script & storyboard' },
        urlPath: 'video.codecontenu.fr/storyboard',
        screenKey: 'funnel',
      },
      {
        number: '03',
        title: { fr: 'Montage, rythme & sous-titres', en: 'Editing & captions' },
        description: {
          fr: 'Montage propre en format vertical 9:16, sous-titres lisibles, transitions discrètes et habillage sobre.',
          en: 'Clean 9:16 vertical edit, readable captions, subtle pacing, and restrained branding.',
        },
        duration: { fr: 'Jour 3 – 5', en: 'Day 3 – 5' },
        deliverable: { fr: 'Version v1 à valider', en: 'First cut for review' },
        urlPath: 'video.codecontenu.fr/montage',
        screenKey: 'video',
      },
      {
        number: '04',
        title: { fr: 'Exports multi-canaux', en: 'Multi-channel exports' },
        description: {
          fr: 'Livraison des fichiers HD optimisés pour TikTok, Instagram Reels, YouTube Shorts et Facebook.',
          en: 'Delivery of HD exports tailored for TikTok, Instagram Reels, YouTube Shorts, and Facebook.',
        },
        duration: { fr: 'Jour 6 – 7', en: 'Day 6 – 7' },
        deliverable: { fr: 'Pack prêt à publier', en: 'Publish-ready pack' },
        urlPath: 'video.codecontenu.fr/exports',
        screenKey: 'launch',
      },
    ],
  },
  {
    id: 'coaching-vibe-coding',
    number: '08',
    title: {
      fr: 'Coaching vibe coding',
      en: 'Vibe coding coaching',
    },
    summary: {
      fr: 'Accompagnement individuel pour apprendre à concevoir et lancer vos propres outils web avec l’aide de l’IA.',
      en: 'One-on-one coaching to help you design, prompt, and launch your own web tools using AI workflows.',
    },
    included: {
      fr: ['Session pratique en direct', 'Méthode de structuration de prompt', 'Débogage et mise en ligne', 'Feuille de route personnalisée'],
      en: ['Live hands-on session', 'Prompt structuring method', 'Debugging & deployment review', 'Personalized next-steps plan'],
    },
    timeline: {
      fr: 'Séance sur rendez-vous',
      en: 'By appointment',
    },
    priceEur: 60,
    priceSuffix: {
      fr: '/ séance',
      en: '/ session',
    },
    priceFcfaLabel: '39 500 FCFA',
    steps: [
      {
        number: '01',
        title: { fr: 'Diagnostic de votre idée', en: 'Idea & level check' },
        description: {
          fr: 'Court échange préparatoire pour cibler l’outil à créer, votre niveau actuel et les bons outils IA.',
          en: 'Quick pre-session check to scope your tool, current level, and ideal AI stack.',
        },
        duration: { fr: 'Avant la séance', en: 'Pre-session' },
        deliverable: { fr: 'Objectif de session clair', en: 'Focused session goal' },
        urlPath: 'coaching.codecontenu.fr/preparation',
        screenKey: 'brief',
      },
      {
        number: '02',
        title: { fr: 'Structuration des prompts', en: 'Prompt structuring' },
        description: {
          fr: 'Apprentissage d’une méthode fiable pour décrire un projet, éviter les erreurs et garder le contrôle.',
          en: 'Learn a repeatable method to describe features, avoid regressions, and stay in control.',
        },
        duration: { fr: 'Minutes 0 – 20', en: 'Minutes 0 – 20' },
        deliverable: { fr: 'Trame de prompts', en: 'Prompt blueprint' },
        urlPath: 'coaching.codecontenu.fr/prompts',
        screenKey: 'ai-flow',
      },
      {
        number: '03',
        title: { fr: 'Construction en direct', en: 'Live hands-on build' },
        description: {
          fr: 'Partage d’écran guidé : création des écrans, correction des bugs et amélioration visuelle en temps réel.',
          en: 'Guided screen-share: build interfaces, resolve bugs, and refine visuals in real time.',
        },
        duration: { fr: 'Minutes 20 – 50', en: 'Minutes 20 – 50' },
        deliverable: { fr: 'Prototype fonctionnel', en: 'Working prototype' },
        urlPath: 'coaching.codecontenu.fr/live-lab',
        screenKey: 'coaching',
      },
      {
        number: '04',
        title: { fr: 'Mise en ligne & plan de suite', en: 'Launch & roadmap' },
        description: {
          fr: 'Déploiement de votre première version et remise d’une feuille de route claire pour continuer seul.',
          en: 'Deploy your first version and leave with a clear action roadmap to iterate independently.',
        },
        duration: { fr: 'Minutes 50 – 60', en: 'Minutes 50 – 60' },
        deliverable: { fr: 'Feuille de route écrite', en: 'Written action plan' },
        urlPath: 'coaching.codecontenu.fr/roadmap',
        screenKey: 'launch',
      },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: {
      fr: 'Brief',
      en: 'Brief',
    },
    description: {
      fr: 'Vous décrivez votre besoin, vos objectifs, vos références et votre délai souhaité via le formulaire.',
      en: 'Share your goals, references, budget range, and desired timeline through the project brief form.',
    },
  },
  {
    number: '02',
    title: {
      fr: 'Devis écrit',
      en: 'Written quote',
    },
    description: {
      fr: 'Je vous envoie une proposition claire détaillant le périmètre, les livrables, le tarif exact et le calendrier.',
      en: 'You receive a clear written proposal covering exact scope, deliverables, fixed pricing, and milestones.',
    },
  },
  {
    number: '03',
    title: {
      fr: 'Réalisation avec points d’étape',
      en: 'Build with check-ins',
    },
    description: {
      fr: 'Conception et développement progressifs avec des aperçus réguliers pour valider chaque avancée ensemble.',
      en: 'Iterative design and development with scheduled previews so we validate each milestone together.',
    },
  },
  {
    number: '04',
    title: {
      fr: 'Livraison et suivi',
      en: 'Delivery & support',
    },
    description: {
      fr: 'Mise en ligne, remise des accès et du code source, accompagnée d’un suivi post-livraison.',
      en: 'Production launch, full handover of access and source code, followed by dedicated launch support.',
    },
  },
];

export const SERVICE_FAQ: ServiceFaqItem[] = [
  {
    question: {
      fr: 'Quels sont les délais habituels ?',
      en: 'What are typical project timelines?',
    },
    answer: {
      fr: 'Un site vitrine ou une page de vente est livré en 1 à 2 semaines. Une plateforme web complète ou une intégration d’IA demande généralement 3 à 6 semaines, précisés dans le devis écrit.',
      en: 'A showcase site or sales page typically takes 1 to 2 weeks. A full web platform or AI integration takes 3 to 6 weeks, confirmed in your written quote.',
    },
  },
  {
    question: {
      fr: 'Est-il possible de payer en deux fois ?',
      en: 'Can I split the payment into two installments?',
    },
    answer: {
      fr: 'Oui. Le règlement s’effectue en deux temps : 50 % au démarrage après validation du devis, et 50 % à la livraison finale.',
      en: 'Yes. Standard billing is split 50% upfront upon quote approval and 50% upon final delivery.',
    },
  },
  {
    question: {
      fr: 'Combien de modifications sont incluses ?',
      en: 'How many revision rounds are included?',
    },
    answer: {
      fr: 'Deux cycles complets d’ajustements sont inclus à chaque étape clé afin d’affiner le design, les textes et les détails avant la mise en ligne.',
      en: 'Two thorough revision rounds are included at each key milestone to refine layout, copy, and details prior to launch.',
    },
  },
  {
    question: {
      fr: 'Suis-je propriétaire du code et des contenus ?',
      en: 'Do I own the source code and content?',
    },
    answer: {
      fr: 'Oui, intégralement. Dès le solde réglé, le code source, les maquettes et les accès hébergement vous sont remis sans dépendance imposée.',
      en: 'Yes, completely. Once the final balance is settled, the source code, assets, and hosting access belong entirely to you.',
    },
  },
];
