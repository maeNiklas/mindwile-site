import { createFileRoute, Link } from '@tanstack/react-router';
import { queryOptions, useSuspenseQuery, useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useState } from 'react';
import { Save, Upload, ExternalLink, ArrowLeft, ImageOff } from 'lucide-react';
import { SiteHeader, SiteFooter } from '@/components/site';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { CourseCard } from '@/components/course-card';
import { CourseTextEditor } from '@/components/course-text-editor';
import { courseSchema, courseSlots, type Course } from '@/lib/courses-schema';
import { getAdminCourses, saveCourse, saveFeaturedCourse } from '@/lib/courses.functions';
import { supabase } from '@/integrations/supabase/client';

const adminCoursesOptions = queryOptions({ queryKey: ['admin-clay-cources'], queryFn: () => getAdminCourses() });
export const Route = createFileRoute('/_authenticated/admin/clay-cources')({
  loader: ({ context }) => context.queryClient.ensureQueryData(adminCoursesOptions),
  head: () => ({ meta: [
    { title: 'Clay-Cources — Admin | Mindwile' },
    { name: 'description', content: 'Hantera kursbibliotekets 13 kurser, bilder och länkar.' },
    { property: 'og:title', content: 'Kursadministration | Mindwile' },
    { property: 'og:description', content: 'Administration av Mindwiles Clay-kurser.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
    { name: 'robots', content: 'noindex' },
  ] }),
  component: CoursesAdmin,
});

function CoursesAdmin() {
  const { data } = useSuspenseQuery(adminCoursesOptions);
  const [courses, setCourses] = useState<Course[]>(data.courses);
  const [featuredSlot, setFeaturedSlot] = useState(data.featuredSlot);
  const [featuredFeedback, setFeaturedFeedback] = useState('');
  const [selected, setSelected] = useState(1);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState('');
  const save = useServerFn(saveCourse);
  const saveFeatured = useServerFn(saveFeaturedCourse);
  const queryClient = useQueryClient();
  const course = courses.find(c => c.slot === selected);
  if (!course) return null;
  async function changeFeatured(value: string) {
    setSaving(true); setFeaturedFeedback('');
    try {
      const slot = await saveFeatured({ data: Number(value) });
      setFeaturedSlot(slot);
      queryClient.setQueryData(['admin-clay-cources'], { courses, featuredSlot: slot });
      await queryClient.invalidateQueries({ queryKey: ['clay-cources'] });
      setFeaturedFeedback('Utvald kurs är sparad.');
    } catch (error) { setFeaturedFeedback(error instanceof Error ? error.message : 'Kunde inte spara utvald kurs.'); }
    finally { setSaving(false); }
  }
  function update(changes: Partial<Course>) {
    setCourses(rows => courseSlots(rows.map(row => row.slot === selected ? { ...row, ...changes } : row)));
    setFeedback('');
  }
  async function upload(file: File | undefined) {
    if (!file) return;
    const extensions: Record<string, string> = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif' };
    const extension = extensions[file.type];
    if (!extension || file.size > 5 * 1024 * 1024) { setFeedback('Välj en PNG-, JPG-, WebP- eller GIF-bild på högst 5 MB.'); return; }
    setUploading(true); setFeedback('');
    const path = `${selected}/${crypto.randomUUID()}.${extension}`;
    try {
      const { error } = await supabase.storage.from('course-images').upload(path, file, { contentType: file.type });
      if (error) throw new Error('Kunde inte ladda upp bilden. Försök igen.');
      const { data: image, error: signingError } = await supabase.storage.from('course-images').createSignedUrl(path, 3600);
      if (signingError) throw new Error('Kunde inte läsa bilden. Försök igen.');
      update({ image_path: path, image_url: image.signedUrl });
      setFeedback('Bilden är uppladdad. Spara kursen för att visa den på sidan.');
    } catch (error) { setFeedback(error instanceof Error ? error.message : 'Kunde inte ladda upp bilden.'); }
    finally { setUploading(false); }
  }
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = courseSchema.safeParse(course);
    if (!parsed.success) { setFeedback(parsed.error.issues[0]?.message ?? 'Kontrollera uppgifterna.'); return; }
    setSaving(true); setFeedback('');
    try {
      await save({ data: parsed.data });
      queryClient.setQueryData(['admin-clay-cources'], { courses, featuredSlot });
      await queryClient.invalidateQueries({ queryKey: ['clay-cources'] });
      setFeedback('Kursen är sparad.');
    } catch (error) { setFeedback(error instanceof Error ? error.message : 'Kunde inte spara kursen.'); }
    finally { setSaving(false); }
  }
  return <div className="bg-background text-foreground">
    <SiteHeader admin />
    <main className="mx-auto max-w-6xl px-6 py-12">
      <Button asChild variant="link" className="mb-5 px-0"><Link to="/admin"><ArrowLeft />Till admin</Link></Button>
      <div className="flex flex-wrap items-center justify-between gap-5"><h1 className="text-4xl !font-normal !tracking-normal">Clay-Cources</h1><Button asChild variant="outline"><Link to="/clay-cources" target="_blank" rel="noopener noreferrer">Visa sidan<ExternalLink /></Link></Button></div>
      <div className="mt-8 max-w-md space-y-2">
        <Label htmlFor="featured-course">Utvald kurs överst på sidan</Label>
        <Select value={String(featuredSlot)} onValueChange={value => { void changeFeatured(value); }} disabled={saving || uploading}>
          <SelectTrigger id="featured-course"><SelectValue /></SelectTrigger>
          <SelectContent>{courses.map(item => <SelectItem key={item.slot} value={String(item.slot)}>{String(item.slot).padStart(2, '0')} · {item.title || `Kurs ${item.slot}`}</SelectItem>)}</SelectContent>
        </Select>
        {featuredFeedback && <p role="status" className="text-sm">{featuredFeedback}</p>}
      </div>
      <div className="mt-10 grid gap-10 lg:grid-cols-[240px_1fr]">
        <nav aria-label="Välj kurs" className="flex flex-col gap-1">{courses.map(item => <Button key={item.slot} variant={selected === item.slot ? 'default' : 'ghost'} disabled={saving || uploading} className="h-auto min-h-10 justify-start whitespace-normal rounded px-3 py-3 text-left" onClick={() => { setSelected(item.slot); setFeedback(''); }}><span className="shrink-0 font-mono text-xs">{String(item.slot).padStart(2, '0')}</span><span className="break-words">{item.title || `Kurs ${item.slot}`}{item.slot === featuredSlot ? ' · Utvald' : ''}</span></Button>)}</nav>
        <div>
          <form data-hs-do-not-collect="true" onSubmit={submit} className="space-y-6">
            <h2 className="text-2xl !font-normal !tracking-normal">{selected === featuredSlot ? 'Utvald kurs' : `Kurs ${selected}`}</h2>
            <div className="space-y-2"><Label htmlFor="course-title">Rubrik</Label><Input id="course-title" value={course.title} onChange={e => update({ title: e.target.value })} maxLength={160} /></div>
            <div className="space-y-2"><Label htmlFor="course-description">Kort beskrivning</Label><Textarea id="course-description" value={course.description} onChange={e => update({ description: e.target.value })} maxLength={600} rows={4} /></div>
            <div className="space-y-2"><Label htmlFor="course-link">YouTube-länk till filmen</Label><Input id="course-link" value={course.link} onChange={e => update({ link: e.target.value })} placeholder="https://www.youtube.com/watch?v=…" maxLength={2000} /></div>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="min-w-0 space-y-2"><Label id="course-text-left-label" htmlFor="course-text-left">Text under filmen · vänster kolumn</Label><CourseTextEditor key={`left-${selected}`} id="course-text-left" value={course.text_left} onChange={value => update({ text_left: value })} /></div>
              <div className="min-w-0 space-y-2"><Label id="course-text-right-label" htmlFor="course-text-right">Text under filmen · höger kolumn</Label><CourseTextEditor key={`right-${selected}`} id="course-text-right" value={course.text_right} onChange={value => update({ text_right: value })} /></div>
            </div>
            <Button asChild variant="outline" type="button"><Link to="/clay-cources/$slug" params={{ slug: course.slug }} target="_blank" rel="noopener noreferrer">Visa kurssidan<ExternalLink /></Link></Button>
            <div className="space-y-3"><Label htmlFor="course-image">Miniatyrbild</Label><Input id="course-image" type="file" accept="image/png,image/jpeg,image/webp,image/gif" disabled={uploading || saving} onChange={e => { void upload(e.target.files?.[0]); e.target.value = ''; }} /><div className="flex flex-wrap gap-3">{uploading && <span role="status" className="flex items-center gap-2 text-sm text-muted-foreground"><Upload size={16} />Laddar upp…</span>}{course.image_path && <Button type="button" variant="outline" size="sm" onClick={() => update({ image_path: '', image_url: '' })}><ImageOff />Ta bort bild</Button>}</div></div>
            <Button type="submit" disabled={saving || uploading}><Save />{saving ? 'Sparar…' : 'Spara kurs'}</Button>
            {feedback && <p role="status" className="text-sm">{feedback}</p>}
          </form>
          <div className="mt-10 max-w-md"><h3 className="mb-4 font-sans text-sm !tracking-normal">Förhandsvisning</h3><CourseCard course={course} featured={selected === featuredSlot} /></div>
        </div>
      </div>
    </main>
    <SiteFooter />
  </div>;
}