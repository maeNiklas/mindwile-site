import { useEffect } from "react";
import { useRouterState } from '@tanstack/react-router';

const KEY = "mw-cookie-consent";
type Consent = "all" | "necessary";

const SNITCHER =
  '!function(e){"use strict";var t=e&&e.namespace;if(t&&e.profileId&&e.cdn){var i=window[t];if(i&&Array.isArray(i)||(i=window[t]=[]),!i.initialized&&!i._loaded)if(i._loaded)console&&console.warn("[Radar] Duplicate initialization attempted");else{i._loaded=!0;["track","page","identify","group","alias","ready","debug","on","off","once","trackClick","trackSubmit","trackLink","trackForm","pageview","screen","reset","register","setAnonymousId","addSourceMiddleware","addIntegrationMiddleware","addDestinationMiddleware","giveCookieConsent"].forEach((function(e){var a;i[e]=(a=e,function(){var e=window[t];if(e.initialized)return e[a].apply(e,arguments);var i=[].slice.call(arguments);return i.unshift(a),e.push(i),e})})),-1===e.apiEndpoint.indexOf("http")&&(e.apiEndpoint="https://"+e.apiEndpoint),i.bootstrap=function(){var t,i=document.createElement("script");i.async=!0,i.type="text/javascript",i.id="__radar__",i.setAttribute("data-settings",JSON.stringify(e)),i.src=[-1!==(t=e.cdn).indexOf("http")?"":"https://",t,"/releases/latest/radar.min.js"].join("");var a=document.scripts[0];a.parentNode.insertBefore(i,a)},i.bootstrap()}}else"undefined"!=typeof console&&console.error("[Radar] Configuration incomplete")}({"apiEndpoint":"radar.snitcher.com","cdn":"cdn.snitcher.com","namespace":"Snitcher","profileId":"8428715"});';

let statsLoaded = false;
let persLoaded = false;
function addScript(src: string, id?: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  if (id) s.id = id;
  document.body.appendChild(s);
}

type Prefs = { stats: boolean; pers: boolean };

function apply(p: Prefs) {
  if (p.stats && !statsLoaded) {
    statsLoaded = true;
    const w = window as unknown as { dataLayer: unknown[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    addScript("https://www.googletagmanager.com/gtm.js?id=GTM-KM6TP43");
  }
  if (p.pers && !persLoaded) {
    persLoaded = true;
    const w2 = window as unknown as { pulse?: ((...a: unknown[]) => void) & { q?: unknown[] } };
    w2.pulse = w2.pulse || function (...a: unknown[]) { (w2.pulse!.q = w2.pulse!.q || []).push(a); };
    const ps = document.createElement("script");
    ps.async = true;
    ps.src = "https://cdn.menoinfra.com/p/115210e1-c128-43f1-8d18-1bc5949af226.js";
    document.head.appendChild(ps);
    const sn = document.createElement("script");
    sn.text = SNITCHER;
    document.body.appendChild(sn);
    addScript("https://static.claydar.com/init.v1.js?id=cSk0Jio25W");
  }
}

export function CookieConsent() {
  const pathname = useRouterState({ select: state => state.location.pathname });
  // The consent dialog is removed; tracking scripts load on every page.
  useEffect(() => { apply({ stats: true, pers: true }); }, [pathname]);
  return null;
}

