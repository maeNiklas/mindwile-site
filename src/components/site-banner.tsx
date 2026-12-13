import { useQuery } from '@tanstack/react-query';
import { getPublicBanner } from '@/lib/banner.functions';
import { isSafeBannerLink } from '@/lib/banner-schema';
import { useRouterState } from '@tanstack/react-router';
import { siteLanguageDestination } from '@/lib/site-language';

export function SiteBanner() {
  const pathname = useRouterState({ select: state => state.location.pathname });
  const { data } = useQuery({ queryKey: ['site-banner'], queryFn: () => getPublicBanner(), staleTime: 0, refetchInterval: 60000 });
  if (!data?.enabled || !data.text || !isSafeBannerLink(data.link)) return null;
  const translatedLink = pathname.startsWith('/en') && data.link.startsWith('/') ? siteLanguageDestination(data.link, 'en') : data.link;
  return <a href={translatedLink === '/en' && data.link !== '/' ? data.link : translatedLink} className="block bg-ink text-ink-foreground px-6 py-3 text-center text-sm font-medium leading-relaxed break-words hover:underline underline-offset-4">{data.text}</a>;
}