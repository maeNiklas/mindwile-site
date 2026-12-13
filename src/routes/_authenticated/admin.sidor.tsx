import { createFileRoute, Link } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { Copy, ExternalLink, RefreshCw } from 'lucide-react';
import { SiteHeader, SiteFooter } from '@/components/site';
import { Button } from '@/components/ui/button';
import { getPersonalPages } from '@/lib/personal-pages.functions';

const options = queryOptions({ queryKey: ['personal-pages'], queryFn: () => getPersonalPages() });
const date = (v: string) => new Date(v).toLocaleString('sv-SE', { timeZone: 'Europe/Stockholm', dateStyle: 'short', timeStyle: 'short' });
const duration = (s: number) => s < 5 ? 'Kort besök' : s < 60 ? `${s} sek` : `${Math.floor(s / 60)} min ${s % 60} sek`;
const url = (path: string) => `https://mindwile.com${path}`;

export const Route = createFileRoute('/_authenticated/admin/sidor')({
  loader: ({ context }) => context.queryClient.ensureQueryData(options),
  head: () => ({ meta: [
    { title: 'Personliga sidor — Admin | Mindwile' },
    { name: 'description', content: 'Länkar till personliga landningssidor och besök på dem.' },
    { property: 'og:title', content: 'Personliga sidor | Mindwile' },
    { property: 'og:description', content: 'Administration av personliga Mindwile-sidor.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex' },
  ] }),
  errorComponent: () => <div className="p-10"><p role="alert">Kunde inte hämta sidorna.</p></div>,
  notFoundComponent: () => <div className="p-10"><p>Sidan finns inte.</p></div>,
  component: PersonalPagesAdmin,
});

function PersonalPagesAdmin() {
  const { data: pages } = useSuspenseQuery(options);
  const queryClient = useQueryClient();
  const [feedback, setFeedback] = useState('');

  async function copy(path: string) {
    try { await navigator.clipboard.writeText(url(path)); setFeedback('Länken är kopierad.'); }
    catch { setFeedback(`Kopiera länken: ${url(path)}`); }
  }

  return <div className="min-h-screen bg-background text-foreground">
    <SiteHeader admin />
    <main className="mx-auto max-w-5xl px-6 py-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><Link to="/admin" className="text-sm text-muted-foreground hover:text-foreground">← Admin</Link><h1 className="mt-2 font-serif text-4xl">Personliga sidor</h1></div>
        <Button variant="outline" onClick={() => void queryClient.invalidateQueries({ queryKey: options.queryKey })}><RefreshCw aria-hidden />Uppdatera</Button>
      </div>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">Sidor byggda för en enda mottagare. De nås bara via direktlänken. Dina egna besök och automatiska förhandsvisningar räknas inte.</p>
      {feedback && <p role="status" className="mt-5 break-all text-sm">{feedback}</p>}
      {!pages.length && <p className="py-10 text-muted-foreground">Inga personliga sidor ännu.</p>}
      <ul className="mt-8 space-y-8">{pages.map((page) => {
        const visitors = new Set(page.visits.map((v) => v.visitorId)).size;
        const latest = page.visits[0];
        return <li key={page.path} className="rounded-xl border border-border p-6" data-testid="personal-page">
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
            <div className="min-w-0"><h2 className="font-serif text-2xl break-words">{page.company}</h2><p className="text-sm text-muted-foreground">{page.recipient} · Skapad {page.created}</p></div>
            <div className="flex shrink-0 flex-wrap justify-end gap-2">
              <Button variant="outline" size="sm" onClick={() => void copy(page.path)}><Copy aria-hidden />Kopiera länk</Button>
              <Button asChild variant="outline" size="sm"><a href={url(page.path)} target="_blank" rel="noreferrer"><ExternalLink aria-hidden />Öppna</a></Button>
            </div>
          </div>
          <p className="mt-3 break-all font-mono text-sm">{url(page.path)}</p>
          <div className="my-5 grid grid-cols-3 gap-3 border-y border-border py-5">{[['Besök', page.visits.length], ['Besökare', visitors], ['Senaste besök', latest ? date(latest.startedAt) : '—']].map(([label, value]) => <div key={label}><p className="font-serif text-2xl sm:text-3xl">{value}</p><p className="mt-1 text-xs text-muted-foreground">{label}</p></div>)}</div>
          {!page.visits.length ? <p className="text-sm text-muted-foreground">Ingen har besökt sidan ännu.</p> : <ol className="space-y-4">{page.visits.map((visit) => <li key={visit.key} className="border-l border-border pl-4 text-sm">
            <p className="font-medium">{date(visit.startedAt)} · {duration(visit.seconds)}</p>
            <p className="text-muted-foreground break-words">{[visit.network ? `${visit.network}${visit.isOperator ? ' (nätoperatör)' : ''}` : 'Okänt nätverk', visit.city, visit.referrer ? `via ${visit.referrer}` : null].filter(Boolean).join(' · ')}</p>
            {visit.clicks.length > 0 && <p className="mt-1 break-words">Klickade på: {visit.clicks.join(', ')}</p>}
          </li>)}</ol>}
        </li>;
      })}</ul>
      <p className="mt-8 text-xs leading-relaxed text-muted-foreground">Ett besök visar att någon öppnat länken, inte vem. Länken kan ha vidarebefordrats. Tiden räknas mellan första och sista registrerade aktivitet under besöket.</p>
    </main><SiteFooter />
  </div>;
}
