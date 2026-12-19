import type { LocalizedText } from '../types';

export interface CommercialOffer {
  id: string;
  number: string;
  title: LocalizedText;
  priceLabel: LocalizedText;
  timeline: LocalizedText;
  recommended?: boolean;
  recommendedLabel?: LocalizedText;
  features: {
    fr: string[];
    en: string[];
  };
  image: string;
  imageAlt: LocalizedText;
  whatsappMessage: LocalizedText;
}

export interface ValuePoint {
  number: string;
  problem: LocalizedText;
  solution: LocalizedText;
  benefit: LocalizedText;
}

export interface WorkMethodStep {
  number: string;
  icon: 'compass' | 'layout' | 'code' | 'rocket';
  title: LocalizedText;
  description: LocalizedText;
}

export interface CollaborationTerm {
  number: string;
  text: LocalizedText;
}

export interface CommercialFaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export const VALUE_POINTS: ValuePoint[] = [
  {
    number: '01',
    problem: {
      fr: 'Une présence peu visible ou datée qui freine la confiance des prospects.',
      en: 'An outdated or unclear online presence that holds back prospective clients.',
    },
    solution: {
      fr: 'Un site éditorial moderne, structuré et rapide conçu pour mobile et ordinateur.',
      en: 'A modern, structured, fast editorial website crafted for mobile and desktop.',
    },
    benefit: {
      fr: 'Une image professionnelle immédiate qui renforce votre crédibilité.',
      en: 'Immediate professional credibility from the very first visit.',
    },
  },
  {
    number: '02',
    problem: {
      fr: 'Des offres floues et des visiteurs qui repartent sans demander de devis.',
      en: 'Unclear offers that leave visitors exiting without requesting a quote.',
    },
    solution: {
      fr: 'Des tarifs publiés, des prestations détaillées et des boutons WhatsApp visibles.',
      en: 'Published starting rates, clear deliverables, and accessible WhatsApp CTAs.',
    },
    benefit: {
      fr: 'Plus de demandes qualifiées et moins d’allers-retours inutiles.',
      en: 'More qualified inquiries and faster project alignment.',
    },
  },
  {
    number: '03',
    problem: {
      fr: 'Des sites difficiles à maintenir ou livrés sans visibilité sur la suite.',
      en: 'Sites that are hard to update or shipped with no clear next steps.',
    },
    solution: {
      fr: 'Code propre, SEO de base, passation complète et maintenance possible sur demande.',
      en: 'Clean code, core SEO, full handover, and optional ongoing maintenance.',
    },
    benefit: {
      fr: 'Un outil durable que vous maîtrisez et qui accompagne votre croissance.',
      en: 'A reliable digital asset you own and can grow with confidence.',
    },
  },
];

export const COMMERCIAL_OFFERS: CommercialOffer[] = [
  {
    id: 'portfolio-professionnel',
    number: '01',
    title: {
      fr: 'Portfolio professionnel',
      en: 'Professional portfolio',
    },
    priceLabel: {
      fr: '50 000 FCFA',
      en: '50,000 FCFA',
    },
    timeline: {
      fr: '5 à 10 jours',
      en: '5 to 10 days',
    },
    features: {
      fr: [
        'Portfolio moderne et responsive',
        'Présentation des projets',
        'Section compétences et services',
        'Boutons de contact WhatsApp',
        'Optimisation SEO de base',
        'Intégration des réseaux sociaux',
      ],
      en: [
        'Modern, responsive portfolio',
        'Curated project showcase',
        'Skills & services section',
        'WhatsApp contact buttons',
        'Core SEO optimization',
        'Social media integration',
      ],
    },
    image: '/src/assets/images/offer_portfolio_pro_1797703987125.jpg',
    imageAlt: {
      fr: 'Ordinateur portable sur un bureau en chêne affichant un portfolio professionnel moderne et minimaliste',
      en: 'Laptop on a warm oak desk displaying a modern minimalist professional portfolio',
    },
    whatsappMessage: {
      fr: 'Bonjour Codecontenu, je souhaite commander l’offre Portfolio professionnel (à partir de 50 000 FCFA). Pouvons-nous échanger sur mon projet ?',
      en: 'Hello Codecontenu, I would like to order the Professional Portfolio offer (starting at 50,000 FCFA). Can we discuss my project?',
    },
  },
  {
    id: 'site-vitrine-offre',
    number: '02',
    title: {
      fr: 'Site vitrine',
      en: 'Business showcase site',
    },
    priceLabel: {
      fr: '75 000 FCFA',
      en: '75,000 FCFA',
    },
    timeline: {
      fr: '1 à 2 semaines',
      en: '1 to 2 weeks',
    },
    recommended: true,
    recommendedLabel: {
      fr: 'Offre complète',
      en: 'Most complete',
    },
    features: {
      fr: [
        'Site professionnel responsive',
        'Présentation de l’entreprise',
        'Jusqu’à 6 sections selon le projet',
        'Formulaire de contact',
        'Intégration WhatsApp',
        'Référencement SEO de base',
        'Google Analytics',
      ],
      en: [
        'Responsive professional website',
        'Company & offer presentation',
        'Up to 6 sections tailored to your scope',
        'Contact form',
        'WhatsApp integration',
        'Core SEO setup',
        'Google Analytics',
      ],
    },
    image: '/src/assets/images/offer_site_vitrine_v2_1797704003445.jpg',
    imageAlt: {
      fr: 'Ordinateur portable sur un bureau en travertin présentant un site vitrine d’entreprise lumineux et structuré',
      en: 'Laptop on a travertine desk presenting a bright, structured business showcase website',
    },
    whatsappMessage: {
      fr: 'Bonjour Codecontenu, je souhaite commander l’offre Site vitrine (à partir de 75 000 FCFA). Pouvons-nous discuter de mes besoins et du délai ?',
      en: 'Hello Codecontenu, I would like to order the Business Showcase Site offer (starting at 75,000 FCFA). Can we discuss my requirements and timeline?',
    },
  },
  {
    id: 'landing-page-offre',
    number: '03',
    title: {
      fr: 'Landing page',
      en: 'Landing page',
    },
    priceLabel: {
      fr: '35 000 FCFA',
      en: '35,000 FCFA',
    },
    timeline: {
      fr: '3 à 7 jours',
      en: '3 to 7 days',
    },
    features: {
      fr: [
        'Page de vente professionnelle',
        'Copywriting commercial',
        'Présentation des avantages du produit',
        'Appels à l’action stratégiques',
        'Bouton WhatsApp',
        'Optimisation mobile',
        'Intégration des outils de suivi si nécessaire',
      ],
      en: [
        'Professional sales page',
        'Conversion-focused copywriting',
        'Clear product benefits breakdown',
        'Strategic calls to action',
        'WhatsApp button',
        'Mobile optimization',
        'Tracking tools integration if needed',
      ],
    },
    image: '/src/assets/images/offer_landing_page_v2_1797704003750.jpg',
    imageAlt: {
      fr: 'Ordinateur portable et smartphone côte à côte affichant une landing page de conversion épurée',
      en: 'Laptop and smartphone side by side displaying a sleek conversion landing page',
    },
    whatsappMessage: {
      fr: 'Bonjour Codecontenu, je souhaite commander l’offre Landing page (à partir de 35 000 FCFA). Voici mon besoin :',
      en: 'Hello Codecontenu, I would like to order the Landing Page offer (starting at 35,000 FCFA). Here is my goal:',
    },
  },
];

export const WORK_METHOD_STEPS: WorkMethodStep[] = [
  {
    number: '01',
    icon: 'compass',
    title: {
      fr: 'Découverte',
      en: 'Discovery',
    },
    description: {
      fr: 'Comprendre les besoins, l’activité, les objectifs et les attentes du client.',
      en: 'Understand your needs, business context, goals, and expectations.',
    },
  },
  {
    number: '02',
    icon: 'layout',
    title: {
      fr: 'Structure et contenu',
      en: 'Structure & content',
    },
    description: {
      fr: 'Définir l’organisation du projet, les pages, les fonctionnalités et les contenus.',
      en: 'Define the project outline, pages, features, and key content.',
    },
  },
  {
    number: '03',
    icon: 'code',
    title: {
      fr: 'Design et développement',
      en: 'Design & development',
    },
    description: {
      fr: 'Concevoir une interface moderne, responsive et développer les fonctionnalités demandées.',
      en: 'Design a modern, responsive interface and build the agreed features.',
    },
  },
  {
    number: '04',
    icon: 'rocket',
    title: {
      fr: 'Tests et lancement',
      en: 'Testing & launch',
    },
    description: {
      fr: 'Effectuer les vérifications, corriger les éventuelles erreurs et mettre le projet en ligne.',
      en: 'Run quality checks, resolve any issues, and deploy the project live.',
    },
  },
];

export const COLLABORATION_TERMS: CollaborationTerm[] = [
  {
    number: '01',
    text: {
      fr: 'Paiement : 50 % à la commande et 50 % à la livraison.',
      en: 'Payment: 50% upfront upon ordering and 50% upon delivery.',
    },
  },
  {
    number: '02',
    text: {
      fr: 'Démarrage du projet après validation du devis et réception de l’acompte.',
      en: 'Work begins once the written quote is approved and the deposit is received.',
    },
  },
  {
    number: '03',
    text: {
      fr: 'Délais communiqués avant le début du développement.',
      en: 'Timelines are confirmed and shared before development begins.',
    },
  },
  {
    number: '04',
    text: {
      fr: 'Modifications incluses selon le périmètre défini dans le devis.',
      en: 'Revisions are included according to the scope defined in the written quote.',
    },
  },
  {
    number: '05',
    text: {
      fr: 'Nom de domaine et hébergement facturés séparément si nécessaire.',
      en: 'Domain name and hosting are billed separately if needed.',
    },
  },
  {
    number: '06',
    text: {
      fr: 'Possibilité de maintenance et d’accompagnement après livraison.',
      en: 'Ongoing maintenance and support are available after delivery.',
    },
  },
  {
    number: '07',
    text: {
      fr: 'Collaboration à distance possible.',
      en: 'Remote collaboration is fully available.',
    },
  },
];

export const COMMERCIAL_FAQ: CommercialFaqItem[] = [
  {
    question: {
      fr: 'Combien coûte la création d’un site web ?',
      en: 'How much does it cost to build a website?',
    },
    answer: {
      fr: 'Les offres démarrent à 35 000 FCFA pour une landing page, 50 000 FCFA pour un portfolio professionnel et 75 000 FCFA pour un site vitrine. Le tarif final dépend de la complexité et du périmètre précisé dans le devis écrit.',
      en: 'Packages start at 35,000 FCFA for a landing page, 50,000 FCFA for a professional portfolio, and 75,000 FCFA for a business showcase site. Final pricing reflects the scope confirmed in your written quote.',
    },
  },
  {
    question: {
      fr: 'Combien de temps faut-il pour réaliser un projet ?',
      en: 'How long does a project take?',
    },
    answer: {
      fr: 'Comptez en moyenne 3 à 7 jours pour une landing page, 5 à 10 jours pour un portfolio et 1 à 2 semaines pour un site vitrine. Le calendrier exact est communiqué avant le début du développement.',
      en: 'Allow 3 to 7 days for a landing page, 5 to 10 days for a portfolio, and 1 to 2 weeks for a business showcase site. The exact schedule is shared before development starts.',
    },
  },
  {
    question: {
      fr: 'Comment se déroule le paiement ?',
      en: 'How does payment work?',
    },
    answer: {
      fr: 'Le règlement s’effectue en deux étapes simples : 50 % à la commande après validation du devis écrit, puis 50 % à la livraison finale avant la mise en ligne définitive.',
      en: 'Billing is split into two straightforward steps: 50% upfront upon approving the written quote, and 50% upon final delivery.',
    },
  },
  {
    question: {
      fr: 'Est-il possible de travailler à distance ?',
      en: 'Can we work together remotely?',
    },
    answer: {
      fr: 'Oui. Toute la collaboration se déroule facilement à distance via WhatsApp, email et liens de prévisualisation privés pour suivre et valider chaque étape.',
      en: 'Yes. The entire workflow runs smoothly remotely via WhatsApp, email, and private staging links so you can review every milestone.',
    },
  },
  {
    question: {
      fr: 'Le site sera-t-il adapté aux téléphones ?',
      en: 'Will the website work well on phones?',
    },
    answer: {
      fr: 'Oui, chaque réalisation est conçue mobile-first et vérifiée sur smartphone, tablette et ordinateur afin d’offrir une lecture confortable et rapide sur tous les écrans.',
      en: 'Yes, every website is designed mobile-first and tested across smartphones, tablets, and desktops for crisp, fast reading everywhere.',
    },
  },
  {
    question: {
      fr: 'Proposez-vous un accompagnement après livraison ?',
      en: 'Do you offer support after delivery?',
    },
    answer: {
      fr: 'Oui. Une formule de maintenance et d’accompagnement est disponible après livraison pour assurer les mises à jour, les sauvegardes, la sécurité et les évolutions.',
      en: 'Yes. Ongoing maintenance and support are available after launch for updates, backups, security checks, and future improvements.',
    },
  },
];
