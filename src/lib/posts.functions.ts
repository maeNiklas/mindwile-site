import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { Database } from "@/integrations/supabase/types";
import type { Post } from "@/data/posts";

function publicClient() {
  return createClient<Database>(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_PUBLISHABLE_KEY!,
    { auth: { storage: undefined, persistSession: false, autoRefreshToken: false } },
  );
}

function mapRow(row: any): Post {
  return {
    id: row.id,
    slug: row.slug,
    tag: row.tag,
    date: row.date,
    title: row.title,
    excerpt: row.excerpt,
    image: row.image,
    externalUrl: row.external_url ?? null,
    body: row.body ?? [],
    published: row.published,
    titleEn: row.title_en ?? null,
    excerptEn: row.excerpt_en ?? null,
    tagEn: row.tag_en ?? null,
    dateEn: row.date_en ?? null,
    bodyEn: row.body_en ?? [],
  };
}

const SV_MONTHS: Record<string, number> = {
  januari: 0, februari: 1, mars: 2, april: 3, maj: 4, juni: 5,
  juli: 6, augusti: 7, september: 8, oktober: 9, november: 10, december: 11,
};

function parsePostDate(s: string | null | undefined): number {
  if (!s) return 0;
  const t = s.trim().toLowerCase();
  // "1 juli 2026" / "26 maj 2026" / "8 juni"
  const m = t.match(/^(\d{1,2})\s+([a-zåäö]+)(?:\s+(\d{4}))?/);
  if (m) {
    const day = parseInt(m[1], 10);
    const month = SV_MONTHS[m[2]];
    const year = m[3] ? parseInt(m[3], 10) : new Date().getFullYear();
    if (month !== undefined) return new Date(year, month, day).getTime();
  }
  const d = Date.parse(s);
  return isNaN(d) ? 0 : d;
}

function sortByDateDesc<T extends { date: string; id?: string }>(posts: T[], createdAt: Map<string, string>): T[] {
  return [...posts].sort((a, b) => {
    const diff = parsePostDate(b.date) - parsePostDate(a.date);
    if (diff !== 0) return diff;
    const ca = createdAt.get(a.id ?? "") ?? "";
    const cb = createdAt.get(b.id ?? "") ?? "";
    return cb.localeCompare(ca);
  });
}


export const listPublishedPosts = createServerFn({ method: "GET" }).handler(async () => {
  const supabase = publicClient();
  const { data, error } = await supabase
    .from("posts")
    .select("id, slug, tag, date, title, excerpt, image, external_url, body, published, created_at, title_en, excerpt_en, tag_en, date_en, body_en")
    .eq("published", true);
  if (error) throw new Error(error.message);
  const rows = data ?? [];
  const createdAt = new Map(rows.map((r: any) => [r.id as string, r.created_at as string]));
  return { posts: sortByDateDesc(rows.map(mapRow), createdAt) };
});

export const getPublishedPost = createServerFn({ method: "GET" })
  .inputValidator((input: { slug: string }) => z.object({ slug: z.string().min(1) }).parse(input))
  .handler(async ({ data }) => {
    const supabase = publicClient();
    const { data: row, error } = await supabase
      .from("posts")
      .select("id, slug, tag, date, title, excerpt, image, external_url, body, published, title_en, excerpt_en, tag_en, date_en, body_en")
      .eq("slug", data.slug)
      .eq("published", true)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return { post: row ? mapRow(row) : null };
  });

// --- Admin ---

export const checkIsAdmin = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (error) throw new Error(error.message);
    return { isAdmin: !!data, userId: context.userId };
  });

export const listAllPosts = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("posts")
      .select("id, slug, tag, date, title, excerpt, image, external_url, body, published, created_at, title_en, excerpt_en, tag_en, date_en, body_en");
    if (error) throw new Error(error.message);
    const rows = data ?? [];
    const createdAt = new Map(rows.map((r: any) => [r.id as string, r.created_at as string]));
    return { posts: sortByDateDesc(rows.map(mapRow), createdAt) };
  });

export const getPostById = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { id: string }) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    const { data: row, error } = await context.supabase
      .from("posts")
      .select("id, slug, tag, date, title, excerpt, image, external_url, body, published, title_en, excerpt_en, tag_en, date_en, body_en")
      .eq("id", data.id)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return { post: row ? mapRow(row) : null };
  });

const postInput = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().min(1).max(120).regex(/^[a-z0-9-]+$/, "Endast små bokstäver, siffror och bindestreck"),
  tag: z.string().min(1).max(50),
  date: z.string().min(1).max(50),
  title: z.string().min(1).max(200),
  excerpt: z.string().min(1).max(3000),
  image: z.string().min(1).max(1000),
  externalUrl: z.union([z.literal(""), z.string().url().max(1000)]).optional().default(""),
  body: z.array(z.string().max(5000)).min(1),
  published: z.boolean().default(true),
  titleEn: z.string().max(200).optional().default(""),
  excerptEn: z.string().max(3000).optional().default(""),
  tagEn: z.string().max(50).optional().default(""),
  dateEn: z.string().max(50).optional().default(""),
  bodyEn: z.array(z.string().max(5000)).optional().default([]),
});

export const savePost = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => postInput.parse(input))
  .handler(async ({ data, context }) => {
    const payload = {
      slug: data.slug,
      tag: data.tag,
      date: data.date,
      title: data.title,
      excerpt: data.excerpt,
      image: data.image,
      external_url: data.externalUrl?.trim() || null,
      body: data.body,
      published: data.published,
      title_en: data.titleEn?.trim() || null,
      excerpt_en: data.excerptEn?.trim() || null,
      tag_en: data.tagEn?.trim() || null,
      date_en: data.dateEn?.trim() || null,
      body_en: (data.bodyEn ?? []).filter((b) => b.trim().length > 0),
    };
    if (data.id) {
      const { data: row, error } = await context.supabase
        .from("posts")
        .update(payload)
        .eq("id", data.id)
        .select()
        .single();
      if (error) throw new Error(error.message);
      return { post: mapRow(row) };
    }
    const { data: row, error } = await context.supabase
      .from("posts")
      .insert(payload)
      .select()
      .single();
    if (error) throw new Error(error.message);
    return { post: mapRow(row) };
  });

export const deletePost = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { id: string }) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase.from("posts").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true };
  });

const uploadInput = z.object({
  filename: z.string().min(1).max(200),
  contentType: z.string().min(1).max(100),
  dataBase64: z.string().min(1).max(10_000_000), // ~7MB decoded
});

export const uploadPostImage = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) => uploadInput.parse(input))
  .handler(async ({ data, context }) => {
    const { data: isAdmin, error: roleErr } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (roleErr) throw new Error(roleErr.message);
    if (!isAdmin) throw new Error("Forbidden");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const ext = (data.filename.split(".").pop() || "bin").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 8) || "bin";
    const path = `${context.userId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const buf = Buffer.from(data.dataBase64, "base64");

    const { error: upErr } = await supabaseAdmin.storage
      .from("post-images")
      .upload(path, buf, { contentType: data.contentType, upsert: false });
    if (upErr) throw new Error(upErr.message);

    // 10 years signed URL — the bucket is private, so we sign for public reading.
    const { data: signed, error: signErr } = await supabaseAdmin.storage
      .from("post-images")
      .createSignedUrl(path, 60 * 60 * 24 * 365 * 10);
    if (signErr || !signed) throw new Error(signErr?.message ?? "Kunde inte skapa URL");

    return { url: signed.signedUrl };
  });
