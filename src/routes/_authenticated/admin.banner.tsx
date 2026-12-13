import { createFileRoute } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery, useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useState } from 'react';
import { Save } from 'lucide-react';
import { SiteHeader, SiteFooter } from '@/components/site';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { getAdminBanner, saveBanner } from '@/lib/banner.functions';
import { bannerSchema } from '@/lib/banner-schema';

const bannerOptions = queryOptions({ queryKey: ['admin-banner'], queryFn: () => getAdminBanner() });

export const Route = createFileRoute('/_authenticated/admin/banner')({
  loader: ({ context }) => context.queryClient.ensureQueryData(bannerOptions),
  head: () => ({ meta: [
    { title: 'Bannerinställningar — Admin | Mindwile' },
    { name: 'description', content: 'Hantera Mindwiles banner, text och länk.' },
    { property: 'og:title', content: 'Bannerinställningar | Mindwile' },
    { property: 'og:description', content: 'Administration av Mindwiles sidbanner.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
    { name: 'robots', content: 'noindex' },
  ] }),
  component: BannerAdmin,
});

function BannerAdmin() {
  const { data } = useSuspenseQuery(bannerOptions);
  const [values, setValues] = useState(data);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');
  const save = useServerFn(saveBanner);
  const queryClient = useQueryClient();

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = bannerSchema.safeParse(values);
    if (!parsed.success) { setFeedback(parsed.error.issues[0]?.message ?? 'Kontrollera dina uppgifter.'); return; }
    setSaving(true); setFeedback('');
    try {
      const saved = await save({ data: parsed.data });
      setValues(saved);
      queryClient.setQueryData(['admin-banner'], saved);
      queryClient.setQueryData(['site-banner'], saved);
      setFeedback('Bannerinställningarna är sparade.');
    } catch (error) { setFeedback(error instanceof Error ? error.message : 'Kunde inte spara. Försök igen.'); }
    finally { setSaving(false); }
  }

  return <div className="min-h-screen bg-background text-foreground">
    <SiteHeader admin />
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-serif text-4xl">Banner</h1>
      <form data-hs-do-not-collect="true" onSubmit={submit} className="mt-10 space-y-8">
        <div className="flex items-center justify-between border-y border-border py-5"><Label htmlFor="banner-enabled">Visa bannern</Label><Switch id="banner-enabled" checked={values.enabled} onCheckedChange={enabled => setValues(v => ({ ...v, enabled }))} /></div>
        <div className="space-y-3"><Label htmlFor="banner-text">Text i bannern</Label><Textarea id="banner-text" value={values.text} onChange={event => setValues(v => ({ ...v, text: event.target.value }))} rows={3} maxLength={500} /></div>
        <div className="space-y-3"><Label htmlFor="banner-link">Länka till</Label><Input id="banner-link" value={values.link} onChange={event => setValues(v => ({ ...v, link: event.target.value }))} placeholder="/clay eller https://…" /></div>
        <Button type="submit" disabled={saving}><Save aria-hidden />{saving ? 'Sparar…' : 'Spara'}</Button>
        {feedback && <p role="status" className="text-sm text-foreground">{feedback}</p>}
      </form>
      {values.text && <div className="mt-12"><h2 className="mb-4 font-sans text-sm font-medium">Förhandsvisning</h2><div className="bg-ink text-ink-foreground px-6 py-3 text-center text-sm leading-relaxed break-words">{values.text}</div></div>}
    </main>
    <SiteFooter />
  </div>;
}