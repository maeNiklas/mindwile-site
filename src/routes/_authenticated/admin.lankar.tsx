import { createFileRoute } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery, useQuery, useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useState } from 'react';
import { Copy, Link2, RefreshCw, Activity } from 'lucide-react';
import { SiteHeader, SiteFooter } from '@/components/site';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { createPersonalLink, listPersonalLinks, getPersonalLinkVisits, setPersonalLinkEnabled } from '@/lib/personal-links.functions';
import { personalLinkPages } from '@/lib/personal-link-schema';
import { classifyVisitor } from '@/lib/visitor-statistics';

const options = queryOptions({ queryKey: ['personal-links'], queryFn: () => listPersonalLinks() });
const date = (v: string | null) => v ? new Date(v).toLocaleString('sv-SE', { timeZone: 'Europe/Stockholm' }) : '—';

export const Route = createFileRoute('/_authenticated/admin/lankar')({
  loader: ({ context }) => context.queryClient.ensureQueryData(options),
  head: () => ({ meta: [
    { title: 'Personliga länkar — Admin | Mindwile' },
    { name: 'description', content: 'Hantera personliga länkar och besök hos Mindwile.' },
    { property: 'og:title', content: 'Personliga länkar | Mindwile' },
    { property: 'og:description', content: 'Administration av personliga Mindwile-länkar.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary' }, { name: 'robots', content: 'noindex' },
  ] }),
  component: PersonalLinksAdmin,
});

function PersonalLinksAdmin() {
  const { data: links } = useSuspenseQuery(options);
  const queryClient = useQueryClient();
  const create = useServerFn(createPersonalLink);
  const toggle = useServerFn(setPersonalLinkEnabled);
  const visits = useServerFn(getPersonalLinkVisits);
  const [selected, setSelected] = useState<string | null>(null);
  const [values, setValues] = useState({ person_name: '', email: '', company: '', destination: '/' });
  const [feedback, setFeedback] = useState('');
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState('');
  const visitsQ = useQuery({ queryKey: ['personal-link-visits', selected], queryFn: () => visits({ data: { id: selected ?? '' } }), enabled: !!selected });
  const chosen = links.find(l => l.id === selected);
  const groups = new Map<string, NonNullable<typeof visitsQ.data>>();
  for (const e of visitsQ.data ?? []) { const group = groups.get(e.visitor_id) ?? []; group.push(e); groups.set(e.visitor_id, group); }
  const realGroups = [...groups.values()].filter(g => classifyVisitor(g).kind === 'human');
  const fields = [ ['person_name', 'Person', 'Namn'], ['email', 'E-post (valfritt)', 'namn@företag.se'], ['company', 'Företag (valfritt)', 'Företagsnamn'] ] as const;

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setFeedback('');
    try { const link = await create({ data: values }); await queryClient.invalidateQueries({ queryKey: options.queryKey }); setSelected(link.id); setValues({ person_name: '', email: '', company: '', destination: '/' }); setFeedback('Länken är skapad.'); }
    catch { setFeedback('Kunde inte skapa länken. Ange namn, giltig e-post och en publik sida på mindwile.com eller https://presentation.mindwile.app.'); }
    finally { setBusy(false); }
  }
  async function copy(token: string) {
    try { await navigator.clipboard.writeText(`https://mindwile.com/l/${token}`); setFeedback('Länken är kopierad.'); }
    catch { setFeedback(`Kopiera länken: https://mindwile.com/l/${token}`); }
  }
  async function change(id: string, enabled: boolean) {
    setBusy(true);
    try { await toggle({ data: { id, enabled } }); await queryClient.invalidateQueries({ queryKey: options.queryKey }); }
    catch { setFeedback('Kunde inte ändra länken.'); }
    finally { setBusy(false); }
  }
  return <div className="min-h-screen bg-background text-foreground">
    <SiteHeader admin />
    <main className="mx-auto max-w-6xl px-6 py-14">
      <div className="flex flex-wrap items-center justify-between gap-4"><h1 className="font-serif text-4xl">Personliga länkar</h1><Button variant="outline" onClick={() => { void queryClient.invalidateQueries({ queryKey: options.queryKey }); void visitsQ.refetch(); }}><RefreshCw aria-hidden />Uppdatera</Button></div>
      <form data-hs-do-not-collect="true" onSubmit={submit} className="my-8 grid gap-5 border-y border-border py-7 sm:grid-cols-2">
        {fields.map(([key, title, placeholder]) => <div key={key} className="space-y-2"><Label htmlFor={key}>{title}</Label><Input id={key} type={key === 'email' ? 'email' : 'text'} required={key === 'person_name'} maxLength={key === 'email' ? 254 : 150} placeholder={placeholder} value={values[key]} onChange={e => setValues(v => ({ ...v, [key]: e.target.value }))} /></div>)}
        <div className="space-y-2"><Label htmlFor="destination">Målsida</Label><select id="destination" required className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm" value={values.destination} onChange={e => setValues(v => ({ ...v, destination: e.target.value }))}>{personalLinkPages.map(p => <option key={p.value} value={p.value}>{p.label} — {p.value}</option>)}</select></div>
        <div className="sm:col-span-2"><Button type="submit" disabled={busy}><Link2 aria-hidden />{busy ? 'Sparar…' : 'Skapa personlig länk'}</Button></div>
      </form>
      {feedback && <p role="status" className="mb-5 break-all text-sm">{feedback}</p>}
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
        <section className="min-w-0"><h2 className="mb-4 font-serif text-2xl">Länkar <span className="text-muted-foreground">({links.length})</span></h2><Input aria-label="Sök person eller företag" placeholder="Sök person eller företag" value={filter} onChange={e => setFilter(e.target.value)} />
          {!links.length && <p className="py-8 text-muted-foreground">Inga personliga länkar ännu.</p>}
          <ul className="mt-4 divide-y divide-border">{links.filter(l => `${l.person_name} ${l.company ?? ''} ${l.email ?? ''}`.toLowerCase().includes(filter.toLowerCase())).map(l => <li key={l.id} className="py-5">
            <div className="flex items-start justify-between gap-4"><div className="min-w-0"><div className="flex items-center gap-1"><h3 className="font-sans font-semibold break-words">{l.person_name}</h3></div><p className="text-sm text-muted-foreground break-words">{[l.company, l.email].filter(Boolean).join(' · ')}</p></div><Switch aria-label={`Aktiv länk för ${l.person_name}`} checked={l.enabled} disabled={busy} onCheckedChange={v => void change(l.id, v)} /></div>
            <p className="mt-2 break-all text-sm">{l.destination}</p><p className="mt-2 text-xs text-muted-foreground">{l.redirect_count} länköppningar · Senast {date(l.last_redirect_at)}</p>
            <div className="mt-3 flex flex-wrap gap-2"><Button variant="outline" size="sm" disabled={!l.enabled} onClick={() => void copy(l.token)}><Copy aria-hidden />Kopiera länk</Button><Button variant={selected === l.id ? 'default' : 'outline'} size="sm" onClick={() => setSelected(l.id)}><Activity aria-hidden />Visa besök</Button></div>
          </li>)}</ul>
        </section>
        <section className="min-w-0 lg:border-l lg:border-border lg:pl-8">
          <div className="flex items-center gap-1"><h2 className="font-serif text-2xl">{chosen ? `Besök — ${chosen.person_name}` : 'Besök'}</h2></div>
          {!chosen ? <p className="mt-5 text-muted-foreground">Ingen person vald.</p> : <>
            <div className="my-5 grid grid-cols-3 gap-3 border-y border-border py-5">{[['Länköppningar', chosen.redirect_count], ['Riktiga besökare', realGroups.length], ['Sidvisningar', realGroups.flat().filter(e => e.event_type === 'pageview').length]].map(([label, value]) => <div key={label}><p className="font-serif text-3xl">{value}</p><p className="mt-1 text-xs text-muted-foreground">{label}</p></div>)}</div>
            <p className="text-xs leading-relaxed text-muted-foreground">Länköppningar kan inkludera automatiska förhandsvisningar. Fortsatta besök kopplas i samma webbläsare efter godkänd personalisering. En vidarebefordrad länk kan användas av någon annan och bekräftar inte personens identitet.</p>
            {visitsQ.isPending ? <p className="py-6">Laddar besök…</p> : visitsQ.error ? <p role="alert" className="py-6">Kunde inte hämta besöken.</p> : !groups.size ? <p className="py-6 text-muted-foreground">Inga kopplade besök ännu.</p> : [...groups.entries()].map(([visitorId, events], i) => {
              const classification = classifyVisitor(events);
              const sessions = new Map<string, typeof events>();
              for (const e of events) { const session = sessions.get(e.session_id) ?? []; session.push(e); sessions.set(e.session_id, session); }
              return <div key={visitorId} className={'mt-6 border-t border-border pt-5 ' + (classification.kind === 'admin' ? 'text-muted-foreground' : '')}>
                <h3 className="font-sans text-sm font-semibold">Webbläsare {i + 1} · {classification.kind === 'human' ? 'Riktigt besök' : classification.kind === 'admin' ? 'Du själv' : 'Sannolik bot'}</h3>
                {[...sessions.entries()].map(([id, session], n) => <div key={id} className="mt-4"><h4 className="text-xs font-medium text-muted-foreground">Besök {n + 1} · {date(session[0]?.created_at ?? null)}</h4><ol className="mt-2 space-y-3">{session.map(e => <li key={e.id} className="border-l border-border pl-3 text-sm"><span className="text-xs text-muted-foreground">{date(e.created_at)} · {e.event_type === 'pageview' ? 'Sida' : e.event_type === 'click' ? 'Klick' : 'Formulär'}</span><p className="break-all">{e.path}</p>{e.event_type !== 'pageview' && <p className="break-words text-muted-foreground">{e.label}</p>}</li>)}</ol></div>)}
              </div>;
            })}
          </>}
        </section>
      </div>
    </main><SiteFooter />
  </div>;
}