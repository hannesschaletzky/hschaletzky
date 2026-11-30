import { localize, useLang } from "~/i18n";

type Offer = {
  title: string;
  price: string;
  text: string;
  href: string;
  link?: string;
  // a small label that marks the tile as the place to start
  badge?: string;
};

export const offers: { de: Offer[]; en: Offer[] } = {
  de: [
    {
      title: "Check-up",
      price: "250 €",
      badge: "Guter Einstieg",
      text: "Ich prüfe Ihre Website auf Sicherheit, Technik, Ladezeit und Auffindbarkeit bei Google. Sie bekommen einen klaren Bericht und eine persönliche Besprechung.",
      href: "/websites/check-up",
    },
    {
      title: "Neue Website",
      price: "ab 599 €",
      text: "Eine moderne, schnelle Website, die auf jedem Gerät gut aussieht. Impressum und Datenschutz sind dabei, und Sie zahlen erst, wenn sie online ist.",
      href: "/websites/neue-website",
    },
    {
      title: "Hosting & Wartung",
      price: "ab 25 € im Monat",
      text: "Ich betreibe Ihre Website in Deutschland, mit eigener Adresse, täglicher Sicherung, Updates und persönlicher Hilfe, wenn etwas hakt. Monatlich kündbar.",
      href: "/websites/hosting-wartung",
    },
    {
      title: "E-Mail-Einrichtung",
      price: "249 €",
      text: "Professionelle Adressen wie info@ihr‑betrieb.de, eingerichtet auf Handy und Computer. Ihre alten E-Mails ziehen mit um. Dazu 6 € pro Postfach im Monat.",
      href: "/websites/e-mail-einrichtung",
    },
    {
      title: "Google-Sichtbarkeit",
      price: "ab 149 €",
      text: "Ihr Eintrag bei Google und Google Maps, Seitentitel und Ladezeit: Ich bringe die Grundlagen in Ordnung, damit Kunden Sie leichter bei Google finden.",
      href: "/websites/google-sichtbarkeit",
    },
    {
      title: "Sprechstunde",
      price: "71,40 € pro Stunde",
      text: "Sie bringen Ihre Fragen mit, wir gehen sie gemeinsam an Ihrer Website durch: Pflege, Updates, Ihr Google-Eintrag oder Anzeigen bei Google. Vor Ort in Berlin oder per Video.",
      href: "/websites/sprechstunde",
    },
  ],
  en: [
    {
      title: "Check-up",
      price: "250 €",
      badge: "A good place to start",
      text: "I check your website for security, technology, loading time and findability on Google. You get a clear report and a personal call.",
      href: "/websites/check-up",
    },
    {
      title: "New website",
      price: "from 599 €",
      text: "A modern, fast website that looks good on every device. Imprint and privacy policy are included, and you only pay once it's online.",
      href: "/websites/neue-website",
    },
    {
      title: "Hosting & maintenance",
      price: "from 25 € / month",
      text: "I run your website in Germany, with your own address, daily backups, updates and personal help when something gets stuck. Cancel any month.",
      href: "/websites/hosting-wartung",
    },
    {
      title: "Email setup",
      price: "249 €",
      text: "Professional addresses like info@your‑business.de, set up on phone and computer. Your old mail moves over. Plus 6 € per mailbox a month.",
      href: "/websites/e-mail-einrichtung",
    },
    {
      title: "Google visibility",
      price: "from 149 €",
      text: "Your listing on Google and Google Maps, page titles and loading time: I put the basics in order so customers find you more easily on Google.",
      href: "/websites/google-sichtbarkeit",
    },
    {
      title: "Office hours",
      price: "71.40 € / hour",
      text: "You bring your questions, we go through them together on your website: upkeep, updates, your Google listing or ads on Google. On-site in Berlin or by video.",
      href: "/websites/sprechstunde",
    },
  ],
};

// the website offers as equal tiles: all of them on the overview, on an offer page
// only the other website offers
export default function OfferTiles({
  current,
  hidden = [],
}: {
  current?: string;
  // further offers to leave out, e.g. those a page already shows with prices
  hidden?: string[];
}) {
  const lang = useLang();
  const shown = offers[lang].filter(
    (o) => o.href !== current && !hidden.includes(o.href),
  );
  return (
    <div
      className={`grid gap-6 sm:grid-cols-2 ${shown.length > 4 ? "lg:grid-cols-3" : ""}`}
    >
      {shown.map((offer) => (
        <a
          key={offer.title}
          href={localize(offer.href, lang)}
          className={`group relative flex flex-col rounded-2xl border p-6 transition ${
            offer.badge
              ? "border-accent bg-accent/5 hover:-translate-y-0.5 hover:border-accent-hover"
              : "border-line/10 hover:-translate-y-0.5 hover:border-accent/50"
          }`}
        >
          {offer.badge && (
            // sits on the top border, so the titles of all tiles stay in line
            <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-xs font-bold text-on-accent">
              {offer.badge}
            </span>
          )}
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="text-xl font-bold text-heading group-hover:text-accent-text-hover">
              {offer.title}
            </h3>
            <p className="shrink-0 font-semibold text-accent-text">
              {offer.price}
            </p>
          </div>
          <p className="mt-3 leading-relaxed">{offer.text}</p>
          <p className="mt-auto pt-6 font-semibold text-accent-text group-hover:text-accent-text-hover">
            {offer.link ??
              (lang === "de"
                ? `${offer.title} ansehen`
                : `View ${offer.title}`)}{" "}
            <span
              aria-hidden="true"
              className="inline-block transition-transform group-hover:translate-x-1"
            >
              →
            </span>
          </p>
        </a>
      ))}
    </div>
  );
}

// the other website offers as one short line of links (end of the website
// offer pages): same internal links as the tiles, a fraction of the height
export function RelatedLinks({
  current,
  hidden = [],
  className,
}: {
  current: string;
  hidden?: string[];
  className?: string;
}) {
  const lang = useLang();
  // the security page has no tile in the overview (it bundles check-up,
  // fixes and hosting), but belongs in this list
  const security = {
    title: lang === "de" ? "Website-Sicherheit" : "Website security",
    price: lang === "de" ? "ab 250 €" : "from 250 €",
    href: "/websites/sicherheit",
  };
  const shown = [...offers[lang], security].filter(
    (o) => o.href !== current && !hidden.includes(o.href),
  );
  return (
    <section className={className}>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-text">
          {lang === "de"
            ? "Mehr rund um Ihre Website"
            : "More around your website"}
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
          {shown.map((offer) => (
            <li key={offer.href}>
              <a
                href={localize(offer.href, lang)}
                className="font-semibold text-heading hover:text-accent-text-hover"
              >
                {offer.title}{" "}
                <span className="font-normal text-ink-muted">
                  {offer.price}
                </span>{" "}
                <span aria-hidden="true" className="text-accent-text">
                  →
                </span>
              </a>
            </li>
          ))}
        </ul>
        <a
          href={`${localize("/websites", lang)}#angebote`}
          className="mt-6 inline-block text-sm font-semibold text-accent-text hover:text-accent-text-hover"
        >
          {lang === "de"
            ? "Alle Angebote im Überblick"
            : "All offers at a glance"}{" "}
          →
        </a>
      </div>
    </section>
  );
}
