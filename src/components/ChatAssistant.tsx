import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, LoaderCircle, Send, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

type ChatMessage = {
  role: 'user' | 'assistant';
  text: string;
};

type ChatStatus = {
  available?: boolean;
  welcomeMessage?: string;
  suggestedQuestions?: { id: string; label: string }[];
};

const DEFAULT_QUESTIONS = {
  fr: [
    'Combien coûte la création d’un site web ?',
    'Quels sont vos délais de réalisation ?',
    'Comment demander un devis ?',
  ],
  en: [
    'How much does a website cost?',
    'What are your delivery timelines?',
    'How can I request a quote?',
  ],
};

function AssistantMark({ small = false }: { small?: boolean }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden="true"
      className={small ? 'h-7 w-7' : 'h-8 w-8'}
      fill="none"
    >
      <path
        d="M20 4.5c-8.56 0-15.5 6.1-15.5 13.62 0 4.1 2.1 7.77 5.43 10.25L8.7 35l8.13-3.65c1.02.25 2.08.38 3.17.38 8.56 0 15.5-6.1 15.5-13.61S28.56 4.5 20 4.5Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M13.2 21.2c1.3-3.9 3.55-6.15 6.8-6.75-1.2 3.9-3.45 6.15-6.8 6.75Z"
        fill="currentColor"
      />
      <path
        d="M19.8 24.6c.6-3.15 2.35-5.05 5.25-5.7-.55 3.2-2.3 5.1-5.25 5.7Z"
        fill="currentColor"
        opacity=".72"
      />
      <path d="M28.7 7.1v5.2M26.1 9.7h5.2" stroke="#C6A66B" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function ChatAssistant() {
  const { locale } = useLanguage();
  const isFrench = locale === 'fr';
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<ChatStatus | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasCheckedStatus, setHasCheckedStatus] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const copy = {
    button: isFrench ? 'Parler à l’IA' : 'Ask the AI',
    title: isFrench ? 'L’assistant Codecontenu' : 'Codecontenu assistant',
    subtitle: isFrench ? 'Une question sur un projet ? Parlons-en.' : 'Have a question about a project? Let’s talk.',
    placeholder: isFrench ? 'Écrivez votre question…' : 'Type your question…',
    send: isFrench ? 'Envoyer' : 'Send',
    thinking: isFrench ? 'Réflexion en cours…' : 'Thinking…',
    offline: isFrench ? 'L’assistant est momentanément indisponible. Réessayez dans un instant.' : 'The assistant is temporarily unavailable. Please try again shortly.',
    notConfigured: isFrench ? 'L’assistant sera disponible dès que sa clé API sera configurée.' : 'The assistant will be available once its API key is configured.',
    intro: isFrench
      ? 'Bonjour ! Je peux vous renseigner sur les services, les tarifs, les délais et les guides numériques de Codecontenu.'
      : 'Hello! I can help with Codecontenu services, pricing, timelines and digital guides.',
    close: isFrench ? 'Fermer l’assistant' : 'Close assistant',
    online: isFrench ? 'Assistant en ligne' : 'Assistant online',
    prompt: isFrench ? 'Questions fréquentes' : 'Popular questions',
  };

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;

    const loadStatus = async () => {
      try {
        const response = await fetch(`/api/chat?locale=${locale}`, { method: 'GET' });
        if (!response.ok) throw new Error('status');
        const data = (await response.json()) as ChatStatus;
        if (!cancelled) setStatus(data);
      } catch {
        if (!cancelled) setStatus({ available: false });
      } finally {
        if (!cancelled) setHasCheckedStatus(true);
      }
    };

    void loadStatus();
    window.setTimeout(() => inputRef.current?.focus(), 120);
    return () => {
      cancelled = true;
    };
  }, [isOpen, locale]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isLoading]);

  const sendMessage = async (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed || isLoading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: 'user', text: trimmed }];
    setMessages(nextMessages);
    setQuestion('');
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: trimmed,
          locale,
          history: messages.slice(-10),
        }),
      });
      const data = await response.json();

      if (!response.ok || typeof data.answer !== 'string') {
        throw new Error(typeof data.error === 'string' ? data.error : copy.offline);
      }

      setMessages([...nextMessages, { role: 'assistant', text: data.answer }]);
      setStatus((current) => (current ? { ...current, available: true } : current));
    } catch (err) {
      setError(err instanceof Error ? err.message : copy.offline);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage(question);
  };

  const suggestions = status?.suggestedQuestions?.length
    ? status.suggestedQuestions.slice(0, 3).map((item) => item.label)
    : DEFAULT_QUESTIONS[locale];

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls="codecontenu-ai-panel"
        aria-label={isOpen ? copy.close : copy.button}
        className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-50 inline-flex items-center gap-2.5 rounded-full border border-[#C6A66B]/50 bg-[#1F4A3E] px-4 py-3 text-[#F6F2EA] shadow-[0_12px_35px_rgba(19,35,29,0.24)] transition-all duration-200 hover:-translate-y-1 hover:bg-[#17382F] focus-visible:outline-offset-4 dark:border-[#7EB8A6]/40 dark:bg-[#7EB8A6] dark:text-[#131210] dark:hover:bg-[#91C8B7]"
      >
        <span className="relative grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-white/10">
          <AssistantMark small />
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[#1F4A3E] bg-[#C6A66B] dark:border-[#7EB8A6]" />
        </span>
        <span className="pr-1 text-[13px] font-semibold tracking-[0.01em]">{copy.button}</span>
      </button>

      {isOpen && (
        <section
          id="codecontenu-ai-panel"
          role="dialog"
          aria-modal="false"
          aria-label={copy.title}
          className="fixed bottom-[88px] right-4 sm:bottom-[98px] sm:right-7 z-50 flex w-[min(390px,calc(100vw-2rem))] max-h-[min(620px,calc(100dvh-7.5rem))] flex-col overflow-hidden rounded-[18px] border border-[#DDD5C7] bg-[#FAF8F4] text-[#1B1917] shadow-[0_24px_80px_rgba(19,18,16,0.24)] dark:border-[#3A352E] dark:bg-[#1C1A17] dark:text-[#F3EFE6]"
        >
          <header className="flex items-center justify-between gap-3 border-b border-[#DDD5C7] bg-[#F1ECE2] px-4 py-4 dark:border-[#3A352E] dark:bg-[#25221E]">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#1F4A3E] text-[#F6F2EA] dark:bg-[#7EB8A6] dark:text-[#131210]">
                <AssistantMark />
              </span>
              <div className="min-w-0">
                <h2 className="truncate font-serif text-[17px] leading-tight">{copy.title}</h2>
                <p className="mt-1 flex items-center gap-1.5 text-[11px] text-[#5A544B] dark:text-[#B3AB9C]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#6B9B70]" />
                  {status?.available ? copy.online : hasCheckedStatus ? copy.notConfigured : copy.subtitle}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label={copy.close}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[#5A544B] transition-colors hover:bg-[#E7E0D4] hover:text-[#1B1917] dark:text-[#B3AB9C] dark:hover:bg-[#34302A] dark:hover:text-[#F3EFE6]"
            >
              <X className="h-4 w-4" />
            </button>
          </header>

          <div className="min-h-[180px] flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.length === 0 && (
              <div className="rounded-2xl rounded-tl-sm border border-[#DDD5C7] bg-white px-3.5 py-3 text-[13px] leading-relaxed text-[#39352F] dark:border-[#3A352E] dark:bg-[#25221E] dark:text-[#E7E0D4]">
                {status?.welcomeMessage || copy.intro}
              </div>
            )}

            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={message.role === 'user' ? 'flex justify-end' : 'flex justify-start'}
              >
                <p
                  className={
                    message.role === 'user'
                      ? 'max-w-[88%] rounded-2xl rounded-br-sm bg-[#1F4A3E] px-3.5 py-2.5 text-[13px] leading-relaxed text-[#F6F2EA] dark:bg-[#7EB8A6] dark:text-[#131210]'
                      : 'max-w-[92%] rounded-2xl rounded-tl-sm border border-[#DDD5C7] bg-white px-3.5 py-2.5 text-[13px] leading-relaxed text-[#39352F] dark:border-[#3A352E] dark:bg-[#25221E] dark:text-[#E7E0D4]'
                  }
                >
                  {message.text}
                </p>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-2 text-[12px] text-[#5A544B] dark:text-[#B3AB9C]" aria-live="polite">
                <LoaderCircle className="h-4 w-4 animate-spin" />
                {copy.thinking}
              </div>
            )}
            {error && (
              <p role="alert" className="rounded-lg bg-[#F6E8E3] px-3 py-2 text-[12px] leading-relaxed text-[#8A382C] dark:bg-[#492B25] dark:text-[#F2B8A9]">
                {error}
              </p>
            )}
            <div ref={messagesEndRef} />
          </div>

          {messages.length === 0 && (
            <div className="border-t border-[#DDD5C7]/80 px-4 pb-3 pt-3 dark:border-[#3A352E]">
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8A8174] dark:text-[#B3AB9C]">
                {copy.prompt}
              </p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => void sendMessage(suggestion)}
                    disabled={isLoading || (hasCheckedStatus && !status?.available)}
                    className="rounded-full border border-[#CFC6B5] px-3 py-1.5 text-left text-[11px] leading-snug text-[#39352F] transition-colors hover:border-[#1F4A3E] hover:text-[#1F4A3E] disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#4A443B] dark:text-[#E7E0D4] dark:hover:border-[#7EB8A6] dark:hover:text-[#7EB8A6]"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-[#DDD5C7] bg-white p-3 dark:border-[#3A352E] dark:bg-[#201E1A]">
            <input
              ref={inputRef}
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              maxLength={1500}
              placeholder={copy.placeholder}
              aria-label={copy.placeholder}
              className="h-11 min-w-0 flex-1 rounded-full border border-[#DDD5C7] bg-[#FAF8F4] px-4 text-[13px] text-[#1B1917] outline-none transition-colors placeholder:text-[#8A8174] focus:border-[#1F4A3E] dark:border-[#4A443B] dark:bg-[#25221E] dark:text-[#F3EFE6] dark:focus:border-[#7EB8A6]"
            />
            <button
              type="submit"
              disabled={!question.trim() || isLoading}
              aria-label={copy.send}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#1F4A3E] text-[#F6F2EA] transition-colors hover:bg-[#17382F] disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#7EB8A6] dark:text-[#131210] dark:hover:bg-[#91C8B7]"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
          <div className="flex items-center justify-between bg-white px-4 pb-3 text-[10px] text-[#8A8174] dark:bg-[#201E1A] dark:text-[#8E877C]">
            <span>Codecontenu · IA</span>
            <a href="/contact" className="inline-flex items-center gap-1 hover:text-[#1F4A3E] dark:hover:text-[#7EB8A6]">
              {isFrench ? 'Contact' : 'Contact'} <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </section>
      )}
    </>
  );
}
