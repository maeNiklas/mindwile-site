export const medtechOffer = {
  durationWeeks: 6,
  totalPriceSekExcludingVat: 72_000,
  productCount: 1,
  careSettingTypeCount: 1,
  marketCount: 1,
  introductoryHospitalExamples: 3,
  bookingDestinations: { sv: "/boka", en: "/en/contact" },
} as const;

export function medtechOfferPrice(lang: "sv" | "en") {
  const price = new Intl.NumberFormat("sv-SE").format(medtechOffer.totalPriceSekExcludingVat);
  return lang === "sv"
    ? `Sex veckor för ${price} kr exkl. moms`
    : `Six weeks for SEK ${price} excluding VAT`;
}