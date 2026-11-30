import type { MetaFunction } from "react-router";
import type { ReactNode } from "react";
import ContactBox from "~/components/site/contactBox";
import PhotoLightbox from "~/components/site/photoLightbox";
import Footer from "~/components/site/footer";
import Header from "~/components/site/header";
import PageHero from "~/components/site/pageHero";
import SectionHeading from "~/components/site/sectionHeading";
import Peak from "~/components/site/peak";
import { pageMeta, personJsonLd } from "~/components/site/pageMeta";
import {
  langFromParams,
  langLoader,
  localize,
  useLang,
  type Lang,
} from "~/i18n";

export const loader = langLoader;

const text = {
  de: {
    title: "Über mich | Hannes Schaletzky, Software Engineer",
    description:
      "Hannes Schaletzky, freiberuflicher Software Engineer aus Berlin, Skilehrer und Beachvolleyball-Trainer. Wie ich arbeite und was ich neben dem Code mache.",
    hero: {
      title: "Hallo, ich bin Hannes,",
      highlight: "Software Engineer\u00a0&\u00a0Sportler.",
      cta: "Kontakt aufnehmen",
      text: "Was gutes Training ausmacht, gilt auch für Software: genau hinschauen, verständlich erklären, Fortschritt sichtbar machen und dranbleiben, bis\u00a0es\u00a0sitzt.",
    },
    glance: "Auf einen Blick",
    work: "So arbeite ich",
    believe: "Woran ich glaube",
    clock: "Abseits vom Code",
    besides: "Außerdem: ",
    since: "seit",
    social: "Ehrenamt",
    headings: {
      glance: "Kurz & knapp.",
      work: "Drei Prinzipien.",
      believe: "Drei Überzeugungen.",
      clock: "Schnee & Sand.",
      social: "Zurückgeben.",
    },
  },
  en: {
    title: "About me | Hannes Schaletzky, Software Engineer",
    description:
      "Hannes Schaletzky, freelance software engineer from Berlin, ski instructor and beach volleyball coach. How I work, what I believe and what I do besides code.",
    hero: {
      title: "Hi, I'm Hannes,",
      highlight: "software engineer\u00a0&\u00a0athlete.",
      cta: "Get in touch",
      text: "What makes good coaching also applies to software: look closely, explain clearly, make progress visible and keep at it until\u00a0it\u00a0clicks.",
    },
    glance: "At a glance",
    work: "How I work",
    believe: "What I believe",
    clock: "Off the clock",
    besides: "Besides that: ",
    since: "since",
    social: "Volunteering",
    headings: {
      glance: "The short version.",
      work: "Three principles.",
      believe: "Three beliefs.",
      clock: "Snow & sand.",
      social: "Giving back.",
    },
  },
};

export const meta: MetaFunction = ({ params }) => {
  const lang = langFromParams(params);
  return [
    ...pageMeta({
      title: text[lang].title,
      description: text[lang].description,
      path: "/about",
      lang,
    }),
    personJsonLd,
  ];
};

const facts = {
  de: [
    { label: "Freiberuflich seit", value: "2024" },
    { label: "Stationen", value: ["KPMG", "DigitalService GmbH des Bundes"] },
    { label: "Erfahrung", value: `${new Date().getFullYear() - 2019}+ Jahre` },
    {
      label: "Stack",
      value: "Node.js, TypeScript, AWS, Terraform",
      link: { label: "Zum kompletten Stack", href: "/stack" },
    },
    {
      label: "Ausbildung",
      value: ["B.Sc. Wirtschaftsinformatik", "Universität Augsburg"],
    },
    {
      label: "Sprachen",
      value: [
        "Deutsch (Muttersprache)",
        "Englisch (fließend)",
        "Französisch (Grundkenntnisse)",
      ],
    },
    // one personal row to end on
    {
      label: "Eigenheit",
      value: "Für fast alles ein Tastenkürzel, sogar für die IBAN",
    },
  ],
  en: [
    { label: "Freelance since", value: "2024" },
    {
      label: "Previously",
      value: [
        "KPMG",
        "DigitalService GmbH des Bundes (German federal government)",
      ],
    },
    { label: "Experience", value: `${new Date().getFullYear() - 2019}+ years` },
    {
      label: "Stack",
      value: "Node.js, TypeScript, AWS, Terraform",
      link: { label: "See the full stack", href: "/en/stack" },
    },
    {
      label: "Education",
      value: ["B.Sc. business informatics", "University of Augsburg"],
    },
    {
      label: "Languages",
      value: ["German (native)", "English (fluent)", "French (basic)"],
    },
    {
      label: "Quirk",
      value: "A keyboard shortcut for almost everything, even my IBAN",
    },
  ],
};

const values = [
  {
    title: { de: "Wirkung zuerst", en: "Focus on impact" },
    text: {
      de: "Ich baue zuerst, was Ihnen schnell weiterhilft, nicht was technisch spannend ist.",
      en: "I build what helps you quickly first, not what is technically exciting.",
    },
  },
  {
    title: { de: "Wie mein eigenes", en: "Take ownership" },
    text: {
      de: "Ich behandle Ihr Projekt wie mein eigenes. Wenn etwas hakt, kümmere ich mich darum.",
      en: "I treat your project like my own. If something breaks, I take care of it.",
    },
  },
  {
    title: { de: "Offen von Anfang an", en: "Open by default" },
    text: {
      de: "Sie wissen, wo Ihr Projekt steht, auch wenn etwas nicht nach Plan läuft.",
      en: "You know where your project stands, even when something doesn't go to plan.",
    },
  },
];

const beliefs = {
  de: [
    "Ehrlichkeit motiviert mehr als gekünsteltes Lob.",
    "Gute schriftliche Updates sparen mehr Zeit als jedes Meeting.",
    "Ein Team arbeitet gut, wenn es allen darin gut geht.",
  ],
  en: [
    "Honesty motivates more than forced praise.",
    "Good written updates save more time than any meeting.",
    "A team works well when everyone in it is doing well.",
  ],
};

const licenses = [
  {
    title: { de: "Skilehrer", en: "Ski instructor" },
    // one line per qualification, as in the CV
    details: [
      { de: "Anwärter · Tirol · 2018", en: "Anwärter · Tyrol · 2018" },
      {
        de: "Landeslehrer 1 · Salzburg · 2025",
        en: "Landeslehrer 1 · Salzburg · 2025",
      },
    ],
    since: "2018",
    photo: {
      src: "/hannes-skilehrer.jpg",
      width: 960,
      height: 720,
      alt: {
        de: "Hannes Schaletzky auf der Piste",
        en: "Hannes Schaletzky on the slopes",
      },
    },
    icon: <Peak className="h-6 w-auto text-on-accent" />,
  },
  {
    title: { de: "Beachvolleyball-Trainer", en: "Beach volleyball coach" },
    details: [{ de: "DOSB B-Lizenz · 2026", en: "DOSB B-license · 2026" }],
    since: "2023",
    photo: {
      src: "/hannes-beachvolleyball.jpg",
      width: 680,
      height: 510,
      alt: {
        de: "Hannes Schaletzky beim Beachvolleyball",
        en: "Hannes Schaletzky playing beach volleyball",
      },
    },
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-7 w-7 text-on-accent"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        aria-hidden="true"
      >
        {/* volleyball icon from Lucide (ISC license) */}
        <circle cx="12" cy="12" r="10" />
        <path d="M11.1 7.1a16.55 16.55 0 0 1 10.9 4" />
        <path d="M12 12a12.6 12.6 0 0 1-8.7 5" />
        <path d="M16.8 13.6a16.55 16.55 0 0 1-9 7.5" />
        <path d="M20.7 17a12.8 12.8 0 0 0-8.7-5 13.3 13.3 0 0 1 0-10" />
        <path d="M6.3 3.8a16.55 16.55 0 0 0 1.9 11.5" />
      </svg>
    ),
  },
];

const interests = {
  de: [
    "Krafttraining",
    "Radfahren",
    "Nachhaltigkeit",
    "Persönliche Weiterentwicklung",
    "Ernährung",
    "Private Coding-Projekte",
  ],
  en: [
    "Weight training",
    "Cycling",
    "Sustainability",
    "Self-development",
    "Nutrition",
    "Private coding projects",
  ],
};

// newest first
const social = [
  {
    role: { de: "Mentor in Berlin", en: "Mentor in Berlin" },
    years: "2020–2021",
    org: { de: "Joblinge", en: "Joblinge" },
    href: "https://www.joblinge.de/",
  },
  {
    role: { de: "Gründungsvorsitzender", en: "Founding chairman" },
    years: "2015–2017",
    org: {
      de: "WINitiative – Studierendeninitiative",
      en: "WINitiative – student initiative",
    },
    href: "https://winitiative-augsburg.de/",
  },
  {
    role: {
      de: "Tutor für einen amerikanischen Austauschstudenten",
      en: "Tutor for an American international student",
    },
    years: "2015",
    org: { de: "Erasmus Student Network", en: "Erasmus Student Network" },
    href: "https://esn.org/",
  },
];

function ExternalLink({
  href,
  className = "",
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  );
}

// hero + photo & facts – identical in every variant
function AboutIntro({ lang }: { lang: Lang }) {
  const t = text[lang];
  return (
    <>
      <PageHero
        title={t.hero.title}
        highlight={t.hero.highlight}
        cta={{ label: t.hero.cta, href: localize("/contact", lang) }}
      >
        {t.hero.text}
      </PageHero>
      <section className="bg-band">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-4 py-16 sm:px-6 sm:py-24 md:grid-cols-[16rem_1fr] lg:grid-cols-[20rem_1fr]">
          {/* from the same shoot as the home page portrait, but a different picture */}
          <img
            src="/hannes-tshirt.jpg"
            width={960}
            height={1200}
            alt="Hannes Schaletzky"
            className="mx-auto aspect-[4/5] w-56 rounded-3xl object-cover md:w-full"
          />
          <div>
            <SectionHeading eyebrow={t.glance}>
              {t.headings.glance}
            </SectionHeading>
            {/* same rows as the lists further down */}
            <dl className="border-t border-line/10">
              {facts[lang].map((fact) => (
                <div
                  key={fact.label}
                  // narrower label column on tablets, so the values keep their margin
                  className="grid gap-1 border-b border-line/10 py-4 sm:grid-cols-[11rem_1fr] sm:items-baseline sm:gap-6 md:grid-cols-[8.5rem_1fr] lg:grid-cols-[11rem_1fr]"
                >
                  <dt className="text-ink-muted">{fact.label}</dt>
                  <dd className="text-lg font-semibold text-heading">
                    {/* several entries (stations) one below the other */}
                    {Array.isArray(fact.value)
                      ? fact.value.map((entry) => (
                          <span key={entry} className="block">
                            {entry}
                          </span>
                        ))
                      : fact.value}
                    {"link" in fact && fact.link && (
                      <a
                        href={fact.link.href}
                        className="group mt-1 block text-base font-normal text-accent-text hover:text-accent-text-hover"
                      >
                        {fact.link.label}{" "}
                        <span
                          aria-hidden="true"
                          className="inline-block transition-transform group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </a>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}

export default function About() {
  const lang = useLang();
  const t = text[lang];
  const zoom = lang === "de" ? "Foto vergrößern" : "Enlarge photo";
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <AboutIntro lang={lang} />

        {/* how I work & beliefs */}
        <section>
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
            {/* the principles as cards like the offers, the beliefs as quotes
                with a teal line like the client voices: two forms the site
                already has, and neither repeats the table above */}
            <SectionHeading eyebrow={t.work}>{t.headings.work}</SectionHeading>
            <ul className="grid gap-6 md:grid-cols-3">
              {values.map((value) => (
                <li
                  key={value.title.en}
                  className="rounded-2xl border border-line/10 p-6"
                >
                  <h3 className="text-xl font-bold text-heading">
                    {value.title[lang]}
                  </h3>
                  <p className="mt-3 leading-relaxed">{value.text[lang]}</p>
                </li>
              ))}
            </ul>
            <div className="mt-16 sm:mt-20">
              <SectionHeading eyebrow={t.believe}>
                {t.headings.believe}
              </SectionHeading>
            </div>
            <ul className="grid gap-8 md:grid-cols-3 md:gap-6">
              {beliefs[lang].map((belief) => (
                <li
                  key={belief}
                  className="border-l-2 border-accent pl-5 text-lg font-semibold leading-snug text-heading"
                >
                  {belief}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* licenses as certificates */}
        <section className="bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
            <SectionHeading eyebrow={t.clock}>
              {t.headings.clock}
            </SectionHeading>
            {/* on phones more room between the cards: the seal of one and the
                tilted photo of the next would touch */}
            <div className="grid gap-16 md:grid-cols-2 md:gap-8">
              {licenses.map((license) => (
                // the certificate (paper, one frame, a short accent line and a seal)
                // with its photo small on it, large on click
                <div key={license.since} className="relative flex flex-col">
                  {/* a polaroid pinned to the top right corner, clear of the title */}
                  <PhotoLightbox
                    photo={{ ...license.photo, alt: license.photo.alt[lang] }}
                    label={zoom}
                    closeLabel={lang === "de" ? "Schließen" : "Close"}
                    // only a little over the card edge until the page has wide
                    // margins (xl): tilted, it would otherwise stick out of the
                    // screen
                    className="absolute -right-1 -top-10 z-10 rotate-6 bg-white p-1.5 pb-5 shadow-xl transition-transform hover:rotate-2 hover:scale-105 sm:-right-3 xl:-right-5"
                  >
                    <img
                      src={license.photo.src}
                      width={license.photo.width}
                      height={license.photo.height}
                      loading="lazy"
                      alt=""
                      className="aspect-square w-16 object-cover sm:w-20"
                    />
                  </PhotoLightbox>
                  <div className="flex-1 rounded-xl bg-paper p-2 text-navy shadow-2xl shadow-black/30 day:shadow-accent-text/15">
                    <div className="relative h-full rounded-lg border border-navy/20">
                      {/* room at the bottom for the seal, so the last line stays free; on
                          tablets (two narrow cards) room at the top for the
                          tilted photo; from lg the text keeps clear of the photo on the
                          right */}
                      <div className="h-full px-6 pb-14 pt-12 text-center sm:px-10 sm:pb-10 sm:pt-8 md:pt-20 lg:pr-20 lg:pt-8">
                        <h3 className="font-serif text-3xl text-navy sm:text-4xl md:text-3xl lg:text-4xl">
                          {license.title[lang]}
                        </h3>
                        <p className="mt-1 text-sm text-navy/65">
                          {t.since} {license.since}
                        </p>
                        <div
                          aria-hidden="true"
                          className="mx-auto mt-4 h-0.5 w-12 rounded-full bg-accent"
                        />
                        <ul className="mt-4 space-y-1 text-sm font-semibold uppercase tracking-[0.12em] text-navy/70 sm:tracking-[0.2em]">
                          {license.details.map((detail) => (
                            <li key={detail.en}>{detail[lang]}</li>
                          ))}
                        </ul>
                      </div>
                      {/* seal */}
                      <span className="absolute -bottom-5 right-6 flex h-16 w-16 items-center justify-center rounded-full bg-accent shadow-lg ring-4 ring-paper">
                        {license.icon}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-16 text-lg leading-relaxed">
              <span className="text-ink-muted">{t.besides}</span>
              {interests[lang].map((interest, i, all) => (
                <span key={interest}>
                  <span className="whitespace-nowrap text-heading">
                    {interest}
                  </span>
                  {i < all.length - 1 ? (
                    <span className="mx-2 text-accent-text">·</span>
                  ) : null}{" "}
                </span>
              ))}
            </p>
          </div>
        </section>

        {/* giving back – same rows as the values */}
        <section>
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
            <SectionHeading eyebrow={t.social}>
              {t.headings.social}
            </SectionHeading>
            <ul className="border-t border-line/10">
              {social.map((item) => (
                <li key={item.href} className="border-b border-line/10">
                  <ExternalLink
                    href={item.href}
                    className="group flex items-center justify-between gap-6 py-6"
                  >
                    <span>
                      <span className="block text-xl font-bold text-heading group-hover:text-accent-text-hover sm:text-2xl">
                        {item.org[lang]}
                      </span>
                      <span className="mt-1 block text-ink-muted">
                        {item.role[lang]}
                        {item.years ? ` · ${item.years}` : null}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-accent-text transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    >
                      ↗
                    </span>
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ContactBox />
      </main>
      <Footer />
    </div>
  );
}
