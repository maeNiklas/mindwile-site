import { useEffect, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { ArrowLeft, ArrowRight, Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CLAY_LEVELS, submitClayTalk } from '@/lib/clay-talk.functions';

const T = {
  sv: { err: 'Något gick fel. Försök igen.', open: 'Prata med oss om Clay', steps: ['E-post', 'Nivå', 'Mål'], email: 'Vad är din e-post?', ph: 'namn@foretag.se', next: 'Fortsätt', level: 'Hur mycket har du jobbat i Clay?', back: 'Tillbaka', goal: 'Vad vill ni åstadkomma?', goalPh: 'Berätta kort om er säljprocess (valfritt)', send: 'Skicka och boka tid', levels: {} as Record<string, string> },
  en: { err: 'Something went wrong. Please try again.', open: 'Talk to us about Clay', steps: ['Email', 'Level', 'Goal'], email: "What's your email?", ph: 'name@company.com', next: 'Continue', level: 'How much have you worked in Clay?', back: 'Back', goal: 'What do you want to achieve?', goalPh: 'Tell us briefly about your sales process (optional)', send: 'Send and book a time', levels: { never: 'Never used', beginner: 'Beginner', intermediate: 'Intermediate', expert: 'Expert' } as Record<string, string> },
};

export function ClayTalkForm({ lang = 'sv' }: { lang?: 'sv' | 'en' }) {
  const t = T[lang];
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const check = () => { if (window.location.hash === '#prata') setRevealed(true); };
    check();
    window.addEventListener('hashchange', check);
    return () => window.removeEventListener('hashchange', check);
  }, []);
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [level, setLevel] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const submit = useServerFn(submitClayTalk);
  const navigate = useNavigate();
  const emailOk = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email.trim());

  async function send() {
    if (!level) return;
    setSending(true);
    setError(null);
    try {
      await submit({ data: { email: email.trim(), level, message } });
      navigate({ to: lang === 'en' ? '/en/book-meeting' : '/boka-mote', search: { email: email.trim() } });
    } catch {
      setError(t.err);
    } finally {
      setSending(false);
    }
  }

  if (!revealed) {
    return (
      <div className="flex items-center lg:min-h-[22rem] lg:justify-end">
        <Button size="lg" onClick={() => setRevealed(true)} className="h-12 rounded-sm bg-card text-card-foreground hover:bg-card/90">{t.open} <ArrowRight /></Button>
      </div>
    );
  }

  const steps = t.steps;
  const field = 'w-full border-0 border-b border-ink-foreground/30 bg-transparent px-0 py-3 text-lg text-ink-foreground placeholder:text-ink-foreground/40 focus:border-ink-foreground focus:outline-none';
  const primary = 'inline-flex h-11 items-center gap-2 rounded-sm bg-ink-foreground px-6 text-sm font-medium text-ink transition hover:bg-ink-foreground/90 disabled:opacity-40';
  const back = 'inline-flex h-11 items-center gap-2 text-sm text-ink-foreground/60 transition hover:text-ink-foreground';

  return (
    <div className="flex items-center lg:min-h-[22rem]">
      <div className="w-full animate-in fade-in slide-in-from-bottom-2 duration-300 border-l border-ink-foreground/20 pl-8">
        <ol className="flex gap-6 font-mono text-[11px] uppercase tracking-wide">
          {steps.map((label, i) => (
            <li key={label} className={`flex items-center gap-2 ${i + 1 === step ? 'text-ink-foreground' : i + 1 < step ? 'text-ink-foreground/60' : 'text-ink-foreground/30'}`}>
              <span className={`flex h-5 w-5 items-center justify-center rounded-full border text-[10px] ${i + 1 <= step ? 'border-ink-foreground' : 'border-ink-foreground/30'}`}>{i + 1 < step ? <Check className="h-3 w-3" /> : i + 1}</span>{label}
            </li>
          ))}
        </ol>

        <div key={step} className="mt-8 animate-in fade-in slide-in-from-right-3 duration-300">
          {step === 1 && (
            <form onSubmit={(e) => { e.preventDefault(); if (emailOk) setStep(2); }}>
              <label htmlFor="clay-email" className="font-serif text-2xl italic">{t.email}</label>
              <input id="clay-email" autoFocus type="email" required maxLength={254} placeholder={t.ph} value={email} onChange={(e) => setEmail(e.target.value)} className={`mt-4 ${field}`} />
              <div className="mt-8"><button type="submit" disabled={!emailOk} className={primary}>{t.next} <ArrowRight className="h-4 w-4" /></button></div>
            </form>
          )}
          {step === 2 && (
            <div>
              <p className="font-serif text-2xl italic">{t.level}</p>
              <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-ink-foreground/20 bg-ink-foreground/20">
                {CLAY_LEVELS.map((l, i) => {
                  const active = level === l.id;
                  return (
                    <button key={l.id} type="button" onClick={() => setLevel(l.id)} className={`flex items-center gap-3 px-4 py-3 text-left text-sm transition ${active ? 'bg-ink-foreground text-ink' : 'bg-ink text-ink-foreground hover:bg-ink-foreground/10'}`}>
                      <span className="flex items-end gap-0.5">{CLAY_LEVELS.map((_, j) => <span key={j} style={{ height: 4 + j * 3 }} className={`w-1 rounded-full ${j <= i ? (active ? 'bg-ink' : 'bg-ink-foreground') : (active ? 'bg-ink/25' : 'bg-ink-foreground/25')}`} />)}</span>
                      {t.levels[l.id] ?? l.label}
                    </button>
                  );
                })}
              </div>
              <div className="mt-8 flex items-center gap-6"><button type="button" disabled={!level} onClick={() => setStep(3)} className={primary}>{t.next} <ArrowRight className="h-4 w-4" /></button><button type="button" onClick={() => setStep(1)} className={back}><ArrowLeft className="h-4 w-4" /> {t.back}</button></div>
            </div>
          )}
          {step === 3 && (
            <div>
              <label htmlFor="clay-msg" className="font-serif text-2xl italic">{t.goal}</label>
              <textarea id="clay-msg" autoFocus value={message} onChange={(e) => setMessage(e.target.value)} maxLength={3000} rows={2} placeholder={t.goalPh} className={`mt-4 resize-none ${field}`} />
              {error && <p className="mt-3 text-sm text-ink-foreground">{error}</p>}
              <div className="mt-8 flex items-center gap-6"><button type="button" disabled={sending} onClick={send} className={primary}>{sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <>{t.send} <ArrowRight className="h-4 w-4" /></>}</button><button type="button" onClick={() => setStep(2)} className={back}><ArrowLeft className="h-4 w-4" /> {t.back}</button></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
