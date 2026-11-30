import type { ReactNode } from "react";
import { primaryButton } from "~/components/site/buttons";
import Mountains from "~/components/site/mountains";

// the hero of about, stack and side projects: the same as on the start page,
// at least one screen high with the big mountains and the round portrait above
// the heading
export default function PageHero({
  title,
  highlight,
  children,
  cta,
}: {
  title: string;
  highlight: string;
  children: ReactNode;
  cta: { label: string; href: string };
}) {
  return (
    <section
      // at least one screen high (minus the header: 77 px on phones, 69 px
      // from md up), text centred above the mountains; the bottom padding keeps
      // room for them (a bit more than their height, so the peak never touches
      // the button); -mb-px overlaps the next section so no hairline shows
      className="relative -mb-px flex min-h-[calc(100svh-77px)] flex-col justify-center overflow-hidden pb-82 sm:pb-[max(26.5rem,calc(100vw/5.5+2rem))] md:min-h-[calc(100svh-69px)]"
    >
      <Mountains heightClass="h-76 sm:h-100" />
      <div className="relative mx-auto max-w-4xl px-4 pt-14 text-center sm:px-6 sm:pt-20">
        <img
          src="/hannes-portrait.jpg"
          width={960}
          height={960}
          alt="Hannes Schaletzky"
          className="mx-auto mb-10 h-28 w-28 rounded-full object-cover ring-2 ring-accent/50 ring-offset-4 ring-offset-page sm:h-36 sm:w-36"
        />
        <h1 className="text-4xl font-light leading-tight text-heading sm:text-6xl sm:leading-none">
          {title}
          {/* own line, balanced: no single word alone at the end */}
          <span className="block text-balance font-semibold text-accent-text">
            {highlight}
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-balance text-lg">{children}</p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={cta.href}
            // external links (GitHub) open in a new tab
            {...(cta.href.startsWith("http") && {
              target: "_blank",
              rel: "noreferrer",
            })}
            className={primaryButton}
          >
            {cta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
