import { useState } from 'react';
import { ArrowUpRight, Check, Copy, MessageCircle } from 'lucide-react';
import { SocialIcon } from '../components/BrandIcons';
import { ContactForm } from '../components/ContactForm';
import { SectionHeading } from '../components/SectionHeading';
import { useLanguage } from '../contexts/LanguageContext';
import { buildWhatsAppUrl, CONTACT_EMAIL, SOCIALS } from '../data/socials';

export function ContactPage() {
  const { locale, t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const waUrl = buildWhatsAppUrl(
    locale === 'fr'
      ? 'Bonjour Codecontenu, je souhaite vous contacter au sujet d’un projet.'
      : 'Hello Codecontenu, I would like to get in touch about a project.'
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const input = document.createElement('textarea');
      input.value = CONTACT_EMAIL;
      input.setAttribute('readonly', '');
      input.style.position = 'absolute';
      input.style.left = '-9999px';
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 sm:pt-16 lg:pt-20 pb-8">
      <div className="pb-10 border-b border-[#DDD5C7] dark:border-[#2E2A25]">
        <p className="text-[13px] text-[#5A544B] dark:text-[#B3AB9C] mb-4">
          {t.contact.eyebrow}
        </p>
        <SectionHeading
          as="h1"
          prefix={t.contact.titlePrefix}
          italicWord={t.contact.titleItalic}
          subtitle={t.contact.intro}
        />
      </div>

      <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-5 space-y-8">
          <dl className="divide-y divide-[#DDD5C7] dark:divide-[#2E2A25] border-b border-[#DDD5C7] dark:border-[#2E2A25]">
            <div className="pb-5">
              <dt className="text-[12px] text-[#5A544B] dark:text-[#B3AB9C] mb-1.5">
                {t.contact.directEmail}
              </dt>
              <dd className="space-y-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-serif text-[22px] text-[#1F4A3E] dark:text-[#7EB8A6] editorial-underline break-all inline-block"
                >
                  {CONTACT_EMAIL}
                </a>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/wa btn-press inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-[13.5px] font-medium text-[#F6F2EA] dark:text-[#131210] bg-[#1F4A3E] dark:bg-[#7EB8A6] hover:bg-[#17382F] dark:hover:bg-[#91C8B7] rounded-sm transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 transition-transform duration-200 group-hover/wa:scale-110" aria-hidden="true" />
                    <span>
                      {locale === 'fr' ? 'Discuter sur WhatsApp' : 'Chat on WhatsApp'}
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-live="polite"
                    className="btn-press inline-flex items-center gap-1.5 min-h-[42px] px-3.5 py-2 text-[13px] font-medium text-[#1B1917] dark:text-[#F3EFE6] border border-[#DDD5C7] dark:border-[#2E2A25] hover:border-[#1F4A3E] dark:hover:border-[#7EB8A6] bg-[#FAF8F4] dark:bg-[#1C1A17] rounded-sm transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1F4A3E] dark:text-[#7EB8A6]" aria-hidden="true" />
                        <span className="text-[#1F4A3E] dark:text-[#7EB8A6]">
                          {locale === 'fr' ? 'Copié' : 'Copied'}
                        </span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#5A544B] dark:text-[#B3AB9C]" aria-hidden="true" />
                        <span>{locale === 'fr' ? 'Copier l’e-mail' : 'Copy email'}</span>
                      </>
                    )}
                  </button>
                </div>
              </dd>
            </div>

            <div className="py-5">
              <dt className="text-[12px] text-[#5A544B] dark:text-[#B3AB9C] mb-1.5">
                {t.contact.locationLabel}
              </dt>
              <dd className="text-[16px] font-medium text-[#1B1917] dark:text-[#F3EFE6]">
                {t.contact.locationValue}
              </dd>
            </div>

            <div className="py-5">
              <dt className="text-[12px] text-[#5A544B] dark:text-[#B3AB9C] mb-1.5">
                {t.contact.languagesLabel}
              </dt>
              <dd className="text-[16px] font-medium text-[#1B1917] dark:text-[#F3EFE6]">
                {t.contact.languagesValue}
              </dd>
            </div>
          </dl>

          <div>
            <h2 className="text-[12px] text-[#5A544B] dark:text-[#B3AB9C] mb-3">
              {t.contact.channelsLabel}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/soc editorial-lift inline-flex items-center justify-between gap-2 min-h-[44px] px-4 border border-[#DDD5C7] dark:border-[#2E2A25] bg-[#FAF8F4] dark:bg-[#1C1A17] text-[13.5px] font-medium text-[#1B1917] dark:text-[#F3EFE6] hover:border-[#1F4A3E] dark:hover:border-[#7EB8A6] rounded-sm"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <SocialIcon id={social.id} className="w-4 h-4" />
                    <span>{social.name}</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#5A544B] dark:text-[#B3AB9C] transition-transform duration-200 group-hover/soc:translate-x-0.5 group-hover/soc:-translate-y-0.5 group-hover/soc:text-[#1F4A3E] dark:group-hover/soc:text-[#7EB8A6]" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <p className="text-[13px] leading-relaxed text-[#5A544B] dark:text-[#B3AB9C]">
            {t.contact.privacyNote}
          </p>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
