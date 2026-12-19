import type { ServiceDeepDive } from '../types';

export const SERVICE_DEEP_DIVES: Record<string, ServiceDeepDive> = {
  'site-vitrine': {
    whyLead: {
      fr: 'Votre site est souvent le premier contact avant toute prise de rendez-vous.',
      en: 'Your website is often the very first impression before any inquiry.',
    },
    whyParagraph: {
      fr: 'Les réseaux sociaux donnent de la visibilité, mais un site vitrine ou un portfolio centralise votre crédibilité, structure vos offres et rassure durablement vos prospects — sans dépendre d’un algorithme.',
      en: 'Social channels bring visibility, while a dedicated showcase site or portfolio anchors your credibility, organizes your offers, and builds lasting trust without relying on an algorithm.',
    },
    problemsSolved: {
      fr: [
        'Prospects qui ne trouvent pas d’informations claires sur vos services',
        'Image datée ou peu lisible sur smartphone',
        'Offres dispersées entre plusieurs réseaux sans point de conversion',
      ],
      en: [
        'Prospects struggling to find clear details about your services',
        'Outdated visual presence that reads poorly on mobile',
        'Offers scattered across social feeds with no clear conversion hub',
      ],
    },
    benefits: {
      fr: [
        'Crédibilité immédiate grâce à une direction éditoriale sobre',
        'Lecture rapide sur mobile, tablette et ordinateur',
        'Référencement SEO de base prêt dès la mise en ligne',
        'Propriété complète du code source et du nom de domaine',
      ],
      en: [
        'Immediate credibility through calm editorial design',
        'Fast reading across phone, tablet, and desktop',
        'Core SEO and social cards ready at launch',
        'Full ownership of source code and domain',
      ],
    },
    idealFor: {
      fr: ['Indépendants et consultants', 'Artisans et créateurs', 'Studios et PME', 'Auteurs et formateurs'],
      en: ['Freelancers & consultants', 'Creators & studios', 'Small businesses', 'Authors & educators'],
    },
    prerequisites: {
      fr: [
        'Une courte présentation de votre activité et de vos offres',
        'Vos coordonnées (email, WhatsApp, réseaux sociaux)',
        'Vos textes ou visuels existants (sinon, nous les structurons ensemble)',
      ],
      en: [
        'A brief overview of your activity and offers',
        'Your contact details (email, WhatsApp, social links)',
        'Existing copy or images (or we structure them together)',
      ],
    },
    comparisonColumns: {
      diy: { fr: 'Faire soi-même', en: 'DIY builder' },
      codecontenu: { fr: 'Codecontenu', en: 'Codecontenu' },
      agency: { fr: 'Agence classique', en: 'Traditional agency' },
    },
    comparisonRows: [
      {
        criterion: { fr: 'Délai de mise en ligne', en: 'Launch timeline' },
        diy: { fr: 'Souvent plusieurs semaines d’essais', en: 'Often weeks of trial and error' },
        codecontenu: { fr: '1 à 2 semaines', en: '1 to 2 weeks' },
        agency: { fr: '4 à 8 semaines', en: '4 to 8 weeks' },
      },
      {
        criterion: { fr: 'Design & lisibilité', en: 'Design & craft' },
        diy: { fr: 'Modèle générique standard', en: 'Generic template' },
        codecontenu: { fr: 'Direction éditoriale sur mesure', en: 'Bespoke editorial design' },
        agency: { fr: 'Sur mesure', en: 'Custom' },
      },
      {
        criterion: { fr: 'Bilingue FR/EN & SEO', en: 'FR/EN & core SEO' },
        diy: { fr: 'Configuration manuelle technique', en: 'Manual technical setup' },
        codecontenu: { fr: 'Inclus et vérifié', en: 'Included & verified' },
        agency: { fr: 'Souvent facturé en option', en: 'Often billed as an add-on' },
      },
      {
        criterion: { fr: 'Interlocuteur', en: 'Point of contact' },
        diy: { fr: 'Autonomie totale', en: 'Solo' },
        codecontenu: { fr: 'Un seul interlocuteur direct', en: 'One direct partner' },
        agency: { fr: 'Plusieurs intermédiaires', en: 'Multiple account layers' },
      },
      {
        criterion: { fr: 'Investissement indicatif', en: 'Indicative investment' },
        diy: { fr: 'Abonnements récurrents + temps passé', en: 'Recurring fees + your time' },
        codecontenu: { fr: 'À partir de 400 € (ou offres FCFA)', en: 'From €400 (or FCFA tiers)' },
        agency: { fr: 'Souvent 1 500 € – 4 000 €+', en: 'Often €1,500 – €4,000+' },
      },
    ],
    relatedIds: ['page-de-vente', 'plateforme-web', 'maintenance-web'],
  },

  'plateforme-web': {
    whyLead: {
      fr: 'Quand les tableurs et les messages ne suffisent plus, un outil métier change d’échelle.',
      en: 'When spreadsheets and chats hit their limit, a custom platform unlocks scale.',
    },
    whyParagraph: {
      fr: 'Une plateforme web centralise vos utilisateurs, vos données, vos paiements et vos tableaux de bord dans un espace unique accessible 24 h/24, conçu exactement autour de votre fonctionnement.',
      en: 'A custom web platform unifies users, data, payments, and dashboards in one 24/7 workspace built strictly around your workflow.',
    },
    problemsSolved: {
      fr: [
        'Tâches manuelles répétitives dispersées entre plusieurs outils',
        'Absence d’espace client sécurisé ou de suivi clair des commandes',
        'Difficulté à monétiser un service en ligne de façon fluide',
      ],
      en: [
        'Repetitive manual work scattered across disconnected tools',
        'Lack of secure client portals or clear order tracking',
        'Friction when monetizing a service online',
      ],
    },
    benefits: {
      fr: [
        'Comptes utilisateurs et permissions clairement séparés',
        'Base de données structurée, sauvegardée et évolutive',
        'Paiements en ligne et suivi d’activité depuis un tableau de bord',
        'Base saine prête à accueillir des fonctionnalités d’IA',
      ],
      en: [
        'Clean user accounts and role-based permissions',
        'Structured, backed-up, scalable database',
        'Online payments and live dashboard visibility',
        'Clean foundation ready for AI features',
      ],
    },
    idealFor: {
      fr: ['Startups & porteurs de SaaS', 'PME en digitalisation', 'Écoles, cabinets & associations', 'Créateurs de communautés'],
      en: ['Startups & SaaS founders', 'Growing SMBs', 'Schools, firms & teams', 'Community builders'],
    },
    prerequisites: {
      fr: [
        'La liste des rôles utilisateurs (client, équipe, admin)',
        'Les 3 à 5 actions essentielles que la plateforme doit accomplir',
        'Les éventuels moyens de paiement ou services externes à relier',
      ],
      en: [
        'List of user roles (customer, team, admin)',
        'The 3 to 5 core workflows the platform must support',
        'Any payment provider or external service to integrate',
      ],
    },
    comparisonColumns: {
      diy: { fr: 'No-code assemblé seul', en: 'DIY no-code stack' },
      codecontenu: { fr: 'Codecontenu', en: 'Codecontenu' },
      agency: { fr: 'ESN / Agence', en: 'Large dev agency' },
    },
    comparisonRows: [
      {
        criterion: { fr: 'Architecture & sécurité', en: 'Architecture & security' },
        diy: { fr: 'Règles souvent fragiles', en: 'Often fragile rules' },
        codecontenu: { fr: 'Base structurée & droits vérifiés', en: 'Structured DB & verified access' },
        agency: { fr: 'Robuste mais lourd', en: 'Robust but heavy' },
      },
      {
        criterion: { fr: 'Délai MVP', en: 'MVP timeline' },
        diy: { fr: 'Imprévisible', en: 'Unpredictable' },
        codecontenu: { fr: '3 à 6 semaines', en: '3 to 6 weeks' },
        agency: { fr: '2 à 5 mois', en: '2 to 5 months' },
      },
      {
        criterion: { fr: 'Évolutivité du code', en: 'Code scalability' },
        diy: { fr: 'Limité à la plateforme choisie', en: 'Locked to vendor limits' },
        codecontenu: { fr: 'Code TypeScript propre et remis', en: 'Clean handed-over TypeScript' },
        agency: { fr: 'Oui', en: 'Yes' },
      },
      {
        criterion: { fr: 'Suivi par jalons', en: 'Milestone previews' },
        diy: { fr: 'Aucun regard externe', en: 'No outside review' },
        codecontenu: { fr: 'Points d’étape réguliers', en: 'Regular preview check-ins' },
        agency: { fr: 'Cycles longs', en: 'Long sprint cycles' },
      },
      {
        criterion: { fr: 'Budget indicatif', en: 'Indicative budget' },
        diy: { fr: 'Multiples abonnements mensuels', en: 'Multiple monthly subscriptions' },
        codecontenu: { fr: 'À partir de 1 200 €', en: 'From €1,200' },
        agency: { fr: 'Souvent 6 000 € – 20 000 €+', en: 'Often €6,000 – €20,000+' },
      },
    ],
    relatedIds: ['integration-ia', 'site-vitrine', 'maintenance-web'],
  },

  'integration-ia': {
    whyLead: {
      fr: 'L’IA crée de la valeur lorsqu’elle s’intègre discrètement dans vos vrais flux de travail.',
      en: 'AI delivers real value when embedded cleanly into everyday workflows.',
    },
    whyParagraph: {
      fr: 'Au lieu d’un simple gadget, j’intègre des assistants, des synthèses automatiques ou des outils de génération directement dans votre produit — avec des clés protégées côté serveur et un contrôle strict des sorties.',
      en: 'Instead of gimmicks, I integrate assistants, summaries, and generation tools straight into your product with server-side key protection and structured output control.',
    },
    problemsSolved: {
      fr: [
        'Temps perdu sur la rédaction, le tri ou le support de premier niveau',
        'Équipes qui copient-collent entre plusieurs outils externes',
        'Risques liés à l’exposition de clés API côté navigateur',
      ],
      en: [
        'Hours spent on repetitive drafting, triage, or first-line support',
        'Teams copying and pasting between disconnected AI tools',
        'Security risks from exposing API keys in the browser',
      ],
    },
    benefits: {
      fr: [
        'Gain de temps immédiat sur les tâches répétitives',
        'Expérience intégrée aux couleurs de votre site ou produit',
        'Appels serveur sécurisés et formats de réponse fiables',
        'Documentation claire pour ajuster les prompts dans le temps',
      ],
      en: [
        'Immediate time saved on repetitive tasks',
        'Seamless UX matching your existing product',
        'Protected server-side API calls with reliable outputs',
        'Clear documentation to refine prompts over time',
      ],
    },
    idealFor: {
      fr: ['Produits SaaS existants', 'Sites de services & cabinets', 'Boutiques & plateformes médias', 'Équipes opérationnelles'],
      en: ['Existing SaaS products', 'Service & consulting sites', 'Stores & media platforms', 'Operations teams'],
    },
    prerequisites: {
      fr: [
        'Le cas d’usage précis à automatiser ou assister',
        'L’accès au dépôt ou à l’environnement du produit existant',
        'Quelques exemples de entrées/sorties attendues',
      ],
      en: [
        'The specific task you want to assist or automate',
        'Access to your existing repository or environment',
        'A few sample inputs and expected outputs',
      ],
    },
    comparisonColumns: {
      diy: { fr: 'Outil externe isolé', en: 'Standalone chat tool' },
      codecontenu: { fr: 'Codecontenu', en: 'Codecontenu' },
      agency: { fr: 'Cabinet IA spécialisé', en: 'Enterprise AI firm' },
    },
    comparisonRows: [
      {
        criterion: { fr: 'Intégration au produit', en: 'Product integration' },
        diy: { fr: 'Copier-coller manuel', en: 'Manual copy-paste' },
        codecontenu: { fr: 'Directement dans votre interface', en: 'Native in your UI' },
        agency: { fr: 'Intégré (cycle long)', en: 'Integrated (long cycle)' },
      },
      {
        criterion: { fr: 'Sécurité des clés', en: 'API key security' },
        diy: { fr: 'Variable selon les outils', en: 'Varies by tool' },
        codecontenu: { fr: '100 % côté serveur', en: '100% server-side' },
        agency: { fr: '100 % côté serveur', en: '100% server-side' },
      },
      {
        criterion: { fr: 'Délai de déploiement', en: 'Rollout timeline' },
        diy: { fr: 'Immédiat mais non connecté', en: 'Instant but siloed' },
        codecontenu: { fr: '1 à 3 semaines', en: '1 to 3 weeks' },
        agency: { fr: '6 à 12 semaines', en: '6 to 12 weeks' },
      },
      {
        criterion: { fr: 'Coût indicatif', en: 'Indicative cost' },
        diy: { fr: 'Licences par utilisateur', en: 'Per-seat licenses' },
        codecontenu: { fr: 'À partir de 600 €', en: 'From €600' },
        agency: { fr: 'Souvent 4 000 €+', en: 'Often €4,000+' },
      },
    ],
    relatedIds: ['plateforme-web', 'coaching-vibe-coding', 'maintenance-web'],
  },

  'maintenance-web': {
    whyLead: {
      fr: 'Un site mis en ligne a besoin de soins réguliers pour rester rapide et sûr.',
      en: 'A live website needs steady care to stay fast, reliable, and secure.',
    },
    whyParagraph: {
      fr: 'Mises à jour oubliées, formulaires bloqués ou ralentissements coûtent discrètement des clients. L’administration mensuelle assure une veille calme et proactive sans mobiliser votre temps.',
      en: 'Missed updates, broken forms, or slow loads quietly lose customers. Monthly administration keeps everything smooth without taking your time.',
    },
    problemsSolved: {
      fr: [
        'Dépendances obsolètes exposant le site à des bugs ou failles',
        'Absence de sauvegarde récente en cas de mauvaise manipulation',
        'Petits ajustements techniques qui restent en attente des semaines',
      ],
      en: [
        'Outdated packages exposing the site to bugs or risks',
        'No verified backup available when something breaks',
        'Small technical fixes sitting unaddressed for weeks',
      ],
    },
    benefits: {
      fr: [
        'Mises à jour contrôlées avec sauvegarde préalable',
        'Surveillance continue de la disponibilité et de la sécurité',
        'Vitesse mobile vérifiée et bilan mensuel lisible',
        'Budget mensuel fixe et prévisible',
      ],
      en: [
        'Controlled updates preceded by verified backups',
        'Ongoing uptime and security monitoring',
        'Mobile speed checks and clear monthly summaries',
        'Predictable fixed monthly rate',
      ],
    },
    idealFor: {
      fr: ['Sites vitrines actifs', 'Plateformes clients & SaaS', 'Boutiques en ligne', 'Équipes sans développeur interne'],
      en: ['Active showcase sites', 'Client platforms & SaaS', 'Online stores', 'Teams without an in-house dev'],
    },
    prerequisites: {
      fr: [
        'Accès hébergement, domaine ou dépôt de code',
        'URL du site et liste des outils critiques (formulaire, paiement)',
      ],
      en: [
        'Hosting, domain, or repository access',
        'Live site URL and list of critical flows (forms, checkout)',
      ],
    },
    comparisonColumns: {
      diy: { fr: 'Gestion ponctuelle', en: 'Ad-hoc DIY' },
      codecontenu: { fr: 'Maintenance mensuelle', en: 'Monthly retainer' },
      agency: { fr: 'TMA d’agence', en: 'Agency SLA' },
    },
    comparisonRows: [
      {
        criterion: { fr: 'Prévention des pannes', en: 'Issue prevention' },
        diy: { fr: 'Réaction après incident', en: 'Reactive after failure' },
        codecontenu: { fr: 'Préventive & sauvegardée', en: 'Proactive & backed up' },
        agency: { fr: 'Préventive', en: 'Proactive' },
      },
      {
        criterion: { fr: 'Bilan mensuel clair', en: 'Clear monthly report' },
        diy: { fr: 'Aucun', en: 'None' },
        codecontenu: { fr: 'Inclus chaque mois', en: 'Included monthly' },
        agency: { fr: 'Souvent complexe', en: 'Often overly technical' },
      },
      {
        criterion: { fr: 'Engagement', en: 'Commitment' },
        diy: { fr: 'Votre temps interne', en: 'Your internal time' },
        codecontenu: { fr: 'Souple, sans engagement long', en: 'Flexible monthly terms' },
        agency: { fr: 'Contrat annuel fréquent', en: 'Often annual contract' },
      },
      {
        criterion: { fr: 'Tarif mensuel indicatif', en: 'Indicative monthly fee' },
        diy: { fr: 'Temps non chiffré', en: 'Unbilled time' },
        codecontenu: { fr: 'À partir de 80 € / mois', en: 'From €80 / month' },
        agency: { fr: 'Souvent 300 € – 900 € / mois', en: 'Often €300 – €900 / month' },
      },
    ],
    relatedIds: ['site-vitrine', 'plateforme-web', 'integration-ia'],
  },

  'page-de-vente': {
    whyLead: {
      fr: 'Une offre claire mérite une page dédiée qui guide naturellement vers l’achat.',
      en: 'A clear offer deserves a focused page that leads naturally to action.',
    },
    whyParagraph: {
      fr: 'Envoyer du trafic vers une page d’accueil trop générale dilue l’attention. Une landing page concentre promesse, preuves, objections et bouton d’action sur un seul parcours lisible sur mobile.',
      en: 'Sending traffic to a broad homepage dilutes attention. A dedicated landing page unites promise, proof, objections, and CTA in one sharp mobile-first flow.',
    },
    problemsSolved: {
      fr: [
        'Visiteurs intéressés qui quittent la page sans comprendre l’offre',
        'Taux de conversion faible depuis les réseaux sociaux ou la publicité',
        'Absence de lien direct vers WhatsApp ou le paiement',
      ],
      en: [
        'Interested visitors leaving without understanding the offer',
        'Low conversion from social posts or ad campaigns',
        'No direct path to WhatsApp or checkout',
      ],
    },
    benefits: {
      fr: [
        'Structure persuasive centrée sur une seule action claire',
        'Chargement ultra-rapide pensé d’abord pour smartphone',
        'Intégration directe vers Chariow, Stripe ou WhatsApp',
        'Textes travaillés pour répondre aux objections clés',
      ],
      en: [
        'Persuasive hierarchy centered on one clear action',
        'Fast loading crafted mobile-first',
        'Direct link to Chariow, Stripe, or WhatsApp',
        'Copy structured to resolve key objections',
      ],
    },
    idealFor: {
      fr: ['Lancements de produits', 'Guides et formations', 'Campagnes réseaux sociaux', 'Événements & offres ponctuelles'],
      en: ['Product launches', 'Guides & courses', 'Social campaigns', 'Events & seasonal offers'],
    },
    prerequisites: {
      fr: [
        'Détails de l’offre, prix et avantages concrets',
        'Lien de paiement ou numéro WhatsApp de destination',
        'Visuels du produit ou éléments de preuve disponibles',
      ],
      en: [
        'Offer details, pricing, and core benefits',
        'Target checkout URL or WhatsApp number',
        'Product visuals or proof points available',
      ],
    },
    comparisonColumns: {
      diy: { fr: 'Page bricolée seul', en: 'Quick DIY page' },
      codecontenu: { fr: 'Codecontenu', en: 'Codecontenu' },
      agency: { fr: 'Studio conversion', en: 'Conversion agency' },
    },
    comparisonRows: [
      {
        criterion: { fr: 'Structure & copywriting', en: 'Structure & copywriting' },
        diy: { fr: 'Textes improvisés', en: 'Improvised copy' },
        codecontenu: { fr: 'Parcours pensé pour convertir', en: 'Conversion-led flow' },
        agency: { fr: 'Structuré', en: 'Structured' },
      },
      {
        criterion: { fr: 'Vitesse mobile', en: 'Mobile speed' },
        diy: { fr: 'Souvent alourdie', en: 'Often bloated' },
        codecontenu: { fr: 'Légère et optimisée', en: 'Lightweight & fast' },
        agency: { fr: 'Variable', en: 'Varies' },
      },
      {
        criterion: { fr: 'Délai', en: 'Timeline' },
        diy: { fr: 'Variable', en: 'Varies' },
        codecontenu: { fr: '5 à 10 jours (3–7 j en offre FCFA)', en: '5 to 10 days (3–7d FCFA tier)' },
        agency: { fr: '3 à 5 semaines', en: '3 to 5 weeks' },
      },
      {
        criterion: { fr: 'Budget indicatif', en: 'Indicative budget' },
        diy: { fr: 'Outils mensuels', en: 'Monthly tools' },
        codecontenu: { fr: 'À partir de 300 € (ou 35 000 FCFA)', en: 'From €300 (or 35,000 FCFA)' },
        agency: { fr: 'Souvent 1 200 € – 3 500 €', en: 'Often €1,200 – €3,500' },
      },
    ],
    relatedIds: ['site-vitrine', 'livre-numerique', 'video-reseaux'],
  },

  'livre-numerique': {
    whyLead: {
      fr: 'Un guide numérique transforme votre savoir-faire en actif vendable en continu.',
      en: 'A digital guide turns your expertise into an asset that sells around the clock.',
    },
    whyParagraph: {
      fr: 'Plutôt que de répéter les mêmes explications en messages privés, un ebook bien mis en page et publié sur Chariow vous permet d’éduquer votre audience tout en générant des ventes automatiques.',
      en: 'Instead of repeating the same answers in DMs, a polished PDF guide published on Chariow educates your audience while generating automated sales.',
    },
    problemsSolved: {
      fr: [
        'Idées de guide qui restent bloquées à l’état de notes',
        'Mise en page PDF peu professionnelle qui réduit la valeur perçue',
        'Mise en vente technique sur Chariow jamais finalisée',
      ],
      en: [
        'Guide ideas stuck indefinitely in rough notes',
        'Plain PDF formatting that lowers perceived value',
        'Chariow listing and instant download left unfinished',
      ],
    },
    benefits: {
      fr: [
        'Plan éditorial limpide orienté résultats concrets',
        'Rédaction assistée par l’IA et relue avec exigence',
        'Couverture éditoriale, aperçus gratuits et PDF propre',
        'Fiche produit Chariow prête à vendre immédiatement',
      ],
      en: [
        'Clear editorial outline built for practical outcomes',
        'AI-assisted drafting refined with human editing',
        'Editorial cover, free preview spreads, and clean PDF',
        'Chariow listing ready for instant sales',
      ],
    },
    idealFor: {
      fr: ['Formateurs & coachs', 'Créateurs de contenu', 'Entrepreneurs & experts métier'],
      en: ['Educators & coaches', 'Content creators', 'Founders & domain experts'],
    },
    prerequisites: {
      fr: [
        'Le thème, le public visé et la promesse principale',
        'Vos notes brutes, liens ou points clés à inclure',
        'Votre compte Chariow pour la mise en vente finale',
      ],
      en: [
        'Topic, target reader, and core promise',
        'Your raw notes, references, or key lessons',
        'Your Chariow account for final publishing',
      ],
    },
    comparisonColumns: {
      diy: { fr: 'Document Word seul', en: 'DIY doc' },
      codecontenu: { fr: 'Codecontenu', en: 'Codecontenu' },
      agency: { fr: 'Studio d’édition', en: 'Publishing studio' },
    },
    comparisonRows: [
      {
        criterion: { fr: 'Structure pédagogique', en: 'Editorial structure' },
        diy: { fr: 'À bâtir seul', en: 'Built alone' },
        codecontenu: { fr: 'Incluse chapitre par chapitre', en: 'Included chapter by chapter' },
        agency: { fr: 'Incluse', en: 'Included' },
      },
      {
        criterion: { fr: 'Couverture & aperçus', en: 'Cover & previews' },
        diy: { fr: 'Souvent amateurs', en: 'Often basic' },
        codecontenu: { fr: 'Design éditorial + aperçu', en: 'Editorial design + preview' },
        agency: { fr: 'Professionnel', en: 'Professional' },
      },
      {
        criterion: { fr: 'Publication Chariow', en: 'Chariow setup' },
        diy: { fr: 'À configurer seul', en: 'DIY setup' },
        codecontenu: { fr: 'Incluse', en: 'Included' },
        agency: { fr: 'Rarement incluse', en: 'Rarely included' },
      },
      {
        criterion: { fr: 'Budget indicatif', en: 'Indicative budget' },
        diy: { fr: 'Temps d’écriture élevé', en: 'High time cost' },
        codecontenu: { fr: 'À partir de 350 €', en: 'From €350' },
        agency: { fr: 'Souvent 1 500 € – 3 500 €', en: 'Often €1,500 – €3,500' },
      },
    ],
    relatedIds: ['page-de-vente', 'video-reseaux', 'coaching-vibe-coding'],
  },

  'video-reseaux': {
    whyLead: {
      fr: 'La vidéo courte est le format le plus direct pour montrer votre travail en action.',
      en: 'Short-form video is the fastest way to show your work in action.',
    },
    whyParagraph: {
      fr: 'Un site ou un guide numérique gagne immédiatement en traction lorsqu’il est accompagné de démonstrations claires, rythmées et pensées pour TikTok, Instagram Reels, YouTube Shorts et Facebook.',
      en: 'A website or digital guide gains instant traction when paired with crisp demos tailored for TikTok, Instagram Reels, YouTube Shorts, and Facebook.',
    },
    problemsSolved: {
      fr: [
        'Manque de temps pour scripter et monter des formats courts réguliers',
        'Captures d’écran trop lentes qui perdent l’attention dès la 2e seconde',
        'Visuels non adaptés aux dimensions verticales 9:16',
      ],
      en: [
        'No time to script and edit consistent short videos',
        'Slow screen recordings that lose attention immediately',
        'Assets unsuited to vertical 9:16 feeds',
      ],
    },
    benefits: {
      fr: [
        'Script clair avec accroche pensée pour les 3 premières secondes',
        'Montage propre, rythme fluide et sous-titres lisibles',
        'Exports HD prêts à publier sur vos 4 réseaux principaux',
      ],
      en: [
        'Tight script with a strong 3-second opening hook',
        'Clean edit, natural pacing, and readable captions',
        'HD exports ready for all 4 core social channels',
      ],
    },
    idealFor: {
      fr: ['Lancements de plateformes', 'Promotion de guides Chariow', 'Marques personnelles & formateurs'],
      en: ['Platform launches', 'Chariow guide promos', 'Personal brands & educators'],
    },
    prerequisites: {
      fr: [
        'Le sujet, produit ou guide à mettre en avant',
        'Vos captures d’écran ou rushes si vous en avez',
        'Les canaux cibles (TikTok, Instagram, YouTube, Facebook)',
      ],
      en: [
        'The product, guide, or topic to highlight',
        'Any screen captures or raw clips you already have',
        'Target channels (TikTok, Instagram, YouTube, Facebook)',
      ],
    },
    comparisonColumns: {
      diy: { fr: 'Montage téléphone', en: 'Quick phone edit' },
      codecontenu: { fr: 'Codecontenu', en: 'Codecontenu' },
      agency: { fr: 'Agence vidéo', en: 'Video agency' },
    },
    comparisonRows: [
      {
        criterion: { fr: 'Script & angle produit', en: 'Script & angle' },
        diy: { fr: 'Improvisé', en: 'Improvised' },
        codecontenu: { fr: 'Rédigé pour présenter la valeur', en: 'Written to highlight value' },
        agency: { fr: 'Rédigé', en: 'Written' },
      },
      {
        criterion: { fr: 'Délai de livraison', en: 'Turnaround' },
        diy: { fr: 'Rapide mais irrégulier', en: 'Fast but uneven' },
        codecontenu: { fr: '3 à 7 jours', en: '3 to 7 days' },
        agency: { fr: '2 à 3 semaines', en: '2 to 3 weeks' },
      },
      {
        criterion: { fr: 'Compréhension web & IA', en: 'Web & AI fluency' },
        diy: { fr: 'Dépend de vous', en: 'Depends on you' },
        codecontenu: { fr: 'Native (développeur & créateur)', en: 'Native (builder & creator)' },
        agency: { fr: 'Souvent généraliste', en: 'Often generalist' },
      },
      {
        criterion: { fr: 'Tarif indicatif', en: 'Indicative fee' },
        diy: { fr: 'Temps personnel', en: 'Personal time' },
        codecontenu: { fr: 'À partir de 150 €', en: 'From €150' },
        agency: { fr: 'Souvent 600 € – 1 500 €', en: 'Often €600 – €1,500' },
      },
    ],
    relatedIds: ['livre-numerique', 'page-de-vente', 'site-vitrine'],
  },

  'coaching-vibe-coding': {
    whyLead: {
      fr: 'Apprenez à créer vos propres outils web avec l’IA sans rester bloqué.',
      en: 'Learn to build your own web tools with AI without getting stuck.',
    },
    whyParagraph: {
      fr: 'Les tutoriels génériques ne répondent jamais à votre projet précis. Une séance en direct vous donne une méthode concrète pour structurer vos prompts, corriger vos erreurs et mettre en ligne en autonomie.',
      en: 'Generic tutorials rarely fit your real project. A live session teaches you how to structure prompts, fix issues cleanly, and ship independently.',
    },
    problemsSolved: {
      fr: [
        'Prompts flous qui produisent des interfaces cassées ou génériques',
        'Blocage face aux bugs, au déploiement ou à la structure des fichiers',
        'Perte de temps à tester sans méthode claire',
      ],
      en: [
        'Vague prompts yielding broken or generic interfaces',
        'Getting stuck on bugs, deployment, or file structure',
        'Wasting hours experimenting without a method',
      ],
    },
    benefits: {
      fr: [
        'Progression immédiate sur votre propre projet réel',
        'Trame de prompts réutilisable pour vos prochains outils',
        'Déblocage technique et visuel en temps réel',
        'Feuille de route écrite remise après la séance',
      ],
      en: [
        'Immediate progress on your own real project',
        'Reusable prompt framework for future builds',
        'Live technical and visual unblocking',
        'Written action plan delivered after the call',
      ],
    },
    idealFor: {
      fr: ['Débutants motivés', 'Entrepreneurs non-codeurs', 'Créateurs souhaitant prototyper vite'],
      en: ['Motivated beginners', 'Non-technical founders', 'Creators prototyping fast'],
    },
    prerequisites: {
      fr: [
        'Un ordinateur, un navigateur et une connexion internet stable',
        'L’idée ou le projet que vous souhaitez avancer pendant la séance',
      ],
      en: [
        'A laptop, browser, and reliable internet connection',
        'The idea or project you want to work on live',
      ],
    },
    comparisonColumns: {
      diy: { fr: 'Tutoriels seuls', en: 'Self-paced videos' },
      codecontenu: { fr: 'Coaching individuel', en: '1:1 Coaching' },
      agency: { fr: 'Formation longue', en: 'Full bootcamp' },
    },
    comparisonRows: [
      {
        criterion: { fr: 'Application à votre projet', en: 'Applied to your project' },
        diy: { fr: 'Exemples génériques', en: 'Generic examples' },
        codecontenu: { fr: '100 % sur votre cas réel', en: '100% on your project' },
        agency: { fr: 'Programme figé', en: 'Fixed curriculum' },
      },
      {
        criterion: { fr: 'Déblocage en direct', en: 'Live debugging' },
        diy: { fr: 'Aucun', en: 'None' },
        codecontenu: { fr: 'Partage d’écran guidé', en: 'Guided screen-share' },
        agency: { fr: 'Collectif', en: 'Group-based' },
      },
      {
        criterion: { fr: 'Temps requis', en: 'Time required' },
        diy: { fr: 'Des dizaines d’heures', en: 'Dozens of hours' },
        codecontenu: { fr: '1 séance ciblée (à la carte)', en: '1 focused session' },
        agency: { fr: 'Plusieurs mois', en: 'Several months' },
      },
      {
        criterion: { fr: 'Tarif indicatif', en: 'Indicative rate' },
        diy: { fr: 'Gratuit / dispersé', en: 'Free / scattered' },
        codecontenu: { fr: 'À partir de 60 € / séance', en: 'From €60 / session' },
        agency: { fr: 'Souvent 1 500 € – 5 000 €', en: 'Often €1,500 – €5,000' },
      },
    ],
    relatedIds: ['integration-ia', 'plateforme-web', 'livre-numerique'],
  },
};
