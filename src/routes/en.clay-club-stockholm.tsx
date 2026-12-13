import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader, SiteFooter, Eyebrow } from "@/components/site";

const TITLE = "Clay Club Stockholm × Mentimeter 16 Nov | Mindwile";
const DESC =
  "Monday 16 November, 18:00–21:00 at Mentimeter, Tulegatan 11. See Mentimeter’s custom-built GTM workspace and discuss with other GTM practitioners. Register here.";

export const Route = createFileRoute("/en/clay-club-stockholm")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://mindwile.com/en/clay-club-stockholm" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://mindwile.com/en/clay-club-stockholm" }],
  }),
  component: ClayClubPage,
});

const AGENDA = [
  ["18:00", "Doors open, drinks and introductions"],
  ["18:30", "Welcome to Clay Club Stockholm"],
  ["18:40", "Inside Mentimeter’s GTM workspace"],
  ["19:00", "First roundtable"],
  ["19:30", "Switch tables"],
  ["19:40", "Second roundtable"],
  ["20:10", "Key takeaways, then drinks and networking"],
  ["21:00", "Close"],
];

const PEOPLE = [
  ["Fredrik Nordström", "Mentimeter", "Leads Revenue Operations at Mentimeter, with a background in business development and product-led growth. A former entrepreneur who still rolls up his sleeves — and does a lot of vibe coding."],
  ["Munnawar Hashim", "Head of Community, Clay", "Educator and technology enthusiast focused on education, equality and sustainability. Host for the evening."],
  ["Niklas Gustavsson", "Mindwile", "Founder of Mindwile, Sweden’s first Clay Agency, and author of a book on data-driven marketing. 3.5 years of daily, hands-on Clay experience."],
  ["Jesper Petersson", "Clay Club Stockholm", "Has worked with Clay in several roles. Ask him about Clay for advertising and his eyes light up."],
];

function ClayClubPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader lang="en" />

      <section className="mx-auto max-w-6xl px-6 pt-16 pb-16 !mt-0 grid gap-12 lg:grid-cols-[1fr_600px] items-start">
        <div>
          <Eyebrow>Event · Monday 16 November · 18:00–21:00</Eyebrow>
          <h1 className="mt-6 text-4xl md:text-5xl leading-[1.08]">
            Clay Club Stockholm × Mentimeter: <span className="italic-accent">Building the next GTM workspace</span>
          </h1>
          <p className="mt-8 text-lg leading-relaxed text-muted-foreground">
            Clay is one of the most powerful GTM tools on the market, but with great power comes great responsibility.
            What happens when a GTM team builds around its own signals, decisions and workflows instead
            of adding yet another prospecting list?
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Join Clay Club Stockholm at Mentimeter for a look inside a real system under
            development — and a room full of practitioners comparing what they are building next.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-6 text-sm">
            <div><dt className="text-muted-foreground">When</dt><dd className="mt-1">Monday 16 November<br />18.00–21.00</dd></div>
            <div><dt className="text-muted-foreground">Where</dt><dd className="mt-1">Mentimeter<br />Tulegatan 11, 113 53 Stockholm</dd></div>
          </dl>
          <p className="mt-6 text-sm text-muted-foreground">Registration requires approval from the organiser.</p>
        </div>
        <div id="anmalan" className="scroll-mt-24">
          <iframe
            src="https://luma.com/embed/event/evt-cp5Gcru5mNBgSVo/simple"
            title="Register for Clay Club Stockholm"
            className="w-full h-[820px] rounded border border-border bg-background"
            allow="fullscreen; payment"
            tabIndex={0}
          />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 border-t border-border grid gap-12 md:grid-cols-2">
        <div>
          <Eyebrow>What you get</Eyebrow>
          <h2 className="mt-4 text-2xl md:text-3xl">Inside Mentimeter’s PLG workspace</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Mentimeter shows the custom internal app their GTM team is building for product-led
            sales. It brings together activity from their own product, account and prospect signals and
            outreach workflows in a view shaped around how the team actually works. Fredrik also shows a path
            from searches in Claude and Clay to adding people to the workspace — a glimpse of what
            becomes possible when a GTM team can build its own tools.
          </p>
        </div>
        <div>
          <Eyebrow>Two conversations, two tables</Eyebrow>
          <h2 className="mt-4 text-2xl md:text-3xl">Moderated roundtables</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            After the demo, join a small, moderated discussion with other GTM practitioners. Everyone contributes;
            the moderator keeps the conversation going rather than giving a presentation. Then switch tables, meet
            a new group and explore a new question.
          </p>
          <p className="mt-4 leading-relaxed">
            Bring something you are testing, an unsolved problem or a strong opinion. Drinks and food
            are available while the conversations continue.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 border-t border-border">
        <Eyebrow>Agenda</Eyebrow>
        <ul className="mt-8 divide-y divide-border border-y border-border">
          {AGENDA.map(([t, d]) => (
            <li key={t} className="flex gap-8 py-4">
              <span className="font-mono text-sm text-muted-foreground w-14">{t}</span>
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-6 pt-16 pb-24 border-t border-border">
        <Eyebrow>Speakers and hosts</Eyebrow>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {PEOPLE.map(([name, role, bio]) => (
            <div key={name} className="border border-border rounded p-6">
              <div className="text-xl">{name}</div>
              <div className="text-sm text-muted-foreground">{role}</div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{bio}</p>
            </div>
          ))}
        </div>
      </section>

      <SiteFooter lang="en" />
    </div>
  );
}
