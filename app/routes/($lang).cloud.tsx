import type { MetaFunction } from "react-router";
import ArchitectureLink, {
  diagrams,
  type Diagram,
} from "~/components/site/architecture";
import ContactBox from "~/components/site/contactBox";
import FaqSection from "~/components/site/faqSection";
import Footer from "~/components/site/footer";
import Header from "~/components/site/header";
import { ProjectCards, type ProjectId } from "~/components/site/projects";
import { pageMeta, serviceJsonLd } from "~/components/site/pageMeta";
import SectionHeading from "~/components/site/sectionHeading";
import StackSection from "~/components/site/stackSection";
import Testimonials from "~/components/site/testimonials";
import { langFromParams, langLoader, localize, useLang } from "~/i18n";
import { primaryButton } from "~/components/site/buttons";
import SplitHero from "~/components/site/splitHero";
import HeroQuote, { HeroQuoteProvider } from "~/components/site/heroQuote";
import { careerFacts } from "~/components/site/offerPage";

export const loader = langLoader;

// an entry with href links to its own page
type Area = {
  title: string;
  items: { title: string; text: string; href?: string }[];
};

const text = {
  de: {
    title: "Cloud & Integrationen für Unternehmen | Hannes Schaletzky",
    description:
      "Freiberuflicher Software Engineer aus Berlin: Integrationen für ITSM, MDM und Microsoft mit Node.js/TypeScript und AWS. Remote oder vor Ort im DACH-Raum.",
    hero: {
      title: "Cloud & Integrationen,",
      highlight: "verlässlich im Betrieb.",
      cta: "Über Ihr Projekt sprechen",
      text: "Freiberuflicher Software Engineer aus Berlin. Remote oder vor Ort im DACH-Raum. Für Software-Anbieter, IT-Teams und Start-ups.",
    },
    servicesEyebrow: "Leistungen",
    servicesHeading: "Von der Planung bis zum Betrieb.",
    services: [
      {
        title: "Consulting",
        items: [
          {
            title: "Architektur-Review",
            text: "Ich schaue mir Ihr System, Ihre Infrastruktur oder Ihre Pläne an und zeige Ihnen, wo Sie stehen und was die sinnvollen nächsten Schritte sind.",
            href: "/cloud/architektur-review",
          },
          {
            title: "Beratung auf Abruf",
            text: "Sie haben Fragen zu Architektur, Cloud oder Tools? Ich bin Ihr Ansprechpartner, wenn Sie Unterstützung brauchen, ohne gleich ein Projekt daraus zu machen.",
          },
        ],
      },
      {
        title: "Engineering",
        items: [
          {
            title: "Systemintegration",
            text: "Ich verbinde Ihre Systeme und Tools, etwa ITSM, MDM oder Identity, damit Daten automatisch dort ankommen, wo sie gebraucht werden.",
            href: "/cloud/systemintegration",
          },
          {
            title: "Cloud & On-Prem verbinden",
            text: "Ich verbinde Cloud-Dienste sicher mit Systemen im eigenen Rechenzentrum oder bei Ihren Kunden, auch über Netzwerkgrenzen hinweg.",
          },
          {
            title: "Migration nach AWS",
            text: "Ich ziehe Ihre Anwendung nach AWS um, geplant und Schritt für Schritt, damit Ihr Betrieb weiterläuft und Sie danach eine saubere Umgebung haben.",
            href: "/cloud/aws-migration",
          },
          {
            title: "Abläufe automatisieren",
            text: "Aufgaben, die heute von Hand erledigt werden, laufen automatisch und nachvollziehbar, ob im Ticketsystem, in Microsoft 365 oder anderswo.",
          },
        ],
      },
      {
        title: "Betrieb",
        items: [
          {
            title: "Betrieb & Rufbereitschaft",
            text: "Ich betreue Ihr System, behalte es im Blick und kümmere mich bei Störungen, auf Wunsch auch nachts und am Wochenende.",
            href: "/cloud/betrieb",
          },
          {
            title: "Übernahme bestehender Systeme",
            text: "Ich arbeite mich in Ihr bestehendes System ein und kümmere mich danach darum, auch wenn es jemand anderes gebaut hat.",
          },
        ],
      },
    ] as Area[],
    waysEyebrow: "Zusammenarbeit",
    waysHeading: "So, wie es zu Ihnen passt.",
    ways: [
      {
        title: "Projekt",
        text: "Für klar umrissene Vorhaben wie eine Integration oder eine Migration. Nach dem Erstgespräch steht der Festpreis für die Umsetzung.",
        billing: "Festpreis",
        note: "nach kostenlosem Erstgespräch",
      },
      {
        title: "Auf Abruf",
        text: "Für Fragen und kleinere Aufgaben. Sie melden sich, wenn Sie mich brauchen, abgerechnet wird nach Stunden.",
        billing: "Stundenbasis",
        note: "nach tatsächlichem Aufwand",
      },
      {
        title: "Monatlich",
        text: "Ich betreue Ihr System, mit Monitoring und auf Wunsch mit Rufbereitschaft. Planbar für Sie, jeden Monat gleich.",
        billing: "Pauschale",
        note: "pro Monat",
      },
    ],
    faqHeading: "Gut zu wissen.",
    faqs: [
      {
        question: "Arbeiten Sie remote oder vor Ort?",
        answer:
          "Meist remote. Für den Start, Workshops oder wichtige Termine komme ich gern vorbei, in Berlin und im ganzen DACH-Raum.",
      },
      {
        question: "Arbeiten Sie mit unserem eigenen Team zusammen?",
        answer:
          "Ja, gern. Ich arbeite mich in Ihre Abläufe und Tools ein, entwickle gemeinsam mit Ihrem Team und übergebe so, dass es ohne mich weiterarbeiten kann.",
      },
      {
        question: "Unterschreiben Sie eine Vertraulichkeitsvereinbarung?",
        answer:
          "Ja. Wenn Sie mir vor dem ersten Gespräch Details zu Ihren Systemen zeigen möchten, unterschreibe ich vorab gern ein NDA.",
      },
      {
        question: "Wie schnell können Sie starten?",
        answer:
          "Das hängt von meiner aktuellen Auslastung ab. Im Erstgespräch sage ich Ihnen ehrlich, ab wann ich Zeit habe.",
      },
    ],
    workEyebrow: "Ausgewählte Projekte",
    workHeading: "Gebaut für den Produktivbetrieb.",
  },
  en: {
    title: "Cloud & Integrations for Companies | Hannes Schaletzky",
    description:
      "Freelance software engineer from Berlin: integrations for ITSM, MDM and Microsoft with Node.js/TypeScript and AWS. Remote or on-site in the DACH region.",
    hero: {
      title: "Cloud & integrations,",
      highlight: "reliable in production.",
      cta: "Talk about your project",
      text: "Freelance software engineer from Berlin. Remote or on-site across Germany, Austria and Switzerland. For software vendors, IT teams and start-ups.",
    },
    servicesEyebrow: "Services",
    servicesHeading: "From planning to operations.",
    services: [
      {
        title: "Consulting",
        items: [
          {
            title: "Architecture review",
            text: "I look at your system, your infrastructure or your plans and show you where you stand and which next steps make sense.",
            href: "/cloud/architektur-review",
          },
          {
            title: "Consulting on call",
            text: "Questions about architecture, cloud or tools? I'm there when you need support, without turning it into a project right away.",
          },
        ],
      },
      {
        title: "Engineering",
        items: [
          {
            title: "System integration",
            text: "I connect your systems and tools, such as ITSM, MDM or identity, so data arrives automatically where it's needed.",
            href: "/cloud/systemintegration",
          },
          {
            title: "Connecting cloud & on-prem",
            text: "I connect cloud services securely with systems in your own data centre or at your customers, even across network boundaries.",
          },
          {
            title: "Migration to AWS",
            text: "I move your application to AWS, planned and step by step, so your business keeps running and you end up with a clean environment.",
            href: "/cloud/aws-migration",
          },
          {
            title: "Automating workflows",
            text: "Tasks that are done by hand today run automatically and traceably, whether in your ticket system, in Microsoft 365 or elsewhere.",
          },
        ],
      },
      {
        title: "Operations",
        items: [
          {
            title: "Operations & on-call",
            text: "I look after your system, keep an eye on it and take care of incidents, also at night and on weekends if you need it.",
            href: "/cloud/betrieb",
          },
          {
            title: "Taking over existing systems",
            text: "I get to know your existing system and look after it from then on, even if someone else built it.",
          },
        ],
      },
    ] as Area[],
    waysEyebrow: "Working together",
    waysHeading: "Whatever suits you best.",
    ways: [
      {
        title: "Project",
        text: "For clearly defined work such as an integration or a migration. After the intro call, the fixed price for the implementation is set.",
        billing: "Fixed price",
        note: "after a free intro call",
      },
      {
        title: "On demand",
        text: "For questions and smaller tasks. You get in touch when you need me, and I bill by the hour.",
        billing: "Hourly",
        note: "based on actual effort",
      },
      {
        title: "Monthly",
        text: "I look after your system, with monitoring and on-call support if you need it. Predictable for you, the same every month.",
        billing: "Flat fee",
        note: "per month",
      },
    ],
    faqHeading: "Good to know.",
    faqs: [
      {
        question: "Do you work remotely or on-site?",
        answer:
          "Mostly remotely. For the start, workshops or important meetings I'm happy to come by, in Berlin and across Germany, Austria and Switzerland.",
      },
      {
        question: "Do you work together with our own team?",
        answer:
          "Yes, happily. I get to know your processes and tools, build together with your team and hand over so it can carry on without me.",
      },
      {
        question: "Will you sign a non-disclosure agreement?",
        answer:
          "Yes. If you'd like to show me details of your systems before our first call, I'm happy to sign an NDA beforehand.",
      },
      {
        question: "How soon can you start?",
        answer:
          "That depends on my current workload. In the intro call I'll tell you honestly when I have time.",
      },
    ],
    workEyebrow: "Selected work",
    workHeading: "Built for production.",
  },
};

// diagrams behind each project, shown once the client has approved them
// (blu: 19.11.2026; tilde: 04.12.2026; BundesIdent is open source). Not yet approved ones live in
// a local, git-ignored file, so they only exist on the dev server
const local = import.meta.glob<{ unapproved: Record<string, Diagram> }>(
  "../components/site/diagrams.unapproved.ts",
  { eager: true },
);
const unapproved = Object.values(local)[0]?.unapproved ?? {};
const showArchitecture = {
  de: "Architektur ansehen",
  en: "View architecture",
};
const architecture: Record<
  ProjectId,
  { diagram: Diagram; label: { de: string; en: string } }[]
> = {
  platform: [
    { diagram: diagrams.platform, label: showArchitecture },
    {
      diagram: diagrams.assets,
      label: {
        de: "Beispiel: Asset-Management",
        en: "Example: asset management",
      },
    },
  ],
  bridge: [{ diagram: diagrams.bridge, label: showArchitecture }],
  vorsorge: [{ diagram: diagrams.vorsorge, label: showArchitecture }],
  bundesident: [{ diagram: diagrams.bundesident, label: showArchitecture }],
};
// not yet approved diagrams from the local file join their project's card
// (dev server only), keyed by project id
for (const [id, diagram] of Object.entries(unapproved)) {
  if (id in architecture) {
    architecture[id as ProjectId].push({ diagram, label: showArchitecture });
  }
}

export const meta: MetaFunction = ({ params }) => {
  const lang = langFromParams(params);
  return [
    ...pageMeta({
      title: text[lang].title,
      description: text[lang].description,
      path: "/cloud",
      image: "cloud",
      lang,
    }),
    serviceJsonLd({
      name: lang === "de" ? "Cloud & Integrationen" : "Cloud & Integrations",
      description: text[lang].description,
      path: "/cloud",
      lang,
      faqs: text[lang].faqs,
    }),
  ];
};

// the client voice next to the hero; the list further down leaves it out
const heroQuote = "Tien Hào Vu";

export default function Cloud() {
  const lang = useLang();
  const t = text[lang];

  return (
    <HeroQuoteProvider value={heroQuote}>
      <div className="min-h-screen">
        <Header />

        <main>
          {/* the same sober hero as the cloud offers: career facts next to the
            photo, a client voice on the right */}
          <SplitHero
            title={t.hero.title}
            highlight={t.hero.highlight}
            text={t.hero.text}
            facts={careerFacts(lang)}
            cta={{ label: t.hero.cta, href: localize("/contact", lang) }}
            media={<HeroQuote name={heroQuote} />}
          />

          {/* proof first: companies want to know who has trusted me before */}
          <Testimonials className="bg-band" centered />

          {/* services: like the stack page, area left, what it covers right;
            entries with a page of their own link there; the subpages jump back here */}
          <section id="leistungen" className="scroll-mt-20">
            <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
              <SectionHeading eyebrow={t.servicesEyebrow}>
                {t.servicesHeading}
              </SectionHeading>
              <div className="divide-y divide-line/10 border-y border-line/10">
                {t.services.map((area) => (
                  <div
                    key={area.title}
                    className="grid gap-6 py-10 md:grid-cols-[1fr_2fr] md:gap-12"
                  >
                    <h3 className="text-2xl font-bold text-heading sm:text-3xl">
                      {area.title}
                    </h3>
                    <ul className="grid content-start gap-6">
                      {area.items.map((item) => {
                        const body = (
                          <>
                            <p className="text-lg font-semibold text-heading group-hover:text-accent-text-hover">
                              {item.title}{" "}
                              {item.href && (
                                <span
                                  aria-hidden="true"
                                  className="inline-block text-accent-text transition-transform group-hover:translate-x-1"
                                >
                                  →
                                </span>
                              )}
                            </p>
                            <p className="mt-1 text-ink-muted">{item.text}</p>
                          </>
                        );
                        // the line is teal only where a page with more follows
                        return (
                          <li key={item.title}>
                            {item.href ? (
                              <a
                                href={localize(item.href, lang)}
                                className="group block border-l-2 border-accent pl-5"
                              >
                                {body}
                              </a>
                            ) : (
                              <div className="border-l-2 border-line/15 pl-5">
                                {body}
                              </div>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ways of working together: what is billed how; no amounts, prices follow the intro call */}
          <section className="bg-band">
            <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
              <SectionHeading eyebrow={t.waysEyebrow}>
                {t.waysHeading}
              </SectionHeading>
              <div className="grid gap-6 md:grid-cols-3">
                {t.ways.map((way) => (
                  <article
                    key={way.title}
                    className="flex flex-col rounded-2xl border border-line/10 bg-surface p-8"
                  >
                    <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-text">
                      {way.title}
                    </h3>
                    <p className="mt-4 flex-1 leading-relaxed">{way.text}</p>
                    <div className="mt-8 border-t border-line/10 pt-5">
                      {/* smaller on tablets: three narrow cards side by side */}
                      <p className="text-3xl font-bold text-heading md:text-2xl lg:text-3xl">
                        {way.billing}
                      </p>
                      {/* two lines high on every card, so price lines align */}
                      <p className="mt-1 text-sm md:min-h-10">{way.note}</p>
                    </div>
                  </article>
                ))}
              </div>
              <a
                href={localize("/contact", lang)}
                className={`mt-10 inline-block ${primaryButton}`}
              >
                {t.hero.cta}
              </a>
            </div>
          </section>

          {/* selected work */}
          <section>
            <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
              <SectionHeading eyebrow={t.workEyebrow}>
                {t.workHeading}
              </SectionHeading>
              <ProjectCards
                ids={["platform", "bridge", "vorsorge", "bundesident"]}
                links={(id) =>
                  architecture[id].map((entry) => (
                    <ArchitectureLink
                      key={entry.label.en}
                      diagram={entry.diagram}
                      label={entry.label[lang]}
                      className="rounded-full border border-accent/40 px-3 py-1 text-sm font-semibold text-accent-text hover:-translate-y-0.5 hover:border-accent hover:text-accent-text-hover"
                    />
                  ))
                }
              />
            </div>
          </section>

          {/* own background, so it doesn't run into the project cards */}
          <StackSection className="bg-band" />
          <FaqSection heading={t.faqHeading} faqs={t.faqs} />
          <ContactBox />
        </main>

        <Footer />
      </div>
    </HeroQuoteProvider>
  );
}
