import type { ReactNode } from "react";
import { primaryButton } from "~/components/site/buttons";

export type Fact = { label: string; value: string };

// the hero of the cloud pages: text on the left, a client voice on the right,
// no mountains. The h1 keeps the words of the page (search terms). Below the
// text the photo next to the facts in 2 × 2, then the button
export default function SplitHero({
  title,
  highlight,
  text,
  facts,
  cta,
  media,
}: {
  title: string;
  highlight: string;
  text: ReactNode;
  facts?: Fact[];
  cta: { label: string; href: string };
  // right column from lg up
  media?: ReactNode;
}) {
  const label =
    "text-[11px] font-semibold uppercase tracking-[0.08em] sm:text-xs sm:tracking-[0.12em]";

  return (
    <section className="border-b border-line/10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-12 pt-8 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <h1 className="text-balance text-4xl font-light leading-tight text-heading sm:text-5xl sm:leading-[1.1]">
            {title}
            {/* own line, balanced: no single word alone at the end */}
            <span className="block text-balance font-semibold text-accent-text">
              {highlight}
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed">
            {text}
          </p>

          {facts && (
            // cloud: the photo next to the facts in 2 × 2, plain (the quote is
            // the only box) with grey labels. On phones values with " · " go
            // on separate lines
            <div className="mt-6 flex items-center gap-4 min-[360px]:gap-6">
              <img
                src="/hannes-portrait.jpg"
                width={960}
                height={960}
                alt="Hannes Schaletzky"
                className="h-24 w-24 shrink-0 rounded-full object-cover ring-2 ring-accent/50 ring-offset-2 ring-offset-page sm:h-28 sm:w-28"
              />
              <dl className="grid grid-cols-[auto_auto] gap-x-4 gap-y-3 min-[360px]:gap-x-7 sm:gap-x-12 sm:gap-y-4">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className={`text-ink-muted ${label}`}>{fact.label}</dt>
                    <dd className="mt-0.5 whitespace-nowrap text-base font-bold leading-snug text-heading sm:text-xl">
                      {fact.value.split(" · ").map((part, i) => (
                        <span key={part}>
                          {i > 0 && (
                            <span className="hidden sm:inline"> · </span>
                          )}
                          <span className="block sm:inline">{part}</span>
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div
            id="hero-cta"
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
          >
            <a
              href={cta.href}
              {...(cta.href.startsWith("http") && {
                target: "_blank",
                rel: "noreferrer",
              })}
              className={`text-center ${primaryButton}`}
            >
              {cta.label}
            </a>
          </div>
        </div>
        {media && <div className="hidden lg:block">{media}</div>}
      </div>
    </section>
  );
}
