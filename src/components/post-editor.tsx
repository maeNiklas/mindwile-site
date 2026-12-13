import { useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { savePost, uploadPostImage } from "@/lib/posts.functions";
import { translatePost } from "@/lib/translate.functions";
import type { Post } from "@/data/posts";
import { resolvePostImage } from "@/data/posts";
import { splitParagraphs } from "@/components/post-body";

const SV_MONTHS = [
  "januari","februari","mars","april","maj","juni",
  "juli","augusti","september","oktober","november","december",
];

function validatePostDate(input: string): string | null {
  const s = input.trim().toLowerCase();
  if (!s) return "Datum krävs.";
  const m = s.match(/^(\d{1,2})\s+([a-zåäö]+)(?:\s+(\d{4}))?$/);
  if (!m) return 'Använd formatet "1 juli 2026" eller "8 juni".';
  const day = parseInt(m[1], 10);
  const monthIdx = SV_MONTHS.indexOf(m[2]);
  if (monthIdx === -1) return `Okänd månad "${m[2]}". Använd svenska månadsnamn (januari–december).`;
  const daysInMonth = new Date(m[3] ? parseInt(m[3], 10) : 2024, monthIdx + 1, 0).getDate();
  if (day < 1 || day > daysInMonth) return `Ogiltigt dagnummer för ${m[2]} (1–${daysInMonth}).`;
  return null;
}


export function PostEditor({ post, className = "" }: { post?: Post; className?: string }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const save = useServerFn(savePost);
  const upload = useServerFn(uploadPostImage);

  const [slug, setSlug] = useState(post?.slug ?? "");
  const [tag, setTag] = useState(post?.tag ?? "Metod");
  const [date, setDate] = useState(post?.date ?? new Date().toLocaleDateString("sv-SE", { day: "numeric", month: "long", year: "numeric" }));
  const [title, setTitle] = useState(post?.title ?? "");
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? "");
  const [image, setImage] = useState(post?.image ?? "");
  const [externalUrl, setExternalUrl] = useState(post?.externalUrl ?? "");
  const [bodyText, setBodyText] = useState((post?.body ?? []).join("\n\n"));
  const [published, setPublished] = useState(post?.published ?? true);
  const [titleEn, setTitleEn] = useState(post?.titleEn ?? "");
  const [excerptEn, setExcerptEn] = useState(post?.excerptEn ?? "");
  const [tagEn, setTagEn] = useState(post?.tagEn ?? "");
  const [dateEn, setDateEn] = useState(post?.dateEn ?? "");
  const [bodyEnText, setBodyEnText] = useState((post?.bodyEn ?? []).join("\n\n"));
  const [error, setError] = useState<string | null>(null);
  const [dateError, setDateError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [translating, setTranslating] = useState(false);

  const translate = useServerFn(translatePost);

  async function onTranslate() {
    setError(null);
    setTranslating(true);
    try {
      const res = await translate({
        data: { title, excerpt, tag, date, body: bodyText },
      });
      setTitleEn(res.title);
      setExcerptEn(res.excerpt);
      setTagEn(res.tag);
      setDateEn(res.date);
      setBodyEnText(res.body);
    } catch (err: any) {
      setError(err?.message ?? "Översättningen misslyckades.");
    } finally {
      setTranslating(false);
    }
  }


  async function onPickFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Filen måste vara en bild.");
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      setError("Bilden får vara högst 6 MB.");
      return;
    }
    setError(null);
    setUploading(true);
    try {
      const dataBase64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
          const result = reader.result as string;
          resolve(result.split(",")[1] ?? "");
        };
        reader.onerror = () => reject(new Error("Kunde inte läsa filen"));
        reader.readAsDataURL(file);
      });
      const res = await upload({ data: { filename: file.name, contentType: file.type, dataBase64 } });
      setImage(res.url);
    } catch (err: any) {
      setError(err?.message ?? "Uppladdning misslyckades");
    } finally {
      setUploading(false);
    }
  }

  const mutation = useMutation({
    mutationFn: (payload: any) => save({ data: payload }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-posts"] });
      queryClient.invalidateQueries({ queryKey: ["public-posts"] });
      navigate({ to: "/admin" });
    },
    onError: (e: any) => setError(e?.message ?? "Kunde inte spara"),
  });

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const dateMsg = validatePostDate(date);
    setDateError(dateMsg);
    if (dateMsg) {
      setError("Kontrollera datumfältet.");
      return;
    }
    const body = splitParagraphs(bodyText);
    if (body.length === 0) {
      setError("Brödtexten får inte vara tom.");
      return;
    }
    mutation.mutate({
      id: post?.id,
      slug: slug.trim(),
      tag: tag.trim(),
      date: date.trim(),
      title: title.trim(),
      excerpt: excerpt.trim(),
      image: image.trim(),
      externalUrl: externalUrl.trim(),
      body,
      published,
      titleEn: titleEn.trim(),
      excerptEn: excerptEn.trim(),
      tagEn: tagEn.trim(),
      dateEn: dateEn.trim(),
      bodyEn: splitParagraphs(bodyEnText),
    });
  }

  function autoSlug() {
    const s = title
      .toLowerCase()
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    setSlug(s);
  }

  return (
    <form data-hs-do-not-collect="true" onSubmit={onSubmit} className={"space-y-5 " + className}>
      <Field label="Titel">
        <input required maxLength={200} value={title} onChange={(e) => setTitle(e.target.value)} className={inputCls} />
      </Field>

      <Field label="Slug (URL-del)" hint="Endast små bokstäver, siffror och bindestreck">
        <div className="flex gap-2">
          <input required maxLength={120} pattern="[a-z0-9-]+" value={slug} onChange={(e) => setSlug(e.target.value)} className={inputCls + " flex-1"} />
          <button type="button" onClick={autoSlug} className="rounded-md border border-border px-3 py-2 text-sm hover:bg-muted">Från titel</button>
        </div>
      </Field>

      <div className="grid grid-cols-2 gap-4">
        <Field label="Tagg">
          <input required maxLength={50} value={tag} onChange={(e) => setTag(e.target.value)} className={inputCls} />
        </Field>
        <Field label="Datum (visas som text)" hint='Format: "1 juli 2026" (dag månad år) eller "8 juni".'>
          <input
            required
            maxLength={50}
            value={date}
            onChange={(e) => { setDate(e.target.value); setDateError(validatePostDate(e.target.value)); }}
            onBlur={() => setDateError(validatePostDate(date))}
            aria-invalid={!!dateError}
            className={inputCls + (dateError ? " border-red-500 focus:ring-red-500/40" : "")}
          />
          {dateError && <div className="mt-1 text-xs text-red-600">{dateError}</div>}
        </Field>
      </div>

      <Field label="Ingress" hint="Visas i listor och som första stycke.">
        <textarea required maxLength={3000} rows={3} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} className={inputCls} />
      </Field>

      <Field label="Bild" hint="Ladda upp en bild (upp till 6 MB) eller klistra in en URL.">
        <div className="flex flex-wrap items-center gap-3">
          <label className="rounded-md border border-border px-3 py-2 text-sm hover:bg-muted cursor-pointer">
            {uploading ? "Laddar upp…" : "Välj fil"}
            <input type="file" accept="image/*" onChange={onPickFile} disabled={uploading} className="hidden" />
          </label>
          {image && (
            <button type="button" onClick={() => setImage("")} className="text-sm text-muted-foreground hover:text-foreground">
              Ta bort bild
            </button>
          )}
        </div>
        <input
          required
          maxLength={1000}
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className={inputCls + " mt-3"}
          placeholder="https://… eller ladda upp ovan"
        />
        {image && (
          <img src={resolvePostImage(image)} alt="" className="mt-3 h-40 w-auto rounded-md border border-border object-cover" />
        )}
      </Field>

      <Field label="Extern länk (valfri)" hint="Visas som en knapp ”Läs mer” som öppnas i nytt fönster.">
        <input
          type="url"
          maxLength={1000}
          value={externalUrl}
          onChange={(e) => setExternalUrl(e.target.value)}
          className={inputCls}
          placeholder="https://…"
        />
      </Field>


      <Field label="Brödtext" hint="Markera text och använd knapparna för rubrik, fet stil, kursiv eller citat. Separera stycken med en tom rad.">
        <BodyEditor value={bodyText} onChange={setBodyText} />
      </Field>

      <div className="rounded-xl border border-border bg-muted/30 p-5 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="mono text-[11px] tracking-[0.18em] text-ember">ENGELSK VERSION</div>
            <p className="mt-1 text-xs text-muted-foreground">
              Valfritt. Lämnas fälten tomma visas den svenska texten på /en-sidorna.
            </p>
          </div>
          <button
            type="button"
            onClick={onTranslate}
            disabled={translating}
            className="rounded-full border border-ember text-ember px-4 py-2 text-sm font-medium hover:bg-ember hover:text-white transition disabled:opacity-60"
          >
            {translating ? "Översätter…" : "Translate"}
          </button>
        </div>


        <Field label="Title (EN)">
          <input maxLength={200} value={titleEn} onChange={(e) => setTitleEn(e.target.value)} className={inputCls} />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Tag (EN)">
            <input maxLength={50} value={tagEn} onChange={(e) => setTagEn(e.target.value)} className={inputCls} />
          </Field>
          <Field label="Date (EN)" hint='T.ex. "1 July 2026".'>
            <input maxLength={50} value={dateEn} onChange={(e) => setDateEn(e.target.value)} className={inputCls} />
          </Field>
        </div>

        <Field label="Excerpt (EN)">
          <textarea maxLength={3000} rows={3} value={excerptEn} onChange={(e) => setExcerptEn(e.target.value)} className={inputCls} />
        </Field>

        <Field label="Body (EN)" hint="Samma formatering som ovan. Tom rad = nytt stycke.">
          <BodyEditor value={bodyEnText} onChange={setBodyEnText} required={false} />
        </Field>
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
        Publicerad (syns för besökare)
      </label>

      {error && <div className="rounded-md bg-red-50 border border-red-200 text-red-700 px-3 py-2 text-sm">{error}</div>}

      <div className="flex items-center gap-3 pt-2">
        <button type="submit" disabled={mutation.isPending} className="rounded-full bg-ember text-white px-6 py-2.5 text-sm font-medium hover:brightness-95 disabled:opacity-60">
          {mutation.isPending ? "Sparar…" : post ? "Spara ändringar" : "Skapa inlägg"}
        </button>
        <button type="button" onClick={() => navigate({ to: "/admin" })} className="text-sm text-muted-foreground hover:text-foreground">
          Avbryt
        </button>
      </div>
    </form>
  );
}

const inputCls = "w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ember/40";

function BodyEditor({ value, onChange, required = true }: { value: string; onChange: (v: string) => void; required?: boolean }) {
  const ref = useRef<HTMLTextAreaElement>(null);

  function apply(kind: "h2" | "h3" | "bold" | "italic" | "quote" | "ul" | "ol") {
    const ta = ref.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const before = value.slice(0, start);
    const sel = value.slice(start, end);
    const after = value.slice(end);

    let inserted = sel;
    let selOffset = 0;
    let selLen = sel.length;

    if (kind === "bold") {
      const text = sel || "text";
      inserted = `**${text}**`;
      selOffset = 2;
      selLen = text.length;
    } else if (kind === "italic") {
      const text = sel || "text";
      inserted = `*${text}*`;
      selOffset = 1;
      selLen = text.length;
    } else {
      // Line-prefix modes: h2, h3, quote, ul, ol — operate on whole selected lines
      const lineStart = before.lastIndexOf("\n") + 1;
      const afterNlIdx = after.indexOf("\n");
      const lineEnd = afterNlIdx === -1 ? value.length : end + afterNlIdx;
      const fallback = kind === "ul" || kind === "ol" ? "Punkt" : "Rubrik";
      const block = value.slice(lineStart, lineEnd) || fallback;
      const newBlock = block
        .split("\n")
        .map((l, idx) => {
          if (kind === "ul") return /^[-*]\s+/.test(l) ? l : `- ${l}`;
          if (kind === "ol") return /^\d+\.\s+/.test(l) ? l : `${idx + 1}. ${l}`;
          const prefix = kind === "h2" ? "## " : kind === "h3" ? "### " : "> ";
          return l.startsWith(prefix) ? l : prefix + l;
        })
        .join("\n");
      const newValue = value.slice(0, lineStart) + newBlock + value.slice(lineEnd);
      onChange(newValue);
      requestAnimationFrame(() => {
        ta.focus();
        ta.setSelectionRange(lineStart, lineStart + newBlock.length);
      });
      return;
    }

    const newValue = before + inserted + after;
    onChange(newValue);
    requestAnimationFrame(() => {
      ta.focus();
      ta.setSelectionRange(start + selOffset, start + selOffset + selLen);
    });
  }

  const btn = "rounded-md border border-border px-2.5 py-1 text-xs hover:bg-muted";
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1.5">
        <button type="button" onClick={() => apply("h2")} className={btn}>H2</button>
        <button type="button" onClick={() => apply("h3")} className={btn}>H3</button>
        <button type="button" onClick={() => apply("bold")} className={btn + " font-bold"}>B</button>
        <button type="button" onClick={() => apply("italic")} className={btn + " italic"}>I</button>
        <button type="button" onClick={() => apply("quote")} className={btn}>“ Citat</button>
        <button type="button" onClick={() => apply("ul")} className={btn}>• Lista</button>
        <button type="button" onClick={() => apply("ol")} className={btn}>1. Lista</button>
      </div>
      <textarea
        ref={ref}
        required={required}
        rows={14}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputCls + " font-mono text-[13px]"}
      />
      <div className="text-xs text-muted-foreground">
        Syntax: <code>## Rubrik</code>, <code>### Underrubrik</code>, <code>**fet**</code>, <code>*kursiv*</code>, <code>&gt; citat</code>, <code>- punkt</code>, <code>1. punkt</code>. Tom rad = nytt stycke.
      </div>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <div className="text-sm font-medium">{label}</div>
      {hint && <div className="mt-0.5 text-xs text-muted-foreground">{hint}</div>}
      <div className="mt-1.5">{children}</div>
    </label>
  );
}
