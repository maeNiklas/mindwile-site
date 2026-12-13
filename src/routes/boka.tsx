import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";
import { useEffect } from "react";
import { MeetingCalendar } from "@/components/meeting-calendar";

export const Route = createFileRoute("/boka")({
  head: () => ({
    meta: [
      { title: "Boka ett samtal med Niklas | mindwile" },
      { name: "description", content: "Boka 30 minuter för att titta på var ni står och vad ett systemdrivet arbetssätt skulle innebära för er." },
      { property: "og:title", content: "Boka ett samtal" },
      { property: "og:description", content: "30 minuter, ingen förberedelse, bara ett bra samtal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BokaPage,
});

function BokaPage() {

  useEffect(() => {
    const hsFormScript = document.createElement("script");
    hsFormScript.src = "https://js.hsforms.net/forms/embed/7316492.js";
    hsFormScript.defer = true;
    document.body.appendChild(hsFormScript);

    const relabel = () => {
      document
        .querySelectorAll<HTMLInputElement | HTMLButtonElement>(
          '.hs-form-frame input[type="submit"], .hs-form-frame button[type="submit"]'
        )
        .forEach((el) => {
          if (el instanceof HTMLInputElement) {
            if (el.value !== "Skicka") el.value = "Skicka";
          } else if (el.textContent !== "Skicka") {
            el.textContent = "Skicka";
          }
        });
    };
    const observer = new MutationObserver(relabel);
    observer.observe(document.body, { childList: true, subtree: true });
    relabel();

    return () => {
      observer.disconnect();
      document.body.removeChild(hsFormScript);
    };
  }, []);




  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />

      <section className="mx-auto max-w-6xl px-6 pt-16 pb-8">
        <Eyebrow>Boka möte</Eyebrow>
        <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl leading-[1.05]">
          Boka ett <span className="italic-accent">samtal</span> med Niklas.
        </h1>
        <p className="mt-5 max-w-2xl text-muted-foreground leading-relaxed">
          Välj en tid som passar dig i kalendern nedan. Vi tar 30 minuter,
          tittar på var ni står idag och vad ett systemdrivet arbetssätt
          skulle innebära för er.
        </p>
      </section>

      <section className="bg-white"><div className="mx-auto max-w-5xl px-6 pb-24">
        <MeetingCalendar />

        <div className="mt-10 grid gap-6 md:grid-cols-2 items-start">
          <div>
            <Eyebrow>Prata med oss</Eyebrow>
            <h2 className="mt-5 text-3xl">
              Låt oss ta ett <span className="italic-accent">samtal</span>.
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Berätta var ni står idag så tittar vi tillsammans på hur ett
              operativsystem för försäljning skulle se ut för just er. Inget
              säljsnack, bara ett bra samtal.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-ember/15 text-ember flex items-center justify-center">✉</span>
              <a href="mailto:info@mindwile.com" className="text-foreground font-medium hover:text-ember">info@mindwile.com</a>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <div
              className="hs-form-frame"
              data-region="na1"
              data-form-id="5a102661-94d0-44cb-b4b8-2296a9606bad"
              data-portal-id="7316492"
            />
          </div>
        </div>
      </div></section>

      <SiteFooter />
    </div>
  );
}

