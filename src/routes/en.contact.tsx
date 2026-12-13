import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";
import { useEffect } from "react";
import { MeetingCalendar } from "@/components/meeting-calendar";

export const Route = createFileRoute("/en/contact")({
  head: () => ({
    meta: [
      { title: "Book a call with Niklas | mindwile" },
      { name: "description", content: "Book 30 minutes to look at where you stand and what a systems-driven way of working would mean for you." },
      { property: "og:title", content: "Book a call" },
      { property: "og:description", content: "30 minutes, no preparation needed, just a good conversation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {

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
            if (el.value !== "Send") el.value = "Send";
          } else if (el.textContent !== "Send") {
            el.textContent = "Send";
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
      <SiteHeader lang="en" />

      <section className="mx-auto max-w-6xl px-6 pt-16 pb-8">
        <Eyebrow>Book a meeting</Eyebrow>
        <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl leading-[1.05]">
          Book a <span className="italic-accent">call</span> with Niklas.
        </h1>
        <p className="mt-5 max-w-2xl text-muted-foreground leading-relaxed">
          Pick a time that suits you in the calendar below. We'll take 30
          minutes to look at where you stand today and what a systems-driven
          way of working would mean for you.
        </p>
      </section>

      <section className="bg-white"><div className="mx-auto max-w-5xl px-6 pb-24">
        <MeetingCalendar lang="en" />

        <div className="mt-10 grid gap-6 md:grid-cols-2 items-start">
          <div>
            <Eyebrow>Talk to us</Eyebrow>
            <h2 className="mt-5 text-3xl">
              Let's have a <span className="italic-accent">conversation</span>.
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Tell us where you stand today and we'll look together at what a
              systems-driven sales engine would look like for you. No sales
              pitch, just a good conversation.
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

      <SiteFooter lang="en" />
    </div>
  );
}
