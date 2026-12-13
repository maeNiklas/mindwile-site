import { z } from 'zod';
import { isSafeBannerLink } from './banner-schema';

export const COURSE_COUNT = 13;
export const featuredSlotSchema = z.number().int().min(1).max(COURSE_COUNT);
export function splitFeaturedCourses(courses: Course[], slot: number) {
  const featured = courses.find(course => course.slot === slot) ?? courses[0];
  return { featured, remaining: courses.filter(course => course.slot !== featured?.slot) };
}
export const courseSchema = z.object({
  slot: z.number().int().min(1).max(COURSE_COUNT),
  title: z.string().trim().max(160, 'Rubriken får vara högst 160 tecken.'),
  description: z.string().trim().max(600, 'Beskrivningen får vara högst 600 tecken.'),
  text_left: z.string().max(20000, 'Texten får vara högst 20 000 tecken.').default(''),
  text_right: z.string().max(20000, 'Texten får vara högst 20 000 tecken.').default(''),
  link: z.string().trim().max(2000).refine(value => !value || isSafeBannerLink(value), 'Ange en https-adress eller en sidlänk som /clay.'),
  image_path: z.string().max(500).refine(value => !value || /^\d+\/[a-zA-Z0-9-]+\.(png|jpg|jpeg|webp|gif)$/.test(value), 'Ogiltig bild.'),
});
export type CourseInput = z.infer<typeof courseSchema>;
export type Course = CourseInput & { image_url: string; slug: string };
export function visibleCourses(courses: Course[]): Course[] {
  return courses.filter(course => course.title.trim().length > 0 && playableCourse(course));
}
export function courseSlug(title: string, slot: number): string {
  const slug = title.normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const names = ['ett', 'tva', 'tre', 'fyra', 'fem', 'sex', 'sju', 'atta', 'nio', 'tio', 'elva', 'tolv', 'tretton'];
  return slug ? (/^\d+$/.test(slug) ? `kurs-${slug}` : slug) : `kurs-${names[slot - 1] ?? 'utan-namn'}`;
}
export function courseSlots(rows: (Omit<Course, 'text_left' | 'text_right' | 'slug'> & Partial<Pick<Course, 'text_left' | 'text_right' | 'slug'>>)[]): Course[] {
  const used = new Set<string>();
  return Array.from({ length: COURSE_COUNT }, (_, i) => {
    const course = { text_left: '', text_right: '', ...(rows.find(row => row.slot === i + 1) ?? {
    slot: i + 1, title: '', description: '', link: '', image_path: '', image_url: '',
    }) };
    const base = courseSlug(course.title, course.slot);
    let slug = base;
    let suffix = 2;
    while (used.has(slug)) slug = `${base}-${suffix++}`;
    used.add(slug);
    return { ...course, slug };
  });
}
export function youtubeVideoId(link: string): string | null {
  try {
    const url = new URL(link);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    const host = url.hostname.toLowerCase();
    let id: string | null = null;
    if (host === 'youtu.be') id = url.pathname.split('/')[1];
    else if (['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtube-nocookie.com', 'www.youtube-nocookie.com'].includes(host)) {
      id = url.pathname === '/watch' ? url.searchParams.get('v') : /^\/(embed|shorts|live)\/([^/]+)/.exec(url.pathname)?.[2] ?? null;
    }
    return id && /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
  } catch { return null; }
}
export function playableCourse(course: Pick<Course, 'link'>) {
  return Boolean(course.link && isSafeBannerLink(course.link));
}