import { createFileRoute } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery } from '@tanstack/react-query';
import { SiteHeader, SiteFooter } from '@/components/site';
import { CourseCard } from '@/components/course-card';
import { getCourses } from '@/lib/courses.functions';
import { COURSE_COUNT, splitFeaturedCourses, visibleCourses } from '@/lib/courses-schema';
import { CourseInterest } from '@/components/course-interest';

export const coursesOptions = queryOptions({ queryKey: ['clay-cources'], queryFn: () => getCourses(), staleTime: 60_000 });

export const Route = createFileRoute('/clay-cources')({
  loader: ({ context }) => context.queryClient.ensureQueryData(coursesOptions),
  head: () => ({ meta: [
    { title: 'Clay-Cources — Kurser i Clay | Mindwile' },
    { name: 'description', content: 'Utveckla ditt GTM-arbete med Mindwiles kurser i Clay. Utforska kursbiblioteket och gå från kunskap till praktiska workflows.' },
    { property: 'og:title', content: 'Clay-Cources | Mindwile' },
    { property: 'og:description', content: 'Kurser i Clay för att omsätta data, signaler och AI i nya affärer.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ], links: [{ rel: 'canonical', href: 'https://mindwile.com/clay-cources' }] }),
  component: ClayCources,
});

function ClayCources() {
  const { data } = useSuspenseQuery(coursesOptions);
  const courses = visibleCourses(data.courses);
  const { featured, remaining } = splitFeaturedCourses(courses, data.featuredSlot);
  return <div className="bg-background text-foreground">
    <SiteHeader />
    <main>
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:gap-20 lg:py-20">
          <div>
            <p className="font-mono text-xs uppercase text-ink-foreground/70">Mindwile · Kursbibliotek</p>
            <h1 className="mt-6 break-words text-4xl !font-normal !tracking-normal sm:text-5xl">Clay-Cources</h1>
            <p className="mt-6 max-w-md text-xl leading-relaxed">Från kunskap till nya affärer.</p>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink-foreground/75">Fördjupa dig i Clay och bygg vidare på ditt GTM-arbete. Praktisk kunskap om data, signaler och workflows — en kurs i taget.</p>
            <p className="mt-8 border-t border-ink-foreground/20 pt-5 font-mono text-xs text-ink-foreground/70">TOTALT {COURSE_COUNT} KURSER · CLAY & GTM</p>
          </div>
          {featured && <CourseCard course={featured} featured />}
        </div>
      </section>
      {remaining.length > 0 && <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex items-end justify-between gap-4 border-b border-border pb-6"><h2 className="text-3xl !font-normal !tracking-normal">Kurser</h2><span className="font-mono text-xs text-muted-foreground">TOTALT {COURSE_COUNT} KURSER</span></div>
        <div className="grid grid-cols-1 items-stretch gap-7 sm:grid-cols-2 lg:grid-cols-3">{remaining.map(course => <CourseCard key={course.slot} course={course} />)}<CourseInterest variant="locked-card" /></div>
      </section>}
      <CourseInterest />
    </main>
    <SiteFooter />
  </div>;
}