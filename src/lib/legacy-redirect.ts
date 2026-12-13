export function legacyHomepageRedirect(request: Request): Response | null {
  const pathname = new URL(request.url).pathname;
  const retiredPaths = [
    '/ai_meeting_follow_up_email',
    '/home',
    '/revgen_5',
    '/aktivera-email-till-smartlead',
    '/samtal-om-dataanalys-och-att-anvanda-data-for-att-fatta-beslut',
  ];
  if (!retiredPaths.some(path => pathname === path || pathname === `${path}/`)) return null;
  return new Response(null, { status: 301, headers: { Location: '/' } });
}