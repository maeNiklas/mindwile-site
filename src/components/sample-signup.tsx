import { useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { sampleSchema } from '@/lib/sample-schema';
import { submitSample } from '@/lib/sample.functions';

export function SampleSignup({ lang }: { lang: 'sv' | 'en' }) {
  const en = lang === 'en';
  const submit = useServerFn(submitSample);
  const [values, setValues] = useState({ email: '', website: '' });
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (state === 'sending') return;
    const parsed = sampleSchema.safeParse({ ...values, locale: lang });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = en ? 'Please enter a valid value.' : issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    setState('sending');
    try {
      await submit({ data: parsed.data });
      setState('done');
    } catch { setState('error'); }
  }

  if (state === 'done') return <div role="status" className="mt-10 border-t border-ink-foreground/25 pt-8">
    <Check aria-hidden className="mb-4 h-7 w-7" />
    <h2 className="text-2xl !font-normal">{en ? 'Thank you — your request is saved.' : 'Tack — din anmälan är sparad.'}</h2>
    <p className="mt-3 text-ink-foreground/80">{en ? 'We will review your request and contact you about your company examples.' : 'Vi går igenom din förfrågan och kontaktar dig om dina företagsexempel.'}</p>
  </div>;

  return <form onSubmit={onSubmit} noValidate className="mt-10 border-t border-ink-foreground/25 pt-8">
    <Label htmlFor="sample-email" className="text-ink-foreground">{en ? 'Work email' : 'E-post på jobbet'} *</Label>
    <div className="mt-2 flex max-w-2xl flex-col gap-3 sm:flex-row">
      <Input id="sample-email" name="email" type="email" autoComplete="email" required maxLength={254}
        value={values.email} onChange={event => setValues(current => ({ ...current, email: event.target.value }))}
        aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'sample-email-error' : undefined}
        className="h-12 flex-1 rounded-sm border-ink-foreground/40 bg-ink/30 text-ink-foreground focus-visible:ring-ink-foreground/50" />
      <Button type="submit" size="lg" disabled={state === 'sending'} className="h-12 shrink-0 rounded-sm bg-card px-6 text-card-foreground hover:bg-card/90">
        {state === 'sending' ? <><Loader2 aria-hidden className="animate-spin" />{en ? 'Sending…' : 'Skickar…'}</> : <>{en ? 'Get 10 company examples' : 'Få 10 företagsexempel'}<ArrowRight aria-hidden /></>}
      </Button>
    </div>
    {errors.email && <p id="sample-email-error" role="alert" className="mt-2 text-sm text-ink-foreground">{errors.email}</p>}
    <div hidden aria-hidden><label htmlFor="sample-website">Website</label><input id="sample-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={event => setValues(current => ({ ...current, website: event.target.value }))} /></div>
    <div className="mt-4">
      <p className="max-w-xl text-xs leading-relaxed text-ink-foreground/75">{en ? 'We use your details to handle your request and contact you about the examples.' : 'Vi använder dina uppgifter för att hantera din förfrågan och kontakta dig om exemplen.'}</p>
    </div>
    {state === 'error' && <p role="alert" className="mt-4 text-sm">{en ? 'Your request could not be saved. Please try again.' : 'Din anmälan kunde inte sparas. Försök igen.'}</p>}
  </form>;
}