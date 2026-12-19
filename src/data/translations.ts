import type { Locale, RoutePath } from '../types';

export interface Translations {
  skipToContent: string;
  nav: {
    home: string;
    portfolio: string;
    books: string;
    services: string;
    socials: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    switchLangLabel: string;
    switchToLight: string;
    switchToDark: string;
  };
  meta: Record<
    RoutePath,
    {
      title: string;
      description: string;
      ogTitle?: string;
      ogDescription?: string;
    }
  >;
  home: {
    eyebrow: string;
    lead: string;
    ctaPortfolio: string;
    ctaServices: string;
    heroImageAlt: string;
    infoLabels: {
      role: string;
      roleValue: string;
      specialties: string;
      specialtiesValue: string;
      projects: string;
      guides: string;
      channels: string;
    };
    metrics: {
      projectsLabel: string;
      projectsCount: string;
      guidesLabel: string;
      guidesCount: string;
      channelsLabel: string;
      channelsCount: string;
    };
    sections: {
      portfolioNumber: string;
      portfolioPrefix: string;
      portfolioItalic: string;
      portfolioSubtitle: string;
      viewAllProjects: string;
      booksNumber: string;
      booksPrefix: string;
      booksItalic: string;
      booksSubtitle: string;
      viewAllBooks: string;
      servicesNumber: string;
      servicesPrefix: string;
      servicesItalic: string;
      servicesSubtitle: string;
      viewAllServices: string;
      contactNumber: string;
      contactPrefix: string;
      contactItalic: string;
      contactBody: string;
      contactCta: string;
    };
  };
  portfolio: {
    eyebrow: string;
    titlePrefix: string;
    titleItalic: string;
    intro: string;
    filters: {
      all: string;
      saas: string;
      studio: string;
      architecture: string;
      consulting: string;
    };
    detailsBtn: string;
    visitBtn: string;
    emptyFilter: string;
    modal: {
      close: string;
      overview: string;
      approach: string;
      highlights: string;
      stack: string;
      visitLive: string;
    };
  };
  books: {
    eyebrow: string;
    titlePrefix: string;
    titleItalic: string;
    intro: string;
    customersProof: string;
    instantDownload: string;
    freePreview: string;
    buyBtn: string;
    storeBtn: string;
    currencyNote: string;
    contentsTitle: string;
    filesTitle: string;
    pagesUnit: string;
    methodTitle: string;
    learningsTitle: string;
    includedTitle: string;
    audienceTitle: string;
    faqTitle: string;
    previewLabel: string;
    coverLabel: string;
  };
  services: {
    eyebrow: string;
    titlePrefix: string;
    titleItalic: string;
    intro: string;
    principleLabel: string;
    principleText: string;
    startingFrom: string;
    approxLabel: string;
    includedTitle: string;
    timelineLabel: string;
    sendBriefBtn: string;
    viewBtn: string;
    walkthroughNumber: string;
    walkthroughPrefix: string;
    walkthroughItalic: string;
    walkthroughSubtitle: string;
    stepLabel: string;
    durationLabel: string;
    deliverableLabel: string;
    prevStep: string;
    nextStep: string;
    allStepsLabel: string;
    processNumber: string;
    processPrefix: string;
    processItalic: string;
    faqNumber: string;
    faqPrefix: string;
    faqItalic: string;
    briefNumber: string;
    briefPrefix: string;
    briefItalic: string;
    briefIntro: string;
  };
  socials: {
    eyebrow: string;
    titlePrefix: string;
    titleItalic: string;
    intro: string;
    visitChannel: string;
    alsoBooksTitle: string;
    alsoBooksBody: string;
    alsoBooksCta: string;
  };
  contact: {
    eyebrow: string;
    titlePrefix: string;
    titleItalic: string;
    intro: string;
    directEmail: string;
    locationLabel: string;
    locationValue: string;
    languagesLabel: string;
    languagesValue: string;
    channelsLabel: string;
    privacyNote: string;
  };
  forms: {
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    subject: string;
    subjectPlaceholder: string;
    message: string;
    messagePlaceholder: string;
    projectType: string;
    projectTypePlaceholder: string;
    budget: string;
    budgetPlaceholder: string;
    timeline: string;
    timelinePlaceholder: string;
    referenceUrl: string;
    referenceUrlPlaceholder: string;
    description: string;
    descriptionPlaceholder: string;
    submitContact: string;
    submitBrief: string;
    submitting: string;
    successTitle: string;
    successContact: string;
    successBrief: string;
    errorTitle: string;
    errorFallback: string;
    validationRequired: string;
    validationEmail: string;
    mailtoFallback: string;
    budgetOptions: string[];
    timelineOptions: string[];
  };
  footer: {
    tagline: string;
    navigationTitle: string;
    channelsTitle: string;
    location: string;
    storeLink: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  fr: {
    skipToContent: 'Aller au contenu',
    nav: {
      home: 'Accueil',
      portfolio: 'Portfolio',
      books: 'Livres',
      services: 'Services',
      socials: 'Réseaux',
      contact: 'Contact',
      openMenu: 'Ouvrir le menu de navigation',
      closeMenu: 'Fermer le menu de navigation',
      switchLangLabel: 'Changer la langue',
      switchToLight: 'Passer en mode clair',
      switchToDark: 'Passer en mode sombre',
    },
    meta: {
      '/': {
        title: 'Codecontenu | Création de sites web, applications et solutions digitales',
        description:
          "Codecontenu accompagne les entreprises, entrepreneurs et particuliers dans la création de sites web professionnels, boutiques en ligne, applications web et solutions digitales modernes. Donnez vie à vos projets avec l'intelligence artificielle.",
        ogTitle: 'Codecontenu – Votre présence digitale commence ici.',
        ogDescription:
          'Des idées aux solutions digitales : Codecontenu conçoit des sites web et applications modernes pour développer votre activité.',
      },
      '/portfolio': {
        title: 'Portfolio — Codecontenu',
        description:
          'Découvrez 4 projets web et plateformes assistées par l’IA conçus par Codecontenu : Orbitacle, Stuopus Dev Labs, LivingArch et Consultants.',
      },
      '/livres': {
        title: 'Livres & guides numériques — Codecontenu',
        description:
          'Guides numériques téléchargeables sur le vibe coding et le développement web : Tout sur le Vibe Coding et Le GoatCode Complet en Main sur Chariow.',
      },
      '/services': {
        title: 'Services & tarifs publiés — Codecontenu',
        description:
          'Sites vitrines, plateformes web, intégration d’IA, maintenance, guides numériques, vidéos et coaching vibe coding. Tarifs publiés en euros et FCFA.',
      },
      '/reseaux': {
        title: 'Réseaux — Codecontenu',
        description:
          'Suivez Codecontenu sur TikTok, Instagram, YouTube et Facebook pour des vidéos courtes, démonstrations IA et coulisses de projets web.',
      },
      '/contact': {
        title: 'Contact — Codecontenu',
        description:
          'Contactez Codecontenu à Paris pour un projet web, une intégration d’IA, un guide numérique ou une séance de coaching. Français et anglais.',
      },
    },
    home: {
      eyebrow: 'Portfolio · Paris, France',
      lead: 'Administrateur web et développeur IA. Je conçois des plateformes web assistées par l’IA, j’écris des guides numériques et je publie des contenus vidéo qui les présentent.',
      ctaPortfolio: 'Voir le portfolio',
      ctaServices: 'Services et prix',
      heroImageAlt: 'Bureau éditorial minimaliste à Paris baigné de lumière matinale',
      infoLabels: {
        role: 'Métier',
        roleValue: 'Administrateur web et développeur IA',
        specialties: 'Spécialités',
        specialtiesValue: 'Vibe coding, plateformes web, contenus numériques',
        projects: 'Projets',
        guides: 'Guides',
        channels: 'Réseaux',
      },
      metrics: {
        projectsCount: '4',
        projectsLabel: 'projets en ligne',
        guidesCount: '2',
        guidesLabel: 'guides numériques',
        channelsCount: '4',
        channelsLabel: 'canaux actifs',
      },
      sections: {
        portfolioNumber: '01',
        portfolioPrefix: 'Sélection de ',
        portfolioItalic: 'projets',
        portfolioSubtitle: 'Quatre plateformes conçues et déployées autour de usages concrets.',
        viewAllProjects: 'Voir tout le portfolio',
        booksNumber: '02',
        booksPrefix: 'Guides ',
        booksItalic: 'numériques',
        booksSubtitle: 'Ressources pratiques et téléchargement immédiat via Chariow.',
        viewAllBooks: 'Explorer les livres',
        servicesNumber: '03',
        servicesPrefix: 'Services et ',
        servicesItalic: 'tarifs',
        servicesSubtitle: 'Prix publiés en toute transparence. Chaque projet débute par un brief puis un devis écrit.',
        viewAllServices: 'Découvrir les services',
        contactNumber: '04',
        contactPrefix: 'Parlons de votre ',
        contactItalic: 'projet',
        contactBody: 'Basé à Paris, je travaille en français et en anglais avec des créateurs, indépendants et équipes.',
        contactCta: 'Prendre contact',
      },
    },
    portfolio: {
      eyebrow: 'Section 01 · Portfolio',
      titlePrefix: 'Projets ',
      titleItalic: 'réalisés',
      intro: 'Quatre plateformes web conçues avec l’IA : outil autonome de gestion de projet, studio web & API, atelier d’architecture régénérative et cabinet de conseil stratégique.',
      filters: {
        all: 'Tous (4)',
        saas: 'SaaS IA',
        studio: 'Studio & API',
        architecture: 'Architecture',
        consulting: 'Conseil',
      },
      detailsBtn: 'Détails',
      visitBtn: 'Visiter',
      emptyFilter: 'Aucun projet ne correspond à ce filtre.',
      modal: {
        close: 'Fermer la fenêtre',
        overview: 'Vue d’ensemble',
        approach: 'Approche & architecture',
        highlights: 'Points clés',
        stack: 'Technologies',
        visitLive: 'Visiter le site',
      },
    },
    books: {
      eyebrow: 'Section 02 · Livres',
      titlePrefix: 'Guides ',
      titleItalic: 'numériques',
      intro: 'Des ressources directes, concrètes et téléchargeables immédiatement pour apprendre à construire avec le web et l’IA.',
      customersProof: '8+ clients',
      instantDownload: 'Téléchargement immédiat',
      freePreview: 'Aperçu gratuit avant achat',
      buyBtn: 'Acheter',
      storeBtn: 'Voir la boutique Chariow',
      currencyNote: 'Les prix sont affichés en dollars ; le prix peut s’afficher dans ta devise sur Chariow.',
      contentsTitle: 'Contenu',
      filesTitle: 'Fichiers inclus',
      pagesUnit: 'pages',
      methodTitle: 'Méthode',
      learningsTitle: 'Ce que tu vas apprendre',
      includedTitle: 'Inclus dans le guide',
      audienceTitle: 'Pour qui',
      faqTitle: 'Questions fréquentes',
      previewLabel: 'Aperçu',
      coverLabel: 'Couverture',
    },
    services: {
      eyebrow: 'Section 03 · Services',
      titlePrefix: 'Services & ',
      titleItalic: 'prix',
      intro: 'Un cadre clair pour passer d’une idée à une plateforme en ligne, un guide numérique ou une série de contenus.',
      principleLabel: 'Principe : prix publiés',
      principleText: 'Chaque projet démarre par un brief, puis un devis écrit. Les montants ci-dessous sont des tarifs « à partir de » en euros, avec équivalent indicatif en FCFA.',
      startingFrom: 'À partir de',
      approxLabel: 'env.',
      includedTitle: 'Inclus',
      timelineLabel: 'Délai indicatif',
      sendBriefBtn: 'Envoyer un brief',
      viewBtn: 'Voir',
      walkthroughNumber: '01',
      walkthroughPrefix: 'Étapes du ',
      walkthroughItalic: 'service',
      walkthroughSubtitle: 'Sélectionnez un service ou une étape pour prévisualiser chaque écran clé de la réalisation.',
      stepLabel: 'Étape',
      durationLabel: 'Durée indicative',
      deliverableLabel: 'Livrable',
      prevStep: 'Étape précédente',
      nextStep: 'Étape suivante',
      allStepsLabel: 'Aperçu des 4 étapes',
      processNumber: '02',
      processPrefix: 'Comment ça ',
      processItalic: 'marche',
      faqNumber: '03',
      faqPrefix: 'Questions ',
      faqItalic: 'fréquentes',
      briefNumber: '04',
      briefPrefix: 'Envoyer un ',
      briefItalic: 'brief',
      briefIntro: 'Décrivez votre projet en quelques lignes pour recevoir un devis écrit détaillé.',
    },
    socials: {
      eyebrow: 'Section 04 · Réseaux',
      titlePrefix: 'Suivre ',
      titleItalic: 'Codecontenu',
      intro: 'Quatre canaux dédiés aux démonstrations web assistées par l’IA, aux coulisses de création et à la présentation des guides numériques.',
      visitChannel: 'Ouvrir le canal',
      alsoBooksTitle: 'Retrouver aussi les guides',
      alsoBooksBody: 'Tous les guides présentés en vidéo sont disponibles en téléchargement immédiat sur la boutique Chariow.',
      alsoBooksCta: 'Accéder à la boutique',
    },
    contact: {
      eyebrow: 'Section 05 · Contact',
      titlePrefix: 'Écrire à ',
      titleItalic: 'Codecontenu',
      intro: 'Une question sur un projet web, un guide numérique ou une collaboration ? Utilisez le formulaire ci-dessous ou écrivez directement par email.',
      directEmail: 'Email',
      locationLabel: 'Localisation',
      locationValue: 'Paris, France',
      languagesLabel: 'Langues',
      languagesValue: 'Français et anglais',
      channelsLabel: 'Réseaux',
      privacyNote: 'Aucun cookie, aucune publicité. Les informations envoyées servent uniquement à répondre à votre demande.',
    },
    forms: {
      name: 'Nom complet',
      namePlaceholder: 'Votre nom',
      email: 'Adresse email',
      emailPlaceholder: 'vous@exemple.fr',
      subject: 'Objet',
      subjectPlaceholder: 'Sujet de votre message',
      message: 'Message',
      messagePlaceholder: 'Parlez-moi de votre besoin…',
      projectType: 'Type de projet',
      projectTypePlaceholder: 'Choisir un service',
      budget: 'Budget envisagé',
      budgetPlaceholder: 'Sélectionner une tranche',
      timeline: 'Délai souhaité',
      timelinePlaceholder: 'Sélectionner un horizon',
      referenceUrl: 'Lien de référence (facultatif)',
      referenceUrlPlaceholder: 'https://exemple.fr',
      description: 'Description du projet',
      descriptionPlaceholder: 'Objectifs, pages ou fonctionnalités clés, public cible…',
      submitContact: 'Envoyer le message',
      submitBrief: 'Envoyer le brief',
      submitting: 'Envoi en cours…',
      successTitle: 'Message bien reçu',
      successContact: 'Merci pour votre message. Je vous répondrai sous 48 heures ouvrées.',
      successBrief: 'Votre brief a bien été transmis. Vous recevrez un retour ou un devis écrit sous 48 heures ouvrées.',
      errorTitle: 'Envoi non abouti',
      errorFallback: 'Le serveur email n’est pas encore configuré sur cet environnement. Vous pouvez envoyer votre message directement par email ci-dessous.',
      validationRequired: 'Merci de remplir tous les champs obligatoires.',
      validationEmail: 'Merci d’indiquer une adresse email valide.',
      mailtoFallback: 'Ouvrir dans mon client email',
      budgetOptions: [
        'Moins de 400 €',
        '400 € – 800 €',
        '800 € – 1 500 €',
        '1 500 € – 3 000 €',
        'Plus de 3 000 €',
      ],
      timelineOptions: [
        'Urgent (moins de 2 semaines)',
        'Sous 1 mois',
        '1 à 2 mois',
        'Flexible',
      ],
    },
    footer: {
      tagline: 'Administrateur web et développeur IA à Paris. Plateformes sur mesure, guides numériques et contenus vidéo.',
      navigationTitle: 'Navigation',
      channelsTitle: 'Réseaux',
      location: 'Paris, France',
      storeLink: 'Boutique Chariow',
      copyright: '© 2026 Codecontenu. Tous droits réservés.',
    },
  },
  en: {
    skipToContent: 'Skip to content',
    nav: {
      home: 'Home',
      portfolio: 'Portfolio',
      books: 'Books',
      services: 'Services',
      socials: 'Socials',
      contact: 'Contact',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchLangLabel: 'Switch language',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
    },
    meta: {
      '/': {
        title: 'Codecontenu | Web design, apps & digital solutions',
        description:
          'Codecontenu helps businesses, founders, and individuals build professional websites, online stores, web applications, and modern AI-powered digital solutions.',
        ogTitle: 'Codecontenu – Your digital presence starts here.',
        ogDescription:
          'From ideas to digital solutions: Codecontenu builds modern websites and web apps to grow your business.',
      },
      '/portfolio': {
        title: 'Portfolio — Codecontenu',
        description:
          'Explore 4 web and AI-assisted projects by Codecontenu: Orbitacle, Stuopus Dev Labs, LivingArch, and Consultants.',
      },
      '/livres': {
        title: 'Books & digital guides — Codecontenu',
        description:
          'Instant-download digital guides on vibe coding and web building: Tout sur le Vibe Coding and Le GoatCode Complet en Main on Chariow.',
      },
      '/services': {
        title: 'Services & published pricing — Codecontenu',
        description:
          'Showcase sites, web platforms, AI integration, maintenance, digital books, short-form video, and vibe coding coaching. Published EUR & FCFA rates.',
      },
      '/reseaux': {
        title: 'Socials — Codecontenu',
        description:
          'Follow Codecontenu on TikTok, Instagram, YouTube, and Facebook for short demos, AI workflows, and web project walkthroughs.',
      },
      '/contact': {
        title: 'Contact — Codecontenu',
        description:
          'Get in touch with Codecontenu in Paris for web platforms, AI integrations, digital guides, or coaching. Available in French and English.',
      },
    },
    home: {
      eyebrow: 'Portfolio · Paris, France',
      lead: 'Web administrator and AI developer. I build AI-assisted web platforms, write digital guides, and produce video content introducing them.',
      ctaPortfolio: 'View portfolio',
      ctaServices: 'Services & pricing',
      heroImageAlt: 'Minimalist Parisian editorial desk lit by morning daylight',
      infoLabels: {
        role: 'Role',
        roleValue: 'Web administrator and AI developer',
        specialties: 'Specialties',
        specialtiesValue: 'Vibe coding, web platforms, digital content',
        projects: 'Projects',
        guides: 'Guides',
        channels: 'Channels',
      },
      metrics: {
        projectsCount: '4',
        projectsLabel: 'live projects',
        guidesCount: '2',
        guidesLabel: 'digital guides',
        channelsCount: '4',
        channelsLabel: 'active channels',
      },
      sections: {
        portfolioNumber: '01',
        portfolioPrefix: 'Selected ',
        portfolioItalic: 'projects',
        portfolioSubtitle: 'Four web platforms designed and shipped for real-world use cases.',
        viewAllProjects: 'Explore full portfolio',
        booksNumber: '02',
        booksPrefix: 'Digital ',
        booksItalic: 'guides',
        booksSubtitle: 'Practical resources with instant download via Chariow.',
        viewAllBooks: 'View all books',
        servicesNumber: '03',
        servicesPrefix: 'Services & ',
        servicesItalic: 'pricing',
        servicesSubtitle: 'Published starting rates. Every engagement begins with a brief and a written quote.',
        viewAllServices: 'Explore services',
        contactNumber: '04',
        contactPrefix: 'Start a ',
        contactItalic: 'conversation',
        contactBody: 'Based in Paris, collaborating in French and English with creators, founders, and teams.',
        contactCta: 'Get in touch',
      },
    },
    portfolio: {
      eyebrow: 'Section 01 · Portfolio',
      titlePrefix: 'Selected ',
      titleItalic: 'works',
      intro: 'Four web platforms built with AI workflows: an autonomous project assistant, a web & API studio portal, a regenerative architecture atelier, and a consulting firm showcase.',
      filters: {
        all: 'All (4)',
        saas: 'AI SaaS',
        studio: 'Studio & API',
        architecture: 'Architecture',
        consulting: 'Consulting',
      },
      detailsBtn: 'Details',
      visitBtn: 'Visit',
      emptyFilter: 'No projects match this filter.',
      modal: {
        close: 'Close modal',
        overview: 'Overview',
        approach: 'Approach & architecture',
        highlights: 'Key highlights',
        stack: 'Technologies',
        visitLive: 'Visit live site',
      },
    },
    books: {
      eyebrow: 'Section 02 · Books',
      titlePrefix: 'Digital ',
      titleItalic: 'guides',
      intro: 'Focused, practical resources with instant download to help you understand and build on the web with AI.',
      customersProof: '8+ customers',
      instantDownload: 'Instant download',
      freePreview: 'Free preview before purchase',
      buyBtn: 'Buy now',
      storeBtn: 'Visit Chariow store',
      currencyNote: 'Prices are listed in USD; Chariow may display the equivalent in your local currency.',
      contentsTitle: 'Contents',
      filesTitle: 'Included files',
      pagesUnit: 'pages',
      methodTitle: 'Method',
      learningsTitle: 'What you will learn',
      includedTitle: 'Included in the guide',
      audienceTitle: 'Who it is for',
      faqTitle: 'Frequently asked questions',
      previewLabel: 'Preview',
      coverLabel: 'Cover',
    },
    services: {
      eyebrow: 'Section 03 · Services',
      titlePrefix: 'Services & ',
      titleItalic: 'pricing',
      intro: 'A transparent framework to turn an idea into a live platform, a published digital guide, or short-form video content.',
      principleLabel: 'Principle: published pricing',
      principleText: 'Every project starts with a brief, followed by a written quote. Amounts below are starting rates in EUR with approximate FCFA equivalents.',
      startingFrom: 'Starting from',
      approxLabel: 'approx.',
      includedTitle: 'Included',
      timelineLabel: 'Estimated timeline',
      sendBriefBtn: 'Send a brief',
      viewBtn: 'View',
      walkthroughNumber: '01',
      walkthroughPrefix: 'Service ',
      walkthroughItalic: 'walkthrough',
      walkthroughSubtitle: 'Select any service or step to preview each milestone screen across delivery.',
      stepLabel: 'Step',
      durationLabel: 'Estimated timing',
      deliverableLabel: 'Deliverable',
      prevStep: 'Previous step',
      nextStep: 'Next step',
      allStepsLabel: 'All 4 steps overview',
      processNumber: '02',
      processPrefix: 'How it ',
      processItalic: 'works',
      faqNumber: '03',
      faqPrefix: 'Frequently asked ',
      faqItalic: 'questions',
      briefNumber: '04',
      briefPrefix: 'Send a ',
      briefItalic: 'brief',
      briefIntro: 'Outline your project below to receive a clear, written proposal.',
    },
    socials: {
      eyebrow: 'Section 04 · Socials',
      titlePrefix: 'Follow ',
      titleItalic: 'Codecontenu',
      intro: 'Four channels dedicated to AI-assisted web demos, behind-the-scenes builds, and walkthroughs of published guides.',
      visitChannel: 'Open channel',
      alsoBooksTitle: 'Explore the guides',
      alsoBooksBody: 'All digital guides featured in video walkthroughs are available for instant download on Chariow.',
      alsoBooksCta: 'Go to store',
    },
    contact: {
      eyebrow: 'Section 05 · Contact',
      titlePrefix: 'Write to ',
      titleItalic: 'Codecontenu',
      intro: 'Have a question about a web project, a digital guide, or a collaboration? Send a message below or reach out directly by email.',
      directEmail: 'Email',
      locationLabel: 'Location',
      locationValue: 'Paris, France',
      languagesLabel: 'Languages',
      languagesValue: 'French and English',
      channelsLabel: 'Socials',
      privacyNote: 'No cookies, no ads. Messages sent through this form are used solely to reply to your inquiry.',
    },
    forms: {
      name: 'Full name',
      namePlaceholder: 'Your name',
      email: 'Email address',
      emailPlaceholder: 'you@example.com',
      subject: 'Subject',
      subjectPlaceholder: 'What is this about?',
      message: 'Message',
      messagePlaceholder: 'Tell me about your project or question…',
      projectType: 'Project type',
      projectTypePlaceholder: 'Select a service',
      budget: 'Estimated budget',
      budgetPlaceholder: 'Select a range',
      timeline: 'Desired timeline',
      timelinePlaceholder: 'Select a timeframe',
      referenceUrl: 'Reference URL (optional)',
      referenceUrlPlaceholder: 'https://example.com',
      description: 'Project description',
      descriptionPlaceholder: 'Goals, key pages or features, target audience…',
      submitContact: 'Send message',
      submitBrief: 'Send brief',
      submitting: 'Sending…',
      successTitle: 'Message received',
      successContact: 'Thank you for reaching out. I will reply within 48 business hours.',
      successBrief: 'Your brief has been sent. You will receive a follow-up or written quote within 48 business hours.',
      errorTitle: 'Could not send',
      errorFallback: 'The email server is not configured yet in this environment. You can send your inquiry directly via email below.',
      validationRequired: 'Please complete all required fields.',
      validationEmail: 'Please enter a valid email address.',
      mailtoFallback: 'Open in my email app',
      budgetOptions: [
        'Under €400',
        '€400 – €800',
        '€800 – €1,500',
        '€1,500 – €3,000',
        'Over €3,000',
      ],
      timelineOptions: [
        'Urgent (under 2 weeks)',
        'Within 1 month',
        '1 to 2 months',
        'Flexible',
      ],
    },
    footer: {
      tagline: 'Web administrator and AI developer in Paris. Bespoke platforms, digital guides, and video content.',
      navigationTitle: 'Navigation',
      channelsTitle: 'Socials',
      location: 'Paris, France',
      storeLink: 'Chariow store',
      copyright: '© 2026 Codecontenu. All rights reserved.',
    },
  },
};
