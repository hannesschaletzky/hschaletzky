import ArrowLink from "~/components/site/arrowLink";
import SectionHeading from "~/components/site/sectionHeading";
import { localize, useLang } from "~/i18n";

// the four services on the start page, one card each, leading to its page. The
// sentences are the first ones of each page's hero, so both say the same
const offers = {
  de: [
    {
      title: "Architektur-Review",
      text: "Ich schaue mir Ihr System, Ihre Infrastruktur oder Ihre Pläne an und zeige Ihnen, wo Sie stehen und was die sinnvollen nächsten Schritte sind.",
      href: "/cloud/architektur-review",
    },
    {
      title: "Systemintegration",
      text: "Ich verbinde ITSM, MDM und Microsoft-Umgebungen, damit Daten automatisch dort ankommen, wo sie gebraucht werden.",
      href: "/cloud/systemintegration",
    },
    {
      title: "Migration nach AWS",
      text: "Ich ziehe Ihre Anwendung in eine eigene AWS-Umgebung um, die als Code beschrieben, getrennt nach Test und Produktion und überwacht ist.",
      href: "/cloud/aws-migration",
    },
    {
      title: "Betrieb & Rufbereitschaft",
      text: "Ich behalte Ihr System im Blick und kümmere mich, wenn etwas hakt. Auf Wunsch auch nachts und am Wochenende.",
      href: "/cloud/betrieb",
    },
  ],
  en: [
    {
      title: "Architecture review",
      text: "I look at your system, your infrastructure or your plans and show you where you stand and what sensible next steps are.",
      href: "/cloud/architektur-review",
    },
    {
      title: "System integration",
      text: "I connect ITSM, MDM and Microsoft environments so data arrives automatically where it's needed.",
      href: "/cloud/systemintegration",
    },
    {
      title: "Migration to AWS",
      text: "I move your application into its own AWS environment, described as code, separated into testing and production, and monitored.",
      href: "/cloud/aws-migration",
    },
    {
      title: "Operations & on-call",
      text: "I keep an eye on your system and take care of it when something gets stuck. At night and on weekends too, if you like.",
      href: "/cloud/betrieb",
    },
  ],
};

export default function Offers() {
  const lang = useLang();
  return (
    <section id="offers" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <SectionHeading eyebrow={lang === "de" ? "Angebote" : "Offers"}>
          {lang === "de" ? "Womit ich helfen kann." : "How I can help."}
        </SectionHeading>
        <div className="grid gap-6 md:grid-cols-2">
          {offers[lang].map((offer) => (
            // the whole card is clickable: the link's ::after covers the card, so
            // screen readers still announce just the one link
            <article
              key={offer.href}
              className="group relative flex flex-col rounded-2xl border border-line/10 bg-surface p-8 transition hover:-translate-y-0.5 hover:border-accent/50 has-[a:focus-visible]:border-accent"
            >
              <h3 className="text-2xl font-bold text-heading group-hover:text-accent-text-hover">
                {offer.title}
              </h3>
              <p className="mt-3 flex-1 leading-relaxed">{offer.text}</p>
              <a
                href={localize(offer.href, lang)}
                className="mt-6 font-semibold text-accent-text after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus:outline-hidden group-hover:text-accent-text-hover"
              >
                {lang === "de" ? "Mehr erfahren" : "Learn more"}
                <span className="sr-only">: {offer.title}</span>{" "}
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </article>
          ))}
        </div>
        <ArrowLink href={localize("/cloud", lang)}>
          {lang === "de"
            ? "Alles zu Cloud & Integrationen"
            : "All about cloud & integrations"}
        </ArrowLink>
      </div>
    </section>
  );
}
