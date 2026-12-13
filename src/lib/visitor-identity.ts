export type IpLookup = { ip: string; org: string | null; isp: string | null; domain: string | null; city: string | null; country: string | null };
export type FormContact = { email: string; first_name?: string | null; last_name?: string | null; company?: string | null; job_title?: string | null };

export type VisitorIdentity = {
  company: string | null;
  companyDomain: string | null;
  person: string | null;
  title: string | null;
  location: string | null;
  basis: "formulär" | "e-postdomän" | "ip-adress" | null;
  confidence: "säker" | "trolig" | "osäker" | null;
  network: string | null;
};

const FREE_MAIL = /^(gmail|googlemail|hotmail|outlook|live|msn|icloud|me|mac|yahoo|ymail|aol|proton|protonmail|pm|gmx|mail|telia|spray|bredband|comhem|tele2|bahnhof)\./i;

// Networks that belong to operators, hosting and cloud providers do not reveal the visitor's company.
const ISP = /telia|tele2|telenor|bahnhof|com ?hem|hi3g|\btre\b|three|bredband2|ownit|ip-only|globalconnect|tele ?danmark|tdc|elisa|dna oy|vodafone|t-mobile|orange|comcast|verizon|at&t|charter|liberty|deutsche telekom|sunet|amazon|aws|google|microsoft|azure|cloudflare|digitalocean|ovh|hetzner|linode|akamai|fastly|oracle|alibaba|tencent|m247|leaseweb|choopa|vultr|zscaler|apple|facebook|meta platforms|starlink|mobile|broadband|telecom|telekom|communications|kabel|cable|internet|hosting|datacenter|data center|vpn|dedicated|servers?\b|contact us|chiron|aceville|private relay/i;

export function isNetworkProvider(lookup: Pick<IpLookup, "org" | "isp" | "domain">): boolean {
  return [lookup.org, lookup.isp, lookup.domain].some((v) => v && ISP.test(v));
}

export function emailDomain(email: string): string | null {
  const domain = email.split("@")[1]?.trim().toLowerCase();
  if (!domain || FREE_MAIL.test(domain)) return null;
  return domain;
}

function companyFromDomain(domain: string): string {
  const name = domain.split(".").slice(-2, -1)[0] ?? domain;
  return name.charAt(0).toUpperCase() + name.slice(1);
}

export function identifyVisitor(emails: string[], ips: string[], contacts: FormContact[], lookups: IpLookup[]): VisitorIdentity {
  const lower = emails.map((e) => e.toLowerCase());
  const contact = contacts.find((c) => lower.includes(c.email.toLowerCase()) && (c.first_name || c.company));
  const anyContact = contact ?? contacts.find((c) => lower.includes(c.email.toLowerCase()));
  const person = anyContact ? [anyContact.first_name, anyContact.last_name].filter(Boolean).join(" ") || null : null;
  const own = lookups.filter((l) => ips.includes(l.ip));
  const companyNet = own.find((l) => !isNetworkProvider(l) && l.org);
  const anyNet = own[0];
  const location = anyNet ? [anyNet.city, anyNet.country].filter(Boolean).join(", ") || null : null;
  const network = anyNet?.org ?? anyNet?.isp ?? null;
  const base = { person, title: anyContact?.job_title ?? null, location, network };

  if (anyContact?.company) {
    return { ...base, company: anyContact.company, companyDomain: emailDomain(anyContact.email), basis: "formulär", confidence: "säker" };
  }
  const domain = lower.map(emailDomain).find(Boolean) ?? null;
  if (domain) return { ...base, company: companyFromDomain(domain), companyDomain: domain, basis: "e-postdomän", confidence: "säker" };
  if (companyNet) {
    return { ...base, company: companyNet.org, companyDomain: companyNet.domain, basis: "ip-adress", confidence: "trolig" };
  }
  return { ...base, company: null, companyDomain: null, basis: null, confidence: anyNet ? "osäker" : null };
}
