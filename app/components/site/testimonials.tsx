import type { ReactNode } from "react";
import { logos } from "~/components/site/logos";
import { useHeroQuote } from "~/components/site/heroQuote";
import SectionHeading from "~/components/site/sectionHeading";
import { useLang } from "~/i18n";

// only quotes with permission to publish them
export type Testimonial = {
  quote: { de: string; en: string };
  short?: { de: string; en: string };
  name: string;
  role: { de: string; en: string };
  // link and logo only where the client agreed to it
  href?: string;
  logo?: { src: string; width: number; height: number; onWhite?: boolean };
};

export const testimonials: Testimonial[] = [
  {
    quote: {
      de: "Dank Hannes läuft unsere App heute in einer eigenen, sicheren AWS-Umgebung statt auf Vercel. Mit Staging-System und automatisierten Tests sind wir für den Umgang mit sensiblen Vorsorgedaten deutlich besser aufgestellt.",
      en: "Thanks to Hannes, our app now runs in its own secure AWS environment instead of on Vercel. With a staging system and automated tests, we are much better prepared to handle sensitive health care directive data.",
    },
    name: "Dr. Katharina Eller",
    role: {
      de: "Co-Founder & CTO, tilde ventures GmbH",
      en: "Co-Founder & CTO, tilde ventures GmbH",
    },
    href: "https://www.linkedin.com/in/dr-katharina-eller-a20988101/",
    logo: logos.tilde,
  },
  {
    quote: {
      de: "Hannes hat unsere Integrationsplattform eigenständig aufgebaut und betreut sie bis heute. Sie verarbeitet jede Woche Hunderte Integrationen auf echten Kundendaten – zuverlässig und ohne dass wir uns darum Sorgen machen müssen.",
      en: "Hannes built our integration platform on his own and still looks after it today. It processes hundreds of integrations every week on real customer data – reliably, and without us having to worry about it.",
    },
    name: "Tien Hào Vu",
    role: {
      de: "Head of Service & Management Consulting, blu Systems GmbH",
      en: "Head of Service & Management Consulting, blu Systems GmbH",
    },
    href: "https://www.linkedin.com/in/tien-h%C3%A0o-vu-89a447122/",
    logo: logos.blu,
  },
];

// stacked rows without boxes – who on the left, the quote on the right
// (on phones the name comes below the quote)
export default function Testimonials({
  only,
  className = "",
  centered,
  short,
  after,
}: {
  // a single quote by name, e.g. on an offer page
  only?: string;
  className?: string;
  // narrower and centred, right under a centred hero; otherwise on the
  // same left edge as the other sections
  centered?: boolean;
  // the shortened quote, where one exists
  short?: boolean;
  // something right below the quotes, in the same section (e.g. the prices
  // at a glance on the landing page)
  after?: ReactNode;
}) {
  const lang = useLang();
  // the hero of the page already shows this quote, so it doesn't repeat here
  const inHero = useHeroQuote();
  // (from lg up, where the hero shows it; phones don't see the hero column)
  const shown = testimonials.filter((x) => !only || x.name === only);
  if (shown.length === 0) return null;
  const onlyHero = shown.every((x) => x.name === inHero);

  return (
    <section
      aria-labelledby="testimonials"
      className={`${className ?? ""} ${onlyHero ? "lg:hidden" : ""}`}
    >
      <div
        className={`mx-auto px-4 py-16 sm:px-6 sm:py-24 ${centered ? "max-w-5xl" : "max-w-6xl"}`}
      >
        <SectionHeading eyebrow={lang === "de" ? "Stimmen" : "Kind words"}>
          <span id="testimonials">
            {lang === "de" ? "Was Kunden sagen." : "What clients say."}
          </span>
        </SectionHeading>
        <div className="divide-y divide-line/10 border-y border-line/10">
          {shown.map((testimonial) => (
            <figure
              key={testimonial.name}
              className={`grid gap-6 py-10 md:grid-cols-[18rem_1fr] md:gap-12 ${testimonial.name === inHero ? "lg:hidden" : ""}`}
            >
              <figcaption className="order-last flex items-center gap-4 md:order-first md:flex-col md:items-start">
                {testimonial.logo ? (
                  <img
                    src={testimonial.logo.src}
                    width={testimonial.logo.width}
                    height={testimonial.logo.height}
                    loading="lazy"
                    alt=""
                    className={`h-10 w-auto rounded-lg ${testimonial.logo.onWhite ? "bg-white px-2 py-1" : ""}`}
                  />
                ) : (
                  // no logo: the initial in a circle, like on Google
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/15 font-bold text-accent-text"
                  >
                    {testimonial.name[0]}
                  </span>
                )}
                {testimonial.href ? (
                  <a
                    href={testimonial.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group block"
                  >
                    <span className="flex items-center gap-1.5 font-semibold text-heading transition-colors group-hover:text-accent-text-hover">
                      {testimonial.name}
                      <span
                        aria-hidden="true"
                        className="text-accent-text transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      >
                        ↗
                      </span>
                    </span>
                    <span className="block text-sm text-ink-muted">
                      {testimonial.role[lang]}
                    </span>
                  </a>
                ) : (
                  <span className="block">
                    <span className="block font-semibold text-heading">
                      {testimonial.name}
                    </span>
                    <span className="block text-sm text-ink-muted">
                      {testimonial.role[lang]}
                    </span>
                  </span>
                )}
              </figcaption>
              <blockquote className="border-l border-accent pl-6 text-lg leading-relaxed text-ink-bright sm:text-xl sm:leading-relaxed">
                {lang === "de" ? "„" : "“"}
                {
                  (short && testimonial.short
                    ? testimonial.short
                    : testimonial.quote)[lang]
                }
                {lang === "de" ? "“" : "”"}
              </blockquote>
            </figure>
          ))}
        </div>
        {after}
      </div>
    </section>
  );
}
