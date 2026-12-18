import type { SocialChannel } from '../types';

export const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'contact@codecontenu.fr';

// Format international sans "+" ni espaces (ex: "33612345678"). Laisser vide si non configuré.
export const WHATSAPP_NUMBER = (import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/[^\d]/g, '');

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  if (WHATSAPP_NUMBER) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export const SOCIALS: SocialChannel[] = [
  {
    id: 'tiktok',
    name: 'TikTok',
    handle: '@codecontenu6',
    url: 'https://www.tiktok.com/@codecontenu6',
    description: {
      fr: 'Démonstrations courtes de vibe coding, présentations rapides de mes plateformes et astuces concrètes.',
      en: 'Short vibe coding demos, quick platform walkthroughs, and practical web building tips.',
    },
    contentFocus: {
      fr: 'Vidéos courtes',
      en: 'Short-form video',
    },
  },
  {
    id: 'instagram',
    name: 'Instagram',
    handle: '@codecontenu',
    url: 'https://www.instagram.com/codecontenu',
    description: {
      fr: 'Coulisses de création, extraits de guides numériques et annonces de nouveaux lancements.',
      en: 'Behind-the-scenes builds, excerpts from digital guides, and new project announcements.',
    },
    contentFocus: {
      fr: 'Reels & carrousels',
      en: 'Reels & carousels',
    },
  },
  {
    id: 'youtube',
    name: 'YouTube',
    handle: '@codecontenu2',
    url: 'https://youtube.com/@codecontenu2',
    description: {
      fr: 'Tutoriels détaillés, présentations de projets et méthodes pour créer des outils web avec l’IA.',
      en: 'In-depth tutorials, project breakdowns, and workflows for building web tools with AI.',
    },
    contentFocus: {
      fr: 'Tutoriels & démos',
      en: 'Tutorials & demos',
    },
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'IAFPLATEFORMS',
    url: 'https://www.facebook.com/IAFPLATEFORMS',
    description: {
      fr: 'Veille sur les plateformes web et l’IA, partages de ressources et échanges avec la communauté.',
      en: 'Updates on web platforms and AI, shared digital resources, and community discussions.',
    },
    contentFocus: {
      fr: 'Communauté & veille',
      en: 'Community & updates',
    },
  },
];
