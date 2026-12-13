import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { useServerFn } from '@tanstack/react-start';
import { ArrowLeft, ArrowRight, Check, Loader2 } from 'lucide-react';
import { SiteFooter, SiteHeader } from '@/components/site';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { gtmEngineerSchema, type GtmEngineerKind } from '@/lib/gtm-engineer-schema';
import { submitGtmEngineer } from '@/lib/gtm-engineer.functions';

const copy = {
  sv: {
    back: 'Tillbaka till GTM Engineers', backTo: '/gtm-engineers',
    required: 'obligatoriskt', firstName: 'Förnamn', lastName: 'Efternamn', email: 'E-post', phone: 'Telefon', linkedinUrl: 'LinkedIn-URL',
    send: 'Skicka', sending: 'Skickar…', error: 'Formuläret kunde inte skickas. Försök igen.', invalid: '',
    privacy: 'Vi använder dina uppgifter för att hantera din förfrågan och kontakta dig.',
    company: {
      eyebrow: 'För bolag', title: 'Hyr en GTM Engineer',
      lead: 'Berätta kort om er och vad ni behöver hjälp med, så återkommer vi med ett förslag på upplägg och konsult.',
      companyLabel: 'Bolag', jobLabel: 'Din roll',
      messageLabel: 'Vad behöver ni hjälp med?', messageHint: 'T.ex. verktyg ni använder, omfattning (heltid, deltid, projekt) och när ni vill starta.',
      doneTitle: 'Tack — vi har fått er förfrågan.', doneBody: 'Vi hör av oss inom kort för ett första samtal.',
    },
    consultant: {
      eyebrow: 'För konsulter', title: 'Bli GTM Engineer-konsult',
      lead: 'Berätta om din bakgrund och vilka uppdrag du är intresserad av, så hör vi av oss för en första intro.',
      companyLabel: 'Nuvarande arbetsgivare', jobLabel: 'Nuvarande roll',
      messageLabel: 'Berätta om dig', messageHint: 'T.ex. erfarenhet av Clay, CRM, data eller AI och om du är frilansare eller vill bli anställd.',
      doneTitle: 'Tack — din intresseanmälan är skickad.', doneBody: 'Vi hör av oss för att boka en första intro.',
    },
  },
  en: {
    back: 'Back to GTM Engineers', backTo: '/en/gtm-engineers',
    required: 'required', firstName: 'First name', lastName: 'Last name', email: 'Email', phone: 'Phone', linkedinUrl: 'LinkedIn URL',
    send: 'Send', sending: 'Sending…', error: 'The form could not be sent. Please try again.', invalid: 'Please fill in this field correctly.',
    privacy: 'We use your details to handle your request and contact you.',
    company: {
      eyebrow: 'For companies', title: 'Hire a GTM Engineer',
      lead: 'Tell us briefly about your company and what you need help with, and we will come back with a proposed setup and consultant.',
      companyLabel: 'Company', jobLabel: 'Your role',
      messageLabel: 'What do you need help with?', messageHint: 'E.g. tools you use, scope (full-time, part-time, project) and when you want to start.',
      doneTitle: 'Thank you — we have received your request.', doneBody: 'We will be in touch shortly for a first conversation.',
    },
    consultant: {
      eyebrow: 'For consultants', title: 'Become a GTM Engineer consultant',
      lead: 'Tell us about your background and the assignments you are interested in, and we will get in touch for a first intro.',
      companyLabel: 'Current employer', jobLabel: 'Current role',
      messageLabel: 'Tell us about yourself', messageHint: 'E.g. experience with Clay, CRM, data or AI, and whether you freelance or want to be employed.',
      doneTitle: 'Thank you — your interest has been sent.', doneBody: 'We will be in touch to book a first intro.',
    },
  },
} as const;

const empty = { firstName: '', lastName: '', email: '', phone: '', company: '', jobTitle: '', linkedinUrl: '', message: '', website: '' };
type Field = keyof typeof empty;

export function GtmEngineerFormPage({ kind, lang = 'sv' }: { kind: GtmEngineerKind; lang?: 'sv' | 'en' }) {
  const base = copy[lang];
  const t = base[kind];
  const submit = useServerFn(submitGtmEngineer);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (state === 'sending') return;
    const parsed = gtmEngineerSchema.safeParse({ ...values, kind, locale: lang });
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) next[issue.path[0] as Field] = base.invalid || issue.message;
      setErrors(next);
      return;
    }
    setErrors({});
    setState('sending');
    try { await submit({ data: parsed.data }); setState('done'); } catch { setState('error'); }
  }

  const field = (name: Field, label: string, opts: { required?: boolean; type?: string; auto?: string; max: number }) => (
    <div>
      <Label htmlFor={`gtm-${name}`}>{label}{opts.required ? <span aria-label={base.required}> *</span> : null}</Label>
      <Input id={`gtm-${name}`} name={name} type={opts.type ?? 'text'} autoComplete={opts.auto} maxLength={opts.max} required={opts.required}
        value={values[name]} onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
        aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `gtm-${name}-error` : undefined} className="mt-2 h-11" />
      {errors[name] && <p id={`gtm-${name}-error`} role="alert" className="mt-1 text-sm text-destructive">{errors[name]}</p>}
    </div>
  );

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader lang={lang} overlay />
      <main lang={lang} className="!mt-0 flex-1">
        <section className="!mt-0 relative overflow-hidden bg-ink pb-16 pt-36 text-ink-foreground md:pt-44" aria-labelledby="gtm-form-title">
          <div aria-hidden="true" className="sample-hero-lines absolute inset-0 opacity-40" />
          <div className="relative mx-auto max-w-3xl px-6">
            <Link to={base.backTo} className="inline-flex items-center gap-2 text-sm text-ink-foreground/80 hover:text-ink-foreground"><ArrowLeft aria-hidden className="h-4 w-4" />{base.back}</Link>
            <p className="eyebrow mt-8 !text-ink-foreground/80">{t.eyebrow}</p>
            <h1 id="gtm-form-title" className="mt-4 text-4xl md:text-5xl">{t.title}</h1>
            <p className="mt-6 max-w-2xl text-lg text-ink-foreground/80">{t.lead}</p>
          </div>
        </section>
        <section className="py-16 md:py-20">
          <div className="mx-auto max-w-3xl px-6">
            {state === 'done' ? (
              <div role="status" className="rounded-lg border border-border p-8">
                <Check aria-hidden className="mb-4 h-7 w-7 text-primary" />
                <h2 className="text-2xl">{t.doneTitle}</h2>
                <p className="mt-3 text-muted-foreground">{t.doneBody}</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate data-hs-do-not-collect="true" className="grid gap-6">
                <div className="grid gap-6 sm:grid-cols-2">
                  {field('firstName', base.firstName, { required: true, auto: 'given-name', max: 80 })}
                  {field('lastName', base.lastName, { required: true, auto: 'family-name', max: 80 })}
                  {field('email', base.email, { required: true, type: 'email', auto: 'email', max: 254 })}
                  {field('phone', base.phone, { type: 'tel', auto: 'tel', max: 40 })}
                  {field('company', t.companyLabel, { required: kind === 'company', auto: 'organization', max: 120 })}
                  {field('jobTitle', t.jobLabel, { auto: 'organization-title', max: 120 })}
                </div>
                {field('linkedinUrl', base.linkedinUrl, { type: 'url', max: 500 })}
                <div>
                  <Label htmlFor="gtm-message">{t.messageLabel}<span aria-label={base.required}> *</span></Label>
                  <p id="gtm-message-hint" className="mt-1 text-sm text-muted-foreground">{t.messageHint}</p>
                  <Textarea id="gtm-message" name="message" required maxLength={2000} rows={6} value={values.message}
                    onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                    aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'gtm-message-hint gtm-message-error' : 'gtm-message-hint'} className="mt-2" />
                  {errors.message && <p id="gtm-message-error" role="alert" className="mt-1 text-sm text-destructive">{errors.message}</p>}
                </div>
                <div hidden aria-hidden><label htmlFor="gtm-website">Website</label><input id="gtm-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))} /></div>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <Button type="submit" size="lg" disabled={state === 'sending'} className="h-12 px-6">
                    {state === 'sending' ? <><Loader2 aria-hidden className="animate-spin" />{base.sending}</> : <>{base.send}<ArrowRight aria-hidden /></>}
                  </Button>
                  <p className="text-xs text-muted-foreground">{base.privacy}</p>
                </div>
                {state === 'error' && <p role="alert" className="text-sm text-destructive">{base.error}</p>}
              </form>
            )}
          </div>
        </section>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
