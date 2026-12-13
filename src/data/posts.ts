import kapacitetImg from "@/assets/news-kapacitet.jpg";
import clayImg from "@/assets/news-clay.jpg";
import revgen7Img from "@/assets/news-revgen7.jpg";
import englishTranslations from './post-translations-en.json';

export type Post = {
  id?: string;
  slug: string;
  tag: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  externalUrl?: string | null;
  body: string[];
  published?: boolean;
  titleEn?: string | null;
  excerptEn?: string | null;
  tagEn?: string | null;
  dateEn?: string | null;
  bodyEn?: string[];
};

/** English view of a post, falling back to the Swedish content. */
export function enPost(p: Post) {
  const translated = (englishTranslations as Record<string, { title: string; excerpt: string; tag: string; date: string; body: string[] }>)[p.slug];
  return {
    ...p,
    title: p.titleEn?.trim() || translated?.title || p.title,
    excerpt: p.excerptEn?.trim() || translated?.excerpt || p.excerpt,
    tag: p.tagEn?.trim() || translated?.tag || p.tag,
    date: p.dateEn?.trim() || translated?.date || p.date,
    body: p.bodyEn && p.bodyEn.length > 0 ? p.bodyEn : translated?.body ?? p.body,
  };
}

// Map legacy seed image keys (stored as `/src/assets/...`) to bundled asset URLs.
const localImages: Record<string, string> = {
  "/src/assets/news-kapacitet.jpg": kapacitetImg,
  "/src/assets/news-clay.jpg": clayImg,
  "/src/assets/news-revgen7.jpg": revgen7Img,
};

export function resolvePostImage(src: string): string {
  return localImages[src] ?? src;
}
