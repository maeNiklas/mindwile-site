import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Lang } from '@/components/site';

export function PxllinkAnimation({ lang, src, poster }: { lang: Lang; src: string; poster: string }) {
  const en = lang === 'en';
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPlaying(!preference.matches);
    sync();
    preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  const label = en ? (playing ? 'Pause animation' : 'Play animation') : (playing ? 'Pausa animation' : 'Spela animation');
  return <figure className="mx-auto mt-8 max-w-4xl">
    <img
      src={playing ? src : poster}
      alt={en ? 'pxllink connects LinkedIn data, your AI assistant, CRM and Clay to find relevant contacts and a way into the next conversation.' : 'pxllink kopplar ihop LinkedIn-data, er AI-assistent, CRM och Clay för att hitta relevanta kontakter och en ingång till nästa dialog.'}
      className="block h-auto w-full"
    />
    <div className="mt-3 flex justify-end">
      <Button variant="outline" size="icon" aria-label={label} title={label} aria-pressed={playing} onClick={() => setPlaying(value => !value)}>
        {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
      </Button>
    </div>
  </figure>;
}