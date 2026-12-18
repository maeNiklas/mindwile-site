/** Registry of personal one-recipient pages. Server-only so recipient names never reach public bundles. */
export type PersonalPage = { path: string; company: string; recipient: string; created: string };

export const personalPages: PersonalPage[] = [
  {
    path: "/s/spinit-gtm-7f4c9e2b",
    company: "Spinit",
    recipient: "Martin Liljeberg",
    created: "2026-12-09",
  },
  {
    path: "/s/lazzo-gtm-4b8e1d6a",
    company: "Lazzo",
    recipient: "Jan Brissman",
    created: "2026-12-10",
  },
  {
    path: "/s/axcela-gtm-a7d3f629",
    company: "Axcela Bio",
    recipient: "Felix Jansson",
    created: "2026-12-17",
  },
  {
    path: "/s/hups-gtm-b4e9c2a1",
    company: "Hups",
    recipient: "Carl Wadmark",
    created: "2026-12-18",
  },
];
