import { useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { ArrowRight, Check, LockKeyhole } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { courseInterestSchema } from '@/lib/course-interest-schema';
import { COURSE_COUNT } from '@/lib/courses-schema';
import { submitCourseInterest } from '@/lib/course-interest.functions';

export function CourseInterest({ variant = 'section' }: { variant?: 'section' | 'locked-card' }) {
  const submit = useServerFn(submitCourseInterest);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = courseInterestSchema.safeParse({ email });
    if (!parsed.success) { setError('Ange en giltig e-postadress.'); return; }
    setError('');
    setState('sending');
    try {
      await submit({ data: parsed.data });
      setState('done');
      setEmail('');
    } catch {
      setError('Kunde inte spara ditt intresse. Försök igen.');
      setState('idle');
    }
  }

  const contactDialog = <Dialog>
        <DialogTrigger asChild><Button className={variant === 'locked-card' ? 'mt-5 w-full' : 'shrink-0'}>{variant === 'locked-card' ? 'Kontakta oss för att öppna' : 'Kontakta oss'} <ArrowRight className="size-4" /></Button></DialogTrigger>
        <DialogContent className="w-[calc(100%-2rem)] rounded-sm">
          <DialogHeader>
            <DialogTitle className="font-serif text-3xl !font-normal">Öppna fler kurser i Clay</DialogTitle>
            <DialogDescription>Vill du öppna fler kurser? Lämna din e-postadress så kontaktar vi dig.</DialogDescription>
          </DialogHeader>
          {state === 'done' ? <div role="status" className="py-6">
            <Check className="mb-3 size-6 text-primary" />
            <p className="font-medium">Tack för ditt intresse!</p>
            <p className="mt-2 text-sm text-muted-foreground">Vi har tagit emot din e-postadress.</p>
          </div> : <form onSubmit={onSubmit} noValidate className="space-y-5 pt-3">
            <div>
              <Label htmlFor="course-interest-email">E-postadress</Label>
              <Input id="course-interest-email" type="email" autoComplete="email" maxLength={254} required value={email} onChange={event => setEmail(event.target.value)} aria-invalid={Boolean(error)} aria-describedby={error ? 'course-interest-error' : undefined} className="mt-2 h-11" />
              {error && <p id="course-interest-error" role="alert" className="mt-2 text-sm text-destructive">{error}</p>}
            </div>
            <Button type="submit" disabled={state === 'sending'} className="w-full">{state === 'sending' ? 'Skickar…' : 'Jag är intresserad'} <ArrowRight className="size-4" /></Button>
          </form>}
        </DialogContent>
      </Dialog>;

  if (variant === 'locked-card') return <article className="h-full overflow-hidden rounded border border-border bg-card text-card-foreground">
    <div className="relative flex aspect-video items-center justify-center bg-secondary">
      <span className="absolute left-5 top-4 font-mono text-xs text-muted-foreground">03</span>
      <div className="flex flex-col items-center gap-3">
        <span className="flex size-14 items-center justify-center rounded-full border border-border bg-background text-muted-foreground"><LockKeyhole className="size-6" aria-hidden /></span>
        <span className="font-mono text-xs uppercase text-muted-foreground">Låst kurs</span>
      </div>
    </div>
    <div className="p-6">
      <div className="mb-3 flex items-center justify-between gap-3 font-mono text-xs text-muted-foreground"><span>KURS 03 AV {COURSE_COUNT}</span><LockKeyhole size={14} aria-hidden /></div>
      <h2 className="break-words text-2xl !font-normal !tracking-normal leading-tight">Öppna fler kurser</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Den här kursen är låst. Kontakta oss för att öppna den och ta nästa steg i Clay.</p>
      {contactDialog}
    </div>
  </article>;

  return <section className="border-t border-border bg-muted/40">
    <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 py-14 md:flex-row md:items-center">
      <div className="max-w-xl">
        <p className="font-mono text-xs uppercase text-muted-foreground">Nästa steg i Clay</p>
        <h2 className="mt-4 text-3xl !font-normal !tracking-normal">Vill du öppna fler kurser?</h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">Kontakta oss så berättar vi hur du kan öppna fler kurser och komma vidare i Clay.</p>
      </div>
      {contactDialog}
    </div>
  </section>;
}