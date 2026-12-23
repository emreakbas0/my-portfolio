type Localized = { en: string; tr: string };

export type Place = {
  slug: string;
  city: Localized;
  country: Localized;
  countryId: string;
  continent: string;
  lat: number;
  lng: number;
  postcard: { src: string; alt: Localized };
  dates?: Localized;
  notes?: Localized[];
  photos?: { src: string; alt: Localized; width: number; height: number }[];
};

export const places: Place[] = [
  {
    slug: "copenhagen",
    city: { en: "Copenhagen", tr: "Kopenhag" },
    country: { en: "Denmark", tr: "Danimarka" },
    countryId: "208",
    continent: "Europe",
    lat: 55.6761, lng: 12.5683,
    postcard: {
      src: "/copenhagen.svg",
      alt: {
        en: "Illustration of sailboats and colorful canal houses in Copenhagen",
        tr: "Kopenhag kanalında yelkenliler ve renkli evler illüstrasyonu",
      },
    },
  },
  {
    slug: "oslo",
    city: { en: "Oslo", tr: "Oslo" },
    country: { en: "Norway", tr: "Norveç" },
    countryId: "578",
    continent: "Europe",
    lat: 59.9139, lng: 10.7522,
    postcard: {
      src: "/oslo.svg",
      alt: {
        en: "Illustration of the Oslo Opera House and a sailboat on the fjord",
        tr: "Oslo Opera Binası ve fiyortta bir yelkenli illüstrasyonu",
      },
    },
  },
];

export const countries = new Set(places.map(p => p.countryId));
export const continents = new Set(places.map(p => p.continent));

export function coordinates({ lat, lng }: Place) {
  return [lat, lng].map((n, i) =>
    Math.abs(n).toFixed(2) + "° " + (i ? (n < 0 ? "W" : "E") : (n < 0 ? "S" : "N"))
  ).join("  ·  ");
}
