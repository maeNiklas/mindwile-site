import { Play, ExternalLink } from 'lucide-react';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { COURSE_COUNT, type Course, playableCourse } from '@/lib/courses-schema';
import clayLogo from '@/assets/clay-logo.png.asset.json';

export function CourseCard({ course, featured = false }: { course: Course; featured?: boolean }) {
  const title = course.title || `Kurs ${String(course.slot).padStart(2, '0')}`;
  const canPlay = playableCourse(course);
  return <article className="h-full overflow-hidden rounded border border-border bg-card text-card-foreground">
    <div className="relative aspect-video overflow-hidden bg-secondary">
      {course.image_url ? <img src={course.image_url} alt={title} className="h-full w-full object-cover" loading={featured ? 'eager' : 'lazy'} />
        : <div className="flex h-full items-center justify-center"><img src={clayLogo.url} alt="Clay" className="h-14 w-28 object-contain opacity-70" /><span className="absolute left-5 top-4 font-mono text-xs text-muted-foreground">{String(course.slot).padStart(2, '0')}</span></div>}
      <div className="absolute inset-0 flex items-center justify-center">
        {canPlay ? <Button asChild size="icon" className="h-14 w-14 rounded-full border border-border bg-background text-foreground shadow-sm hover:bg-secondary [&_svg]:size-6"><Link to="/clay-cources/$slug" params={{ slug: course.slug }} target="_blank" rel="noopener noreferrer" aria-label={`Spela ${title}`} title="Öppna kursen i nytt fönster"><Play fill="currentColor" aria-hidden /></Link></Button>
          : <Button disabled size="icon" className="h-14 w-14 rounded-full bg-background text-muted-foreground [&_svg]:size-6" aria-label={`${title} kommer snart`} title="Kursen kommer snart"><Play aria-hidden /></Button>}
      </div>
    </div>
    <div className="p-6">
      <div className="mb-3 flex items-center justify-between gap-3 font-mono text-xs text-muted-foreground"><span>{`${featured ? 'UTVALD · ' : ''}KURS ${String(course.slot).padStart(2, '0')} AV ${COURSE_COUNT}`}</span>{canPlay && <ExternalLink size={14} aria-hidden />}</div>
      <h2 className="break-words text-2xl !font-normal !tracking-normal leading-tight">{title}</h2>
      <p className="mt-3 whitespace-pre-line break-words text-sm leading-relaxed text-muted-foreground">{course.description || 'Kursinnehåll kommer snart.'}</p>
    </div>
  </article>;
}