import { useEffect, useState } from 'react';
import { Check, AlertCircle, Send, Mail } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { SERVICES } from '../data/services';
import { CONTACT_EMAIL } from '../data/socials';

interface BriefFormProps {
  preselectedServiceId?: string;
}

export function BriefForm({ preselectedServiceId }: BriefFormProps) {
  const { locale, t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(preselectedServiceId || SERVICES[0].id);
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [referenceUrl, setReferenceUrl] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [showMailtoFallback, setShowMailtoFallback] = useState(false);

  useEffect(() => {
    if (preselectedServiceId) {
      setProjectType(preselectedServiceId);
    }
  }, [preselectedServiceId]);

  const selectedService = SERVICES.find((s) => s.id === projectType);
  const projectLabel = selectedService ? selectedService.title[locale] : projectType;

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Brief — ${projectLabel} (${name || 'Nouveau projet'})`
  )}&body=${encodeURIComponent(
    `Nom : ${name}\nEmail : ${email}\nType de projet : ${projectLabel}\nBudget : ${budget}\nDélai : ${timeline}\nRéférence : ${referenceUrl}\n\nDescription :\n${description}`
  )}`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');
    setShowMailtoFallback(false);

    if (!name.trim() || !email.trim() || !description.trim()) {
      setStatus('error');
      setErrorMessage(t.forms.validationRequired);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error');
      setErrorMessage(t.forms.validationEmail);
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch('/api/brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          projectType: projectLabel,
          budget,
          timeline,
          referenceUrl: referenceUrl.trim(),
          description: description.trim(),
          locale,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setStatus('error');
        setShowMailtoFallback(Boolean(data?.fallbackMailto) || response.status === 503);
        setErrorMessage(data?.error || t.forms.errorFallback);
        return;
      }

      setStatus('success');
      setName('');
      setEmail('');
      setBudget('');
      setTimeline('');
      setReferenceUrl('');
      setDescription('');
    } catch {
      setStatus('error');
      setShowMailtoFallback(true);
      setErrorMessage(t.forms.errorFallback);
    }
  };

  const fieldClass =
    'w-full min-h-[44px] px-3.5 py-2.5 text-[14.5px] bg-[#FAF8F4] dark:bg-[#131210] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-sm text-[#1B1917] dark:text-[#F3EFE6] placeholder:text-[#5A544B]/65 dark:placeholder:text-[#B3AB9C]/60 focus:border-[#1F4A3E] dark:focus:border-[#7EB8A6] focus:outline-none transition-colors';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#FAF8F4] dark:bg-[#1C1A17] border border-[#DDD5C7] dark:border-[#2E2A25] rounded-sm p-6 sm:p-8 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="brief-name" className="block text-[13px] font-medium text-[#1B1917] dark:text-[#F3EFE6] mb-1.5">
            {t.forms.name} <span className="text-[#1F4A3E] dark:text-[#7EB8A6]">*</span>
          </label>
          <input
            id="brief-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.forms.namePlaceholder}
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="brief-email" className="block text-[13px] font-medium text-[#1B1917] dark:text-[#F3EFE6] mb-1.5">
            {t.forms.email} <span className="text-[#1F4A3E] dark:text-[#7EB8A6]">*</span>
          </label>
          <input
            id="brief-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.forms.emailPlaceholder}
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="brief-type" className="block text-[13px] font-medium text-[#1B1917] dark:text-[#F3EFE6] mb-1.5">
            {t.forms.projectType}
          </label>
          <select
            id="brief-type"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className={fieldClass}
          >
            {SERVICES.map((service) => (
              <option key={service.id} value={service.id}>
                {service.title[locale]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="brief-budget" className="block text-[13px] font-medium text-[#1B1917] dark:text-[#F3EFE6] mb-1.5">
            {t.forms.budget}
          </label>
          <select
            id="brief-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={fieldClass}
          >
            <option value="">{t.forms.budgetPlaceholder}</option>
            {t.forms.budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="brief-timeline" className="block text-[13px] font-medium text-[#1B1917] dark:text-[#F3EFE6] mb-1.5">
            {t.forms.timeline}
          </label>
          <select
            id="brief-timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className={fieldClass}
          >
            <option value="">{t.forms.timelinePlaceholder}</option>
            {t.forms.timelineOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="brief-reference" className="block text-[13px] font-medium text-[#1B1917] dark:text-[#F3EFE6] mb-1.5">
            {t.forms.referenceUrl}
          </label>
          <input
            id="brief-reference"
            type="url"
            value={referenceUrl}
            onChange={(e) => setReferenceUrl(e.target.value)}
            placeholder={t.forms.referenceUrlPlaceholder}
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="brief-description" className="block text-[13px] font-medium text-[#1B1917] dark:text-[#F3EFE6] mb-1.5">
          {t.forms.description} <span className="text-[#1F4A3E] dark:text-[#7EB8A6]">*</span>
        </label>
        <textarea
          id="brief-description"
          required
          rows={5}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder={t.forms.descriptionPlaceholder}
          className={fieldClass}
        />
      </div>

      {status === 'success' && (
        <div
          role="status"
          className="flex items-start gap-3 p-4 border border-[#1F4A3E]/35 dark:border-[#7EB8A6]/40 bg-[#1F4A3E]/8 dark:bg-[#7EB8A6]/10 rounded-sm text-[14px] text-[#1B1917] dark:text-[#F3EFE6]"
        >
          <Check className="w-4 h-4 mt-0.5 text-[#1F4A3E] dark:text-[#7EB8A6] shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold">{t.forms.successTitle}</p>
            <p className="mt-0.5 text-[#5A544B] dark:text-[#B3AB9C]">{t.forms.successBrief}</p>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-3 p-4 border border-[#9B3B2E]/35 bg-[#9B3B2E]/8 dark:border-[#E07A6B]/40 dark:bg-[#E07A6B]/10 rounded-sm text-[14px] text-[#1B1917] dark:text-[#F3EFE6]"
        >
          <AlertCircle className="w-4 h-4 mt-0.5 text-[#9B3B2E] dark:text-[#E07A6B] shrink-0" aria-hidden="true" />
          <div className="space-y-2">
            <p className="font-semibold">{t.forms.errorTitle}</p>
            <p className="text-[#5A544B] dark:text-[#B3AB9C]">{errorMessage}</p>
            {showMailtoFallback && (
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1F4A3E] dark:text-[#7EB8A6] editorial-underline"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.forms.mailtoFallback}</span>
              </a>
            )}
          </div>
        </div>
      )}

      <div className="pt-2">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-2.5 text-[14px] font-medium text-[#F6F2EA] dark:text-[#131210] bg-[#1F4A3E] dark:bg-[#7EB8A6] hover:bg-[#17382F] dark:hover:bg-[#91C8B7] disabled:opacity-60 rounded-sm transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>{status === 'submitting' ? t.forms.submitting : t.forms.submitBrief}</span>
        </button>
      </div>
    </form>
  );
}
