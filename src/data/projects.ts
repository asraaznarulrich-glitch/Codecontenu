import type { ProjectItem } from '../types';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'orbitacle',
    number: '01',
    name: 'Orbitacle',
    url: 'https://orbitacle.base44.app',
    image: '/src/assets/images/project_orbitacle_1797616256432.jpg',
    imageAlt: {
      fr: 'Représentation architecturale minimaliste illustrant la coordination de projets Orbitacle',
      en: 'Minimalist architectural still life symbolizing Orbitacle project coordination',
    },
    categoryKey: 'saas',
    category: {
      fr: 'Plateforme SaaS IA',
      en: 'AI SaaS Platform',
    },
    summary: {
      fr: 'Assistant autonome de gestion de projet qui découpe vos objectifs, coordonne votre équipe et automatise les points de suivi.',
      en: 'Autonomous project management assistant that breaks down goals, coordinates teams, and automates status updates.',
    },
    details: {
      overview: {
        fr: 'Orbitacle réunit parcours d’onboarding, suivi des objectifs et gestion des tâches personnelles au sein d’une interface épurée guidée par l’IA.',
        en: 'Orbitacle brings onboarding, goal tracking, and personal task management together in a focused AI-guided workspace.',
      },
      approach: {
        fr: 'Architecture orientée automatisation : transformation d’objectifs stratégiques en jalons actionnables et synthèse continue de l’avancement sans réunions superflues.',
        en: 'Automation-first architecture that turns high-level goals into actionable milestones with continuous progress tracking.',
      },
      highlights: {
        fr: [
          'Parcours d’onboarding guidé pour structurer un espace projet',
          'Découpage des objectifs en tâches assignables et suivies',
          'Automatisations de synthèse et mises à jour de statut',
        ],
        en: [
          'Guided onboarding flow to structure a project workspace',
          'Goal decomposition into assignable, tracked tasks',
          'Automated progress summaries and status updates',
        ],
      },
    },
    technologies: ['Base44', 'React', 'TypeScript', 'Tailwind CSS', 'Workflows IA'],
    year: '2026',
  },
  {
    id: 'stuopus-dev-labs',
    number: '02',
    name: 'Stuopus Dev Labs',
    url: 'https://stuopus-dev-labs.base44.app',
    image: '/src/assets/images/project_stuopus_1797616258532.jpg',
    imageAlt: {
      fr: 'Ordinateur portable sombre posé sur une pierre claire évoquant le studio Stuopus Dev Labs',
      en: 'Dark aluminum laptop on honed sandstone representing Stuopus Dev Labs studio',
    },
    categoryKey: 'studio',
    category: {
      fr: 'Studio web & API',
      en: 'Web & API Studio',
    },
    summary: {
      fr: 'Vitrine et portail développeur d’un studio d’ingénierie web, mobile et API basé à N’Djamena, avec documentation et prise de brief.',
      en: 'Showcase and developer portal for a web, mobile, and API engineering studio in N’Djamena, complete with docs and project intake.',
    },
    details: {
      overview: {
        fr: 'Conçu pour présenter l’offre technique de StuOpus (« Le logiciel qui fait avancer le Sahel »), ses 42 réalisations, son portail API et un parcours de devis sous 48 h.',
        en: 'Built to present StuOpus engineering services, 42 delivered projects, developer API portal, documentation, and a 48-hour quote intake flow.',
      },
      approach: {
        fr: 'Organisation claire entre vitrine commerciale (services, réalisations, démarrage projet) et espace technique dédié aux développeurs (portail API et documentation).',
        en: 'Clear separation between the commercial showcase (services, portfolio, brief intake) and the developer space (API portal and documentation).',
      },
      highlights: {
        fr: [
          'Présentation structurée des services web, mobile et API',
          'Espace documentation technique et portail API dédié',
          'Parcours de démarrage projet orienté devis sous 48 h',
        ],
        en: [
          'Structured overview of web, mobile, and API services',
          'Dedicated technical documentation and API portal',
          'Streamlined project intake focused on 48-hour quotes',
        ],
      },
    },
    technologies: ['Base44', 'React', 'TypeScript', 'Tailwind CSS', 'Portail API'],
    year: '2026',
  },
  {
    id: 'livingarch',
    number: '03',
    name: 'LivingArch',
    url: 'https://livingarch.base44.app',
    image: '/src/assets/images/project_livingarch_1797616258288.jpg',
    imageAlt: {
      fr: 'Façade architecturale en pierre claire et végétation grimpante illustrant LivingArch',
      en: 'Limestone building facade draped in green foliage illustrating LivingArch',
    },
    categoryKey: 'architecture',
    category: {
      fr: 'Architecture & Éditorial',
      en: 'Architecture & Editorial',
    },
    summary: {
      fr: 'Atelier numérique consacré à l’urbanisme régénératif et à l’architecture vivante, articulé autour d’archives et de récits visuels.',
      en: 'Digital atelier for regenerative urbanism and living architecture, structured around curated archives and studio storytelling.',
    },
    details: {
      overview: {
        fr: 'Présenté sous l’identité Aetherra, ce site met en scène le dialogue entre ingénierie de précision et architecture végétale à travers des pages Archive, Studio et Contact.',
        en: 'Presented under the Aetherra identity, this site highlights the interplay between precision engineering and living architecture across Archive, Studio, and Contact pages.',
      },
      approach: {
        fr: 'Rythme éditorial généreux, hiérarchie typographique calme et mise en valeur photographique conçue pour laisser respirer chaque réalisation architecturale.',
        en: 'Generous editorial pacing, calm typographic hierarchy, and photography-first framing designed to let architectural works breathe.',
      },
      highlights: {
        fr: [
          'Galerie d’archives structurée et filtrable par approche',
          'Page Studio présentant la philosophie régénérative',
          'Formulaire de contact sobre et lecture fluide sur mobile',
        ],
        en: [
          'Curated archive gallery built for focused exploration',
          'Studio narrative detailing regenerative design principles',
          'Understated contact experience with mobile-first readability',
        ],
      },
    },
    technologies: ['Base44', 'React', 'TypeScript', 'Tailwind CSS', 'Design éditorial'],
    year: '2026',
  },
  {
    id: 'consultants',
    number: '04',
    name: 'Consultants',
    url: 'https://consultants.base44.app',
    image: '/src/assets/images/project_consultants_1797616257447.jpg',
    imageAlt: {
      fr: 'Salon parisien contemporain de conseil stratégique illustrant le projet Consultants',
      en: 'Refined Parisian strategic consulting meeting room representing the Consultants project',
    },
    categoryKey: 'consulting',
    category: {
      fr: 'Conseil & Acquisition',
      en: 'Consulting & Lead Gen',
    },
    summary: {
      fr: 'Présence web haut de gamme pour cabinets de conseil stratégique, alliant cartographie des services, études de cas et génération de leads.',
      en: 'High-performance digital presence for strategic consulting firms with dynamic service mapping, case grids, and lead generation.',
    },
    details: {
      overview: {
        fr: 'Conçu pour établir immédiatement la crédibilité d’un cabinet : présentation méthodique des expertises, preuves structurées et pages réglementaires complètes.',
        en: 'Engineered to establish executive credibility through dynamic service mapping, evidence-based portfolio grids, and dedicated compliance pages.',
      },
      approach: {
        fr: 'Parcours orienté conversion avec attention particulière portée à l’accessibilité (déclaration dédiée), à la clarté de l’offre et à la confidentialité.',
        en: 'Conversion-focused user flow prioritizing accessibility standards, clear value articulation, and transparent privacy documentation.',
      },
      highlights: {
        fr: [
          'Cartographie dynamique des services de conseil stratégique',
          'Grille de références fondée sur des résultats mesurables',
          'Pages Accessibilité et Confidentialité intégrées',
        ],
        en: [
          'Dynamic mapping of strategic consulting practices',
          'Evidence-based case study and portfolio grid',
          'Integrated accessibility statement and privacy policy',
        ],
      },
    },
    technologies: ['Base44', 'React', 'TypeScript', 'Tailwind CSS', 'UX Conversion'],
    year: '2026',
  },
];
