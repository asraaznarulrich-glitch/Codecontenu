import { useState } from 'react';
import { AlertCircle, Check, Mail, Send } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { CONTACT_EMAIL } from '../data/socials';

export function ContactForm() {
  const { locale, t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [showMailtoFallback, setShowMailtoFallback] = useState(false);

  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject || `Contact Codecontenu — ${name || ''}`
  )}&body=${encodeURIComponent(`Nom : ${name}\nEmail : ${email}\n\n${message}`)}`;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');
    setShowMailtoFallback(false);

    if (!name.trim() || !email.trim() || !message.trim()) {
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
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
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
      setSubject('');
      setMessage('');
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
          <label htmlFor="contact-name" className="block text-[13px] font-medium text-[#1B1917] dark:text-[#F3EFE6] mb-1.5">
            {t.forms.name} <span className="text-[#1F4A3E] dark:text-[#7EB8A6]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.forms.namePlaceholder}
            className={fieldClass}
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-[13px] font-medium text-[#1B1917] dark:text-[#F3EFE6] mb-1.5">
            {t.forms.email} <span className="text-[#1F4A3E] dark:text-[#7EB8A6]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.forms.emailPlaceholder}
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-[13px] font-medium text-[#1B1917] dark:text-[#F3EFE6] mb-1.5">
          {t.forms.subject}
        </label>
        <input
          id="contact-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder={t.forms.subjectPlaceholder}
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-[13px] font-medium text-[#1B1917] dark:text-[#F3EFE6] mb-1.5">
          {t.forms.message} <span className="text-[#1F4A3E] dark:text-[#7EB8A6]">*</span>
        </label>
        <textarea
          id="contact-message"
          required
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t.forms.messagePlaceholder}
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
            <p className="mt-0.5 text-[#5A544B] dark:text-[#B3AB9C]">{t.forms.successContact}</p>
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
          <span>{status === 'submitting' ? t.forms.submitting : t.forms.submitContact}</span>
        </button>
      </div>
    </form>
  );
}
