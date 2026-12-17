import { createFileRoute, Link } from '@tanstack/react-router';
import { queryOptions, useQuery, useSuspenseQuery, useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { Fragment, useRef, useState } from 'react';
import { Copy, Download, FileUp, Trash2 } from 'lucide-react';
import { SiteHeader, SiteFooter } from '@/components/site';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import {
  SHARED_FILES_BUCKET,
  SHARED_FILE_MAX_BYTES,
  createSharedFileUpload,
  deleteSharedFile,
  finalizeSharedFile,
  getSharedFileOpens,
  listSharedFiles,
} from '@/lib/shared-files.functions';

const options = queryOptions({ queryKey: ['shared-files'], queryFn: () => listSharedFiles() });
const date = (v: string | null) => (v ? new Date(v).toLocaleString('sv-SE', { timeZone: 'Europe/Stockholm' }) : '—');
const shareUrl = (token: string) => `https://mindwile.com/f/${token}`;

function size(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} kB`;
  return `${(bytes / 1024 / 1024).toFixed(1).replace('.', ',')} MB`;
}

export const Route = createFileRoute('/_authenticated/admin/filer')({
  loader: ({ context }) => context.queryClient.ensureQueryData(options),
  head: () => ({ meta: [{ title: 'Filer — Admin | Mindwile' }, { name: 'robots', content: 'noindex' }] }),
  component: SharedFilesAdmin,
});

function SharedFilesAdmin() {
  const { data: files } = useSuspenseQuery(options);
  const queryClient = useQueryClient();
  const prepare = useServerFn(createSharedFileUpload);
  const finalize = useServerFn(finalizeSharedFile);
  const remove = useServerFn(deleteSharedFile);
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [lastToken, setLastToken] = useState<string | null>(null);
  const [openFile, setOpenFile] = useState<string | null>(null);

  async function upload(list: FileList | File[]) {
    const chosen = Array.from(list);
    if (!chosen.length) return;
    setBusy(true);
    setFeedback('');
    let done = 0;
    let newest: string | null = null;
    try {
      for (const file of chosen) {
        if (file.size > SHARED_FILE_MAX_BYTES) {
          setFeedback(`${file.name} är större än 50 MB och laddades inte upp.`);
          continue;
        }
        setFeedback(`Laddar upp ${file.name}…`);
        const meta = { name: file.name, contentType: file.type, size: file.size };
        const { path, token } = await prepare({ data: meta });
        const { error } = await supabase.storage
          .from(SHARED_FILES_BUCKET)
          .uploadToSignedUrl(path, token, file, { contentType: file.type || 'application/octet-stream' });
        if (error) throw new Error(error.message);
        const row = await finalize({ data: { ...meta, path } });
        newest = row.token;
        done++;
      }
      await queryClient.invalidateQueries({ queryKey: options.queryKey });
      if (done) {
        setLastToken(newest);
        if (newest && done === 1) await copy(newest, 'Filen är uppladdad och länken är kopierad.');
        else setFeedback(`${done} filer är uppladdade.`);
      }
    } catch {
      setFeedback('Uppladdningen misslyckades. Försök igen.');
    } finally {
      setBusy(false);
      if (input.current) input.current.value = '';
    }
  }

  async function copy(token: string, message = 'Länken är kopierad.') {
    try {
      await navigator.clipboard.writeText(shareUrl(token));
      setFeedback(message);
    } catch {
      setFeedback(`Kopiera länken: ${shareUrl(token)}`);
    }
  }

  async function del(id: string, name: string) {
    if (!window.confirm(`Ta bort ${name}? Länken slutar fungera direkt.`)) return;
    setBusy(true);
    try {
      await remove({ data: { id } });
      await queryClient.invalidateQueries({ queryKey: options.queryKey });
      setFeedback(`${name} är borttagen.`);
    } catch {
      setFeedback('Kunde inte ta bort filen.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader admin />
      <main className="mx-auto max-w-6xl px-6 py-14">
        <Link to="/admin" className="text-sm text-muted-foreground hover:text-foreground">← Admin</Link>
        <h1 className="mt-4 text-4xl">Filer</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Ladda upp en fil och dela länken. Alla som har länken kan öppna filen, men den syns inte någon annanstans
          på sajten. Tar du bort filen slutar länken att fungera.
        </p>

        <div
          data-no-collect="true"
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false); if (!busy) void upload(e.dataTransfer.files); }}
          className={`mt-8 rounded-2xl border-2 border-dashed p-10 text-center transition ${dragging ? 'border-ember bg-ember/5' : 'border-border'}`}
        >
          <FileUp className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden="true" />
          <p className="mt-3 text-sm text-muted-foreground">Dra filer hit eller</p>
          <input ref={input} type="file" multiple className="hidden" onChange={(e) => e.target.files && void upload(e.target.files)} />
          <Button className="mt-3" disabled={busy} onClick={() => input.current?.click()}>
            {busy ? 'Laddar upp…' : 'Välj filer'}
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">Max 50 MB per fil.</p>
        </div>

        {feedback && (
          <p className="mt-4 text-sm" role="status">
            {feedback}
            {lastToken && <> <a className="underline" href={shareUrl(lastToken)} target="_blank" rel="noreferrer">{shareUrl(lastToken)}</a></>}
          </p>
        )}

        <div className="mt-10 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted/50 text-left text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Fil</th>
                <th className="px-4 py-3">Storlek</th>
                <th className="px-4 py-3">Uppladdad</th>
                <th className="px-4 py-3">Öppnad</th>
                <th className="px-4 py-3 text-right">Länk</th>
              </tr>
            </thead>
            <tbody>
              {files.length === 0 && (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-muted-foreground">Inga filer uppladdade än.</td></tr>
              )}
              {files.map((f) => (
                <Fragment key={f.id}>
                <tr className="border-t border-border">
                  <td className="px-4 py-3">
                    <div className="font-medium break-all">{f.name}</div>
                    <div className="mt-0.5 text-xs text-muted-foreground break-all">{shareUrl(f.token)}</div>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">{size(f.size_bytes)}</td>
                  <td className="px-4 py-3 whitespace-nowrap">{date(f.created_at)}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <button type="button" className="underline-offset-4 hover:underline" aria-expanded={openFile === f.id} onClick={() => setOpenFile(openFile === f.id ? null : f.id)}>
                      {f.download_count} ggr {openFile === f.id ? '▴' : '▾'}
                    </button>
                    {f.last_downloaded_at && <div className="text-xs text-muted-foreground">senast {date(f.last_downloaded_at)}</div>}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <Button size="sm" variant="outline" onClick={() => copy(f.token)}><Copy className="h-4 w-4" /> Kopiera länk</Button>
                      <Button size="sm" variant="outline" asChild>
                        <a href={`${shareUrl(f.token)}?download`} aria-label={`Ladda ner ${f.name}`}><Download className="h-4 w-4" /></a>
                      </Button>
                      <Button size="sm" variant="outline" disabled={busy} onClick={() => del(f.id, f.name)} aria-label={`Ta bort ${f.name}`}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
                {openFile === f.id && (
                  <tr className="border-t border-border bg-muted/30">
                    <td colSpan={5} className="px-4 py-5"><FileOpens id={f.id} /></td>
                  </tr>
                )}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

const kindLabel = { admin: 'Du (admin)', bot: 'Trolig robot', human: 'Besökare' } as const;

function device(ua: string | null) {
  if (!ua) return 'Okänd enhet';
  const os = /iPhone|iPad/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Mac OS X/.test(ua) ? 'Mac' : /Windows/.test(ua) ? 'Windows' : /Linux/.test(ua) ? 'Linux' : 'Okänt system';
  const browser = /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Webbläsare';
  return `${browser} på ${os}`;
}

function FileOpens({ id }: { id: string }) {
  const fetchOpens = useServerFn(getSharedFileOpens);
  const q = useQuery({ queryKey: ['shared-file-opens', id], queryFn: () => fetchOpens({ data: { id } }) });
  if (q.isLoading) return <p className="text-sm text-muted-foreground">Hämtar öppningar och slår upp nätverk…</p>;
  if (q.error || !q.data) return <p className="text-sm text-red-700">Kunde inte hämta öppningarna.</p>;
  const { opens, visitors } = q.data;
  if (!opens.length) return <p className="text-sm text-muted-foreground">Ingen har öppnat länken än.</p>;
  const byVisitor = new Map(visitors.map((v) => [v.visitor_id, v]));
  const order = [...new Set(opens.map((o) => o.visitor_id))];
  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">
        Öppningar grupperade per besökare (samma webbläsare som på resten av mindwile.com). Företag gissas från formulär, e-post eller IP-nätverk –
        en vanlig operatör som Telia eller Tele2 säger inget om vem det är.
      </p>
      {order.map((visitorId) => {
        const v = byVisitor.get(visitorId);
        const own = opens.filter((o) => o.visitor_id === visitorId);
        const id = v?.identity;
        const other = (v?.activity ?? []).filter((a) => a.event_type !== 'file_open');
        return (
          <div key={visitorId} className={`rounded-xl border border-border bg-background p-4 ${v?.kind === 'admin' ? 'opacity-60' : ''}`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <div className="font-medium">
                  {id?.person ?? id?.company ?? 'Okänd person'}
                  {id?.person && id.company ? <span className="font-normal text-muted-foreground"> · {id.company}</span> : null}
                  {id?.title ? <span className="font-normal text-muted-foreground"> · {id.title}</span> : null}
                </div>
                <div className="text-xs text-muted-foreground">
                  {v ? kindLabel[v.kind] : 'Besökare'} #{visitorId.slice(0, 8)}
                  {id?.basis ? ` · identifierad via ${id.basis} (${id.confidence})` : ''}
                  {v?.emails.length ? ` · ${v.emails.join(', ')}` : ''}
                </div>
              </div>
              <div className="text-xs text-muted-foreground">
                {other.length ? `${other.length} andra händelser på sajten sedan ${date(v?.first_seen ?? null)}` : 'Inga andra besök på sajten'}
              </div>
            </div>

            <table className="mt-3 w-full text-xs">
              <thead className="text-left text-muted-foreground">
                <tr><th className="py-1 pr-3 font-medium">Öppnad</th><th className="py-1 pr-3 font-medium">IP</th><th className="py-1 pr-3 font-medium">Nätverk / ISP</th><th className="py-1 pr-3 font-medium">Plats</th><th className="py-1 font-medium">Enhet</th></tr>
              </thead>
              <tbody>
                {own.map((o) => (
                  <tr key={o.id} className="border-t border-border/60 align-top">
                    <td className="py-1.5 pr-3 whitespace-nowrap">{date(o.created_at)}{o.download ? ' (nedladdning)' : ''}</td>
                    <td className="py-1.5 pr-3 font-mono">{o.ip ?? '—'}</td>
                    <td className="py-1.5 pr-3">
                      {o.network ? <>{o.network.org ?? o.network.isp ?? '—'}{o.network.isp && o.network.isp !== o.network.org ? <span className="text-muted-foreground"> · {o.network.isp}</span> : null}{o.network.domain ? <span className="text-muted-foreground"> · {o.network.domain}</span> : null}</> : 'Slås upp vid nästa visning'}
                    </td>
                    <td className="py-1.5 pr-3">{o.network ? [o.network.city, o.network.country].filter(Boolean).join(', ') || '—' : '—'}</td>
                    <td className="py-1.5">{device(o.user_agent)}{o.referrer ? <div className="text-muted-foreground break-all">från {o.referrer}</div> : null}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {other.length > 0 && (
              <details className="mt-3">
                <summary className="cursor-pointer text-xs font-medium">Visa besökarens övriga aktivitet på mindwile.com</summary>
                <ul className="mt-2 max-h-72 space-y-1 overflow-y-auto text-xs">
                  {(v?.activity ?? []).map((a, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="w-36 shrink-0 text-muted-foreground">{date(a.created_at)}</span>
                      <span className="w-20 shrink-0 text-muted-foreground">{a.event_type === 'pageview' ? 'Sidvisning' : a.event_type === 'click' ? 'Klick' : a.event_type === 'file_open' ? 'Fil' : a.event_type === 'identify' ? 'Formulär' : a.event_type}</span>
                      <span className="break-all">{a.event_type === 'pageview' ? a.path : a.label ?? a.path}</span>
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </div>
        );
      })}
    </div>
  );
}
