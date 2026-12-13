import { createFileRoute, notFound, redirect } from '@tanstack/react-router';
import { SiteHeader } from '@/components/site';
import { CourseText } from '@/components/course-text';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';
import { getCourses } from '@/lib/courses.functions';
import { playableCourse, youtubeVideoId } from '@/lib/courses-schema';

export const Route = createFileRoute('/clay-cources_/$slug')({
  loader: async ({ params }) => {
    const { courses } = await getCourses();
    const course = courses.find(item => item.slug === params.slug)
      ?? (/^\d+$/.test(params.slug) ? courses.find(item => item.slot === Number(params.slug)) : undefined);
    if (!course || (!course.title && !course.link)) throw notFound();
    if (params.slug !== course.slug) throw redirect({ to: '/clay-cources/$slug', params: { slug: course.slug }, statusCode: 301 });
    return course;
  },
  notFoundComponent: () => <div><SiteHeader /><main className="mx-auto max-w-6xl px-6 py-16"><h1>Kursen finns inte</h1></main></div>,
  errorComponent: () => <div><SiteHeader /><main className="mx-auto max-w-6xl px-6 py-16"><h1>Kursen kunde inte laddas</h1></main></div>,
  head: ({ loaderData: course }) => {
    const title = course ? `${course.title || `Kurs ${course.slot}`} — Clay-Cources | Mindwile` : 'Kurs saknas — Mindwile';
    const description = course?.description || 'En kurs i Clay och GTM från Mindwile.';
    const videoId = course ? youtubeVideoId(course.link) : null;
    return { meta: [
      { title }, { name: 'description', content: description },
      { property: 'og:title', content: title }, { property: 'og:description', content: description },
      { property: 'og:type', content: 'video.other' }, { name: 'twitter:card', content: 'summary_large_image' },
      ...(videoId ? [
        { property: 'og:image', content: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` },
        { name: 'twitter:image', content: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg` },
      ] : []),
    ] };
  },
  component: CoursePage,
});

function CoursePage() {
  const course = Route.useLoaderData();
  const videoId = youtubeVideoId(course.link);
  const title = course.title || `Kurs ${course.slot}`;
  return <div className="min-h-screen bg-background text-foreground">
    <SiteHeader />
    <main className="!mt-0">
      <section aria-label={title} className="!mt-0 bg-ink text-ink-foreground">
        <div className="mx-auto max-w-6xl">
          {videoId ? <iframe className="block aspect-video w-full border-0" src={`https://www.youtube-nocookie.com/embed/${videoId}`} title={title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
            : <div className="flex aspect-video items-center justify-center px-6">
              {playableCourse(course) ? <Button asChild variant="secondary"><a href={course.link} target="_blank" rel="noopener noreferrer">Öppna kursmaterial<ExternalLink /></a></Button> : <p>Inspelning kommer</p>}
            </div>}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-12 md:py-16">
        <h1 className="break-words text-3xl !font-normal !tracking-normal md:text-4xl">{title}</h1>
        <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-14">
          <CourseText value={course.text_left} />
          <CourseText value={course.text_right} />
        </div>
      </section>
    </main>
  </div>;
}