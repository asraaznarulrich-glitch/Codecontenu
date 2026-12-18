import type { BookItem } from '../types';

export const CHARIOW_STORE_URL = 'https://codecontenu.mychariow.store/';

export const BOOKS: BookItem[] = [
  {
    id: 'tout-sur-le-vibe-coding',
    number: '01',
    title: 'TOUT SUR LE VIBE CODING',
    url: 'https://codecontenu.mychariow.store/prd_lwqcravo',
    coverImage: '/books/vibe-coding-cover.jpg',
    coverAlt: {
      fr: 'Couverture du guide numérique Tout sur le Vibe Coding',
      en: 'Cover of the digital guide Tout sur le Vibe Coding',
    },
    gallery: [
      {
        src: '/books/vibe-coding-cover.jpg',
        alt: {
          fr: 'Couverture principale de Tout sur le Vibe Coding',
          en: 'Primary cover of Tout sur le Vibe Coding',
        },
      },
      {
        src: '/books/vibe-coding-preview.jpg',
        alt: {
          fr: 'Aperçu supplémentaire du contenu de Tout sur le Vibe Coding',
          en: 'Additional preview visual of Tout sur le Vibe Coding',
        },
      },
    ],
    originalPriceUsd: '8,41 $',
    promoPriceUsd: '5,47 $',
    format: {
      fr: 'Ressource numérique téléchargeable · 3 fichiers (42 pages)',
      en: 'Downloadable digital resource · 3 files (42 pages)',
    },
    pageCount: 42,
    fileCount: 3,
    freePreview: true,
    description: {
      fr: 'Une ressource numérique consacrée au vibe coding dans le domaine de la technologie. Elle s’adresse aux personnes qui souhaitent mieux comprendre ce sujet et explorer son application concrète.',
      en: 'A digital resource dedicated to vibe coding in technology. Designed for readers who want to clearly understand the discipline and explore its practical applications.',
    },
    files: [
      {
        name: { fr: 'Le Code', en: 'Le Code' },
        pages: 15,
      },
      {
        name: { fr: 'Code2', en: 'Code2' },
        pages: 7,
      },
      {
        name: {
          fr: 'Vibe Coding Pour Les Non Codeurs',
          en: 'Vibe Coding for Non-Coders',
        },
        pages: 20,
      },
    ],
  },
  {
    id: 'le-goatcode-complet-en-main',
    number: '02',
    title: 'LE GOATCODE COMPLET EN MAIN',
    tagline: {
      fr: 'Crée ta première page web, même si tu n’as jamais codé',
      en: 'Build your first web page, even if you have never coded',
    },
    url: 'https://codecontenu.mychariow.store/prd_2h4vep24',
    coverImage: '/books/goatcode-cover.png',
    coverAlt: {
      fr: 'Couverture du guide Le GoatCode Complet en Main',
      en: 'Cover of the guide Le GoatCode Complet en Main',
    },
    gallery: [
      {
        src: '/books/goatcode-cover.png',
        alt: {
          fr: 'Couverture principale de Le GoatCode Complet en Main',
          en: 'Primary cover of Le GoatCode Complet en Main',
        },
      },
      {
        src: '/books/goatcode-preview-1.jpg',
        alt: {
          fr: 'Aperçu visuel de la méthode G.O.A.T.',
          en: 'Visual preview of the G.O.A.T. method',
        },
      },
      {
        src: '/books/goatcode-preview-2.jpg',
        alt: {
          fr: 'Présentation intérieure du guide Le GoatCode Complet en Main',
          en: 'Inside presentation of Le GoatCode Complet en Main',
        },
      },
    ],
    originalPriceUsd: '16,82 $',
    promoPriceUsd: '10,94 $',
    format: {
      fr: '1 fichier PDF · 30 pages',
      en: '1 PDF file · 30 pages',
    },
    pageCount: 30,
    fileCount: 1,
    freePreview: true,
    method: {
      label: 'G.O.A.T.',
      summary: {
        fr: 'Garder les bases, Organiser, Agir, Tester.',
        en: 'Grasp the basics, Organize, Act, Test.',
      },
    },
    description: {
      fr: 'Un guide de 30 pages qui accompagne pas à pas avec la méthode G.O.A.T. pour concevoir, structurer et mettre en ligne sa première page web sans prérequis.',
      en: 'A 30-page step-by-step guide structured around the G.O.A.T. method to help you design, build, and launch your first web page from scratch.',
    },
    learnings: {
      fr: [
        'Comprendre comment fonctionne le web',
        'Écrire une page en HTML, CSS et JavaScript',
        'Concevoir ton projet et son design',
        'Structurer une page de vente et un site',
        'Comprendre un SaaS, le sécuriser et le mettre en ligne',
        'Mesurer et améliorer tes résultats',
      ],
      en: [
        'Understand how the web works under the hood',
        'Write a clean page using HTML, CSS, and JavaScript',
        'Plan your project architecture and visual design',
        'Structure a high-clarity sales page and full website',
        'Understand, secure, and deploy a SaaS product',
        'Measure performance and improve your results',
      ],
    },
    included: {
      fr: [
        '12 chapitres avec exemples et mini-exercices',
        'Un plan d’action de 30 jours',
        'Un glossaire des termes essentiels',
        'Une checklist finale avant mise en ligne',
      ],
      en: [
        '12 chapters with examples and practical mini-exercises',
        'A 30-day step-by-step action plan',
        'A glossary of essential web terms',
        'A final pre-launch checklist',
      ],
    },
    audience: {
      fr: [
        'Les débutants complets',
        'Ceux qui veulent lancer leur propre projet',
        'Ceux qui préfèrent des explications simples et directes',
      ],
      en: [
        'Complete beginners',
        'Builders ready to launch their first project',
        'Readers who prefer clear, jargon-free explanations',
      ],
    },
    faq: [
      {
        question: {
          fr: 'Faut-il déjà savoir coder ?',
          en: 'Do I need prior coding experience?',
        },
        answer: {
          fr: 'Non. Le guide part de zéro et explique chaque concept pas à pas.',
          en: 'No. The guide starts from zero and explains every concept step by step.',
        },
      },
      {
        question: {
          fr: 'De quoi ai-je besoin pour commencer ?',
          en: 'What do I need to get started?',
        },
        answer: {
          fr: 'Un ordinateur, un navigateur, une connexion internet et un éditeur de code gratuit.',
          en: 'A computer, a web browser, an internet connection, and a free code editor.',
        },
      },
      {
        question: {
          fr: 'Combien de temps faut-il prévoir ?',
          en: 'How much time should I set aside?',
        },
        answer: {
          fr: 'Environ 45 minutes par jour suffisent pour suivre sereinement le plan de 30 jours.',
          en: 'About 45 minutes a day is enough to follow the 30-day action plan comfortably.',
        },
      },
    ],
  },
];
