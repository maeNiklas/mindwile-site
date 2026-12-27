export type RoleLang = "sv" | "en";
export type RoleKey = "ceo" | "sales" | "specialist" | "revops";

type Item = { title: string; body: string };

export type RoleContent = {
  path: string;
  /** Short name used in the menu and on the home page cards. */
  name: string;
  /** One line on the home page card: the situation. */
  situation: string;
  /** One line on the home page card: what we do. */
  help: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  lead: string;
  pains: string[];
  helpItems: Item[];
  weDo: string[];
  youDo: string[];
  models: { name: string; text: string; to: string; cta: string }[];
  faq: { q: string; a: string }[];
};

export const roleOrder: RoleKey[] = ["ceo", "sales", "specialist", "revops"];

export const roles: Record<RoleLang, Record<RoleKey, RoleContent>> = {
  sv: {
    ceo: {
      path: "/for-vem/vd-grundare",
      name: "VD och grundare",
      situation: "Affärerna hänger på din kalender och ditt nätverk.",
      help: "Vi förbereder rätt bolag och ingångar varje vecka, så att du bara tar samtalen.",
      metaTitle: "För VD och grundare som säljer själva | Mindwile",
      metaDescription:
        "Du ska leda bolaget, inte leta kunder på kvällarna. Mindwile bygger ett system som förbereder nya affärer åt dig varje vecka, i er egen miljö.",
      eyebrow: "För VD och grundare",
      title: "Du ska leda bolaget — inte leta kunder på kvällarna.",
      lead:
        "I många bolag är det VD:n eller grundaren som drar in de flesta affärerna. Det fungerar så länge nätverket räcker och kalendern har luckor. Vi bygger ett system som förbereder nya affärer åt dig varje vecka, så att din tid går till de samtal som faktiskt kan bli affärer.",
      pains: [
        "Nya affärer kommer i vågor — när du har tid, inte när bolaget behöver dem",
        "Nätverket och rekommendationerna börjar ta slut",
        "Varje kontakt kräver research som du gör själv, ofta sent på kvällen",
        "Ingen annan i bolaget kan driva nykundsarbetet utan dig",
      ],
      helpItems: [
        { title: "Rätt bolag, varje vecka", body: "Vi kartlägger vilka bolag som kan köpa det ni säljer och lyfter fram de som är mest aktuella just nu. Du får en kort lista, inte ett register att gå igenom." },
        { title: "Ett skäl att höra av sig", body: "Systemet bevakar signaler som rekryteringar, ledningsbyten, expansion och nya projekt. Varje bolag kommer med en konkret ingång till samtalet." },
        { title: "Förarbetet är redan gjort", body: "Beslutsfattare, bakgrund och ett förslag på första meddelande är framtagna innan du tar kontakt. Du granskar, justerar och skickar." },
        { title: "Det fungerar även utan dig", body: "Allt byggs i er egen miljö och ert CRM, så att arbetet kan fördelas i teamet när bolaget växer." },
      ],
      weDo: [
        "Kartlägger er marknad och era bästa kundtyper",
        "Bygger och sköter flödena i Clay och ert CRM",
        "Bevakar signaler och prioriterar bolagen varje vecka",
        "Tar fram underlag och förslag på budskap",
      ],
      youDo: [
        "Berättar vad som kännetecknar era bästa kunder",
        "Granskar underlaget och ger återkoppling",
        "Tar kunddialogerna och affärerna",
      ],
      models: [
        { name: "Managed Services", text: "Passar dig bäst om du vill bli avlastad. Vi bygger systemet och sköter det så länge ni vill.", to: "/clay", cta: "Läs mer om Managed Services" },
      ],
      faq: [
        { q: "Behöver vi en säljavdelning?", a: "Nej. Upplägget är byggt för bolag där VD:n eller grundaren säljer själv. Systemet avlastar dig direkt." },
        { q: "Hur mycket tid tar det för mig?", a: "I början behöver vi din kunskap om era bästa kunder. Därefter handlar det främst om att granska underlaget och ta samtalen. Vi går igenom tidsbehovet innan start." },
        { q: "Stänger ni affärer åt oss?", a: "Nej. Vi tar fram rätt bolag och ingångar. Förtroendet och affären är din." },
      ],
    },
    sales: {
      path: "/for-vem/saljchef",
      name: "Säljchef och CCO",
      situation: "Teamet prioriterar på egen hand och resultatet är svårt att förklara.",
      help: "Vi bygger en gemensam prioritering för hela teamet, synlig i ert CRM.",
      metaTitle: "För säljchefer och CCO | Mindwile",
      metaDescription:
        "Ge hela säljteamet rätt bolag i rätt läge och visa varför resultatet ser ut som det gör. Mindwile bygger en gemensam prioritering i ert eget CRM.",
      eyebrow: "För säljchefer och CCO",
      title: "Ge hela teamet rätt bolag — och visa varför resultatet ser ut som det gör.",
      lead:
        "Som säljchef ansvarar du för ett resultat som flera personer skapar. Utmaningen är sällan att teamet jobbar för lite, utan att alla prioriterar på egen hand. Vi bygger en gemensam prioritering som matar hela teamet med bolag som är redo, och som går att följa i ert CRM.",
      pains: [
        "Varje säljare bygger sina egna listor efter eget huvud",
        "Det är svårt att förklara uppåt varför resultatet blev som det blev",
        "Säljarna lägger för mycket tid på research och för lite på samtal",
        "Nya säljare tar lång tid att komma igång",
      ],
      helpItems: [
        { title: "En gemensam prioritering", body: "Alla i teamet arbetar utifrån samma bild av vilka bolag som är mest aktuella just nu, baserat på er marknad och era signaler." },
        { title: "Signaler som ger rätt timing", body: "Nyanställda chefer, kapitaltillskott, teknikbyten och växande team bevakas löpande, så att säljarna hör av sig medan fönstret är öppet." },
        { title: "Synligt i ert CRM", body: "Bolag, kontakter och underlag hamnar där teamet redan arbetar. Du kan följa vad som händer och varför." },
        { title: "Snabbare start för nya säljare", body: "Med färdiga listor och underlag kommer nya säljare igång snabbare, utan att först bygga en egen pipeline från noll." },
      ],
      weDo: [
        "Kartlägger er marknad tillsammans med dig",
        "Bygger flödena och kopplar dem till ert CRM",
        "Bevakar signaler och prioriterar bolagen löpande",
        "Följer upp vad som leder till dialoger och affärer",
      ],
      youDo: [
        "Sätter mål och prioriteringar för teamet",
        "Ser till att teamet använder underlaget",
        "Ger återkoppling på kvaliteten",
      ],
      models: [
        { name: "Managed Services", text: "Vi bygger och sköter systemet åt teamet, så att du kan fokusera på att leda.", to: "/clay", cta: "Läs mer om Managed Services" },
        { name: "Built 4 you", text: "Vi bygger allt i er miljö och lämnar över, om ni vill driva det själva.", to: "/boka", cta: "Prata om Built 4 you" },
      ],
      faq: [
        { q: "Fungerar det med vårt CRM?", a: "Vi bygger i er befintliga miljö och kopplar ihop Clay med ert CRM. Vilka system ni använder går vi igenom innan start." },
        { q: "Hur snabbt ser vi något?", a: "De första skarpa flödena är normalt igång inom tre veckor." },
        { q: "Ersätter det säljarnas arbete?", a: "Nej. Det tar bort förarbetet så att säljarna kan lägga mer tid på kunddialoger." },
      ],
    },
    specialist: {
      path: "/for-vem/specialist",
      name: "Specialister och konsulter",
      situation: "Du ska bidra till nya affärer vid sidan av leveransen.",
      help: "Vi tar fram färdiga ingångar och säger till när det är läge att höra av sig.",
      metaTitle: "För specialister, konsulter och kundansvariga | Mindwile",
      metaDescription:
        "Bidra till nya affärer utan att det tar tid från leveransen. Mindwile tar fram ingångar och underlag så att du kan använda din expertis i samtalet.",
      eyebrow: "För specialister, konsulter och kundansvariga",
      title: "Bidra till nya affärer — utan att det tar tid från leveransen.",
      lead:
        "Du är expert på det ni levererar och förväntas också hjälpa till att skapa nya affärer. Men leveransen går alltid först. Vi tar hand om förarbetet, så att du kan använda din expertis där den gör mest nytta: i samtalet med kunden.",
      pains: [
        "Nykundsarbetet hamnar alltid sist i prioriteringen",
        "Du vet inte vilka bolag eller personer du borde höra av dig till",
        "Tidigare kunder och kontakter blir liggande",
        "Säljarbete känns obekvämt när det inte är din huvuduppgift",
      ],
      helpItems: [
        { title: "Färdiga ingångar", body: "Du får förslag på bolag och personer där din kompetens är relevant just nu, med ett konkret skäl att höra av dig." },
        { title: "Påminnelser när det är läge", body: "Systemet håller koll på tidigare kunder och kontakter och flaggar när något händer hos dem, till exempel ett nytt projekt eller en ny roll." },
        { title: "Underlag med din röst", body: "Bakgrund och förslag på meddelande tas fram åt dig. Du lägger till din expertis, och tonen blir din egen." },
        { title: "Lite tid, regelbundet", body: "Arbetet är upplagt så att det räcker med en kort stund i veckan för att hålla dialogerna igång." },
      ],
      weDo: [
        "Tar reda på var din kompetens behövs just nu",
        "Bevakar tidigare kunder och kontakter",
        "Tar fram bakgrund och förslag på meddelanden",
        "Håller ihop uppföljningar och nästa steg",
      ],
      youDo: [
        "Berättar vilka uppdrag du vill ha fler av",
        "Väljer vilka ingångar du vill använda",
        "Tar samtalen som expert",
      ],
      models: [
        { name: "Managed Services", text: "Vi bygger och sköter systemet, så att du och dina kollegor bara behöver ta samtalen.", to: "/clay", cta: "Läs mer om Managed Services" },
      ],
      faq: [
        { q: "Måste jag bli säljare?", a: "Nej. Du får underlag och ingångar som gör det naturligt att höra av dig som expert, inte som säljare." },
        { q: "Hur mycket tid behöver jag lägga?", a: "Det bestäms utifrån er ambitionsnivå. Upplägget är byggt för att fungera vid sidan av leveransen." },
        { q: "Fungerar det för hela teamet?", a: "Ja. Flera specialister kan få egna ingångar utifrån sina kompetensområden." },
      ],
    },
    revops: {
      path: "/for-vem/marknad-revops",
      name: "Marknad och RevOps",
      situation: "Ni vill bygga själva men saknar tid eller kompetens.",
      help: "Vi bygger och lämnar över, eller placerar en GTM Engineer i ert team.",
      metaTitle: "För marknadschefer och RevOps | Mindwile",
      metaDescription:
        "Bygg en egen motor för nya affärer med Clay. Mindwile bygger lösningen och lämnar över, eller placerar en GTM Engineer i ert team.",
      eyebrow: "För marknadschefer och RevOps",
      title: "Bygg en egen motor för nya affärer — med rätt kompetens från start.",
      lead:
        "Du vill äga arbetssättet internt men saknar tid eller erfarenhet av Clay och automatisering. Vi kan bygga lösningen och lämna över den, eller placera en GTM Engineer i ert team som bygger tillsammans med er.",
      pains: [
        "Data om bolag och personer är spridd, ofullständig eller inaktuell",
        "Det är svårt att veta vilka signaler som faktiskt leder till affärer",
        "Marknad och sälj arbetar inte utifrån samma prioritering",
        "Ni har verktygen men inte tiden eller kunskapen att bygga flödena",
      ],
      helpItems: [
        { title: "Komplett och aktuell data", body: "Vi kompletterar bolag och kontakter i ert CRM och håller uppgifterna uppdaterade automatiskt." },
        { title: "Signaler som går att mäta", body: "Vi sätter upp bevakning av de signaler som är relevanta för er och följer vilka som leder till dialoger och affärer." },
        { title: "Samma prioritering för marknad och sälj", body: "Poängsättning och prioritering byggs in i flödena, så att båda team arbetar utifrån samma bild av marknaden." },
        { title: "Kompetensen stannar hos er", body: "Med Built 4 you lämnar vi över en färdig lösning. Med en GTM Engineer bygger vi tillsammans med ert team, så att kunskapen stannar internt." },
      ],
      weDo: [
        "Bygger flödena i Clay och kopplar dem till ert CRM",
        "Sätter upp datakällor, signaler och poängsättning",
        "Dokumenterar och lämnar över, eller bygger tillsammans med er",
        "Delar metoder och arbetssätt med ert team",
      ],
      youDo: [
        "Väljer miljö, verktyg och prioriteringar",
        "Avsätter någon som tar över eller bygger med oss",
        "Driver och vidareutvecklar lösningen",
      ],
      models: [
        { name: "Built 4 you", text: "Vi bygger hela lösningen i er miljö och lämnar över. Ni driver den vidare själva.", to: "/boka", cta: "Prata om Built 4 you" },
        { name: "GTM Engineer", text: "En erfaren GTM Engineer arbetar i ert team på deltid, heltid eller i ett projekt.", to: "/gtm-engineers", cta: "Läs om GTM Engineers" },
      ],
      faq: [
        { q: "Vilka verktyg bygger ni i?", a: "Främst Clay, kopplat till ert CRM och till AI-modeller som Claude och OpenAI." },
        { q: "Kan vi ta över helt efteråt?", a: "Ja. Med Built 4 you installeras lösningen i er egen miljö och ni vidareutvecklar den själva." },
        { q: "Vad är skillnaden mot att hyra en GTM Engineer?", a: "Built 4 you är ett avgränsat bygge som vi lämnar över. En GTM Engineer arbetar i ert team och bygger tillsammans med er, på deltid, heltid eller i ett projekt." },
      ],
    },
  },
  en: {
    ceo: {
      path: "/en/for/ceo-founder",
      name: "CEOs and founders",
      situation: "New business depends on your calendar and your network.",
      help: "We prepare the right companies and openings every week, so you only take the conversations.",
      metaTitle: "For CEOs and founders who sell themselves | Mindwile",
      metaDescription:
        "You should be running the company, not hunting for customers at night. Mindwile builds a system that prepares new business for you every week, in your own environment.",
      eyebrow: "For CEOs and founders",
      title: "You should be running the company — not hunting for customers at night.",
      lead:
        "In many companies the CEO or founder brings in most of the deals. That works as long as the network lasts and the calendar has gaps. We build a system that prepares new business for you every week, so your time goes to the conversations that can actually turn into deals.",
      pains: [
        "New business comes in waves — when you have time, not when the company needs it",
        "Your network and referrals are starting to run dry",
        "Every outreach needs research you do yourself, often late at night",
        "Nobody else in the company can drive new business without you",
      ],
      helpItems: [
        { title: "The right companies, every week", body: "We map which companies can buy what you sell and highlight the ones that are most relevant right now. You get a short list, not a database to work through." },
        { title: "A reason to get in touch", body: "The system monitors signals such as hiring, leadership changes, expansion and new projects. Every company comes with a concrete opening for the conversation." },
        { title: "The groundwork is already done", body: "Decision makers, background and a suggested first message are ready before you reach out. You review, adjust and send." },
        { title: "It works without you too", body: "Everything is built in your own environment and CRM, so the work can be shared across the team as the company grows." },
      ],
      weDo: [
        "Map your market and your best customer types",
        "Build and run the workflows in Clay and your CRM",
        "Monitor signals and prioritise companies every week",
        "Prepare background and suggested messages",
      ],
      youDo: [
        "Tell us what defines your best customers",
        "Review the material and give feedback",
        "Take the conversations and close the deals",
      ],
      models: [
        { name: "Managed Services", text: "Best if you want the work taken off your plate. We build the system and run it for as long as you want.", to: "/en/clay", cta: "Read more about Managed Services" },
      ],
      faq: [
        { q: "Do we need a sales department?", a: "No. The setup is built for companies where the CEO or founder handles sales. The system takes work off your plate from day one." },
        { q: "How much of my time does it take?", a: "At the start we need your knowledge of your best customers. After that it is mainly about reviewing the material and taking the conversations. We agree on the time needed before we start." },
        { q: "Do you close deals for us?", a: "No. We find the right companies and openings. The trust and the deal are yours." },
      ],
    },
    sales: {
      path: "/en/for/sales-leader",
      name: "Sales leaders and CCOs",
      situation: "Everyone prioritises on their own and results are hard to explain.",
      help: "We build one shared prioritisation for the whole team, visible in your CRM.",
      metaTitle: "For sales leaders and CCOs | Mindwile",
      metaDescription:
        "Give your whole sales team the right companies at the right moment and show why results look the way they do. Mindwile builds a shared prioritisation in your own CRM.",
      eyebrow: "For sales leaders and CCOs",
      title: "Give the whole team the right companies — and show why results look the way they do.",
      lead:
        "As a sales leader you are responsible for results that several people create. The challenge is rarely that the team works too little, but that everyone prioritises on their own. We build a shared prioritisation that feeds the whole team with companies that are ready, and that you can follow in your CRM.",
      pains: [
        "Every rep builds their own lists their own way",
        "It is hard to explain upwards why the results turned out as they did",
        "Reps spend too much time on research and too little on conversations",
        "New reps take a long time to ramp up",
      ],
      helpItems: [
        { title: "One shared prioritisation", body: "Everyone on the team works from the same picture of which companies are most relevant right now, based on your market and your signals." },
        { title: "Signals that give the right timing", body: "New leaders, funding rounds, technology changes and growing teams are monitored continuously, so reps reach out while the window is open." },
        { title: "Visible in your CRM", body: "Companies, contacts and background end up where the team already works. You can follow what happens and why." },
        { title: "Faster ramp-up for new reps", body: "With ready-made lists and background, new reps get going faster, without first building their own pipeline from scratch." },
      ],
      weDo: [
        "Map your market together with you",
        "Build the workflows and connect them to your CRM",
        "Monitor signals and prioritise companies continuously",
        "Track what leads to conversations and deals",
      ],
      youDo: [
        "Set goals and priorities for the team",
        "Make sure the team uses the material",
        "Give feedback on the quality",
      ],
      models: [
        { name: "Managed Services", text: "We build and run the system for the team, so you can focus on leading.", to: "/en/clay", cta: "Read more about Managed Services" },
        { name: "Built 4 you", text: "We build everything in your environment and hand it over, if you want to run it yourselves.", to: "/en/contact", cta: "Discuss Built 4 you" },
      ],
      faq: [
        { q: "Does it work with our CRM?", a: "We build in your existing environment and connect Clay to your CRM. We go through which systems you use before we start." },
        { q: "How soon will we see something?", a: "The first live workflows are normally up and running within three weeks." },
        { q: "Does it replace the reps' work?", a: "No. It removes the groundwork so reps can spend more time in conversations with customers." },
      ],
    },
    specialist: {
      path: "/en/for/specialist",
      name: "Specialists and consultants",
      situation: "You are expected to bring in business alongside delivery.",
      help: "We prepare ready-made openings and tell you when it is time to get in touch.",
      metaTitle: "For specialists, consultants and account managers | Mindwile",
      metaDescription:
        "Contribute to new business without taking time from delivery. Mindwile prepares openings and background so you can use your expertise in the conversation.",
      eyebrow: "For specialists, consultants and account managers",
      title: "Contribute to new business — without taking time from delivery.",
      lead:
        "You are an expert in what you deliver and are also expected to help create new business. But delivery always comes first. We take care of the groundwork, so you can use your expertise where it matters most: in the conversation with the customer.",
      pains: [
        "New business always ends up last on the list",
        "You do not know which companies or people you should contact",
        "Past clients and contacts are left untouched",
        "Selling feels awkward when it is not your main job",
      ],
      helpItems: [
        { title: "Ready-made openings", body: "You get suggestions of companies and people where your expertise is relevant right now, with a concrete reason to get in touch." },
        { title: "Reminders when the time is right", body: "The system keeps track of past clients and contacts and flags when something happens, such as a new project or a new role." },
        { title: "Material in your own voice", body: "Background and a suggested message are prepared for you. You add your expertise, and the tone stays your own." },
        { title: "A little time, regularly", body: "The work is set up so that a short slot each week is enough to keep conversations going." },
      ],
      weDo: [
        "Find out where your expertise is needed right now",
        "Monitor past clients and contacts",
        "Prepare background and suggested messages",
        "Keep follow-ups and next steps together",
      ],
      youDo: [
        "Tell us which assignments you want more of",
        "Choose which openings to use",
        "Take the conversations as the expert",
      ],
      models: [
        { name: "Managed Services", text: "We build and run the system, so you and your colleagues only need to take the conversations.", to: "/en/clay", cta: "Read more about Managed Services" },
      ],
      faq: [
        { q: "Do I have to become a salesperson?", a: "No. You get material and openings that make it natural to reach out as an expert, not as a salesperson." },
        { q: "How much time do I need to spend?", a: "That depends on your level of ambition. The setup is designed to work alongside delivery." },
        { q: "Does it work for the whole team?", a: "Yes. Several specialists can get their own openings based on their areas of expertise." },
      ],
    },
    revops: {
      path: "/en/for/marketing-revops",
      name: "Marketing and RevOps",
      situation: "You want to build it yourselves but lack the time or skills.",
      help: "We build it and hand it over, or place a GTM Engineer in your team.",
      metaTitle: "For marketing leaders and RevOps | Mindwile",
      metaDescription:
        "Build your own engine for new business with Clay. Mindwile builds the solution and hands it over, or places a GTM Engineer in your team.",
      eyebrow: "For marketing leaders and RevOps",
      title: "Build your own engine for new business — with the right skills from the start.",
      lead:
        "You want to own the way of working internally but lack the time or experience with Clay and automation. We can build the solution and hand it over, or place a GTM Engineer in your team who builds alongside you.",
      pains: [
        "Data on companies and people is scattered, incomplete or out of date",
        "It is hard to know which signals actually lead to deals",
        "Marketing and sales do not work from the same priorities",
        "You have the tools but not the time or know-how to build the workflows",
      ],
      helpItems: [
        { title: "Complete, up-to-date data", body: "We complete companies and contacts in your CRM and keep the information updated automatically." },
        { title: "Signals you can measure", body: "We set up monitoring of the signals that matter to you and track which ones lead to conversations and deals." },
        { title: "Shared priorities for marketing and sales", body: "Scoring and prioritisation are built into the workflows, so both teams work from the same picture of the market." },
        { title: "The expertise stays with you", body: "With Built 4 you we hand over a finished solution. With a GTM Engineer we build alongside your team, so the knowledge stays in-house." },
      ],
      weDo: [
        "Build the workflows in Clay and connect them to your CRM",
        "Set up data sources, signals and scoring",
        "Document and hand over, or build together with you",
        "Share methods and ways of working with your team",
      ],
      youDo: [
        "Choose environment, tools and priorities",
        "Assign someone to take over or build with us",
        "Run and develop the solution",
      ],
      models: [
        { name: "Built 4 you", text: "We build the whole solution in your environment and hand it over. You run it from there.", to: "/en/contact", cta: "Discuss Built 4 you" },
        { name: "GTM Engineer", text: "An experienced GTM Engineer works in your team part-time, full-time or on a project.", to: "/en/gtm-engineers", cta: "Read about GTM Engineers" },
      ],
      faq: [
        { q: "Which tools do you build in?", a: "Mainly Clay, connected to your CRM and to AI models such as Claude and OpenAI." },
        { q: "Can we take over completely afterwards?", a: "Yes. With Built 4 you the solution is installed in your own environment and you develop it further yourselves." },
        { q: "How is that different from hiring a GTM Engineer?", a: "Built 4 you is a defined build that we hand over. A GTM Engineer works in your team and builds alongside you, part-time, full-time or on a project." },
      ],
    },
  },
};
