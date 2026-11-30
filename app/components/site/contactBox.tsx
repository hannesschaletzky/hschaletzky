import Peak from "~/components/site/peak";
import { useContactLinks } from "~/components/site/contactTopic";
import { mail, phone } from "~/components/site/siteNav";
import { useLocation } from "react-router";
import { localize, useLang } from "~/i18n";

// the closing box on every page: photo with the about link on the left, centred
// in the space before the text, the ways to get in touch on the right
// calm on the dark page: only the call button is teal
// the same gap above the box on every page: the section above ends with its
// own padding, the box adds the rest
export default function ContactBox({
  above,
}: {
  // the colour of the section above, e.g. "--color-band": it then runs
  // on behind the gap and the upper half of the box, without a dark band
  above?: string;
}) {
  const lang = useLang();
  const de = lang === "de";
  // on an offer page the mail subject and the booking note name that offer
  const links = useContactLinks();
  const onAbout = useLocation().pathname === localize("/about", lang);
  // the box always sits right above the footer: its lower half lies on the
  // footer colour, so both belong together
  return (
    <section
      id="contact"
      style={above ? { background: `var(${above})` } : undefined}
      className="scroll-mt-20 pt-8 sm:pt-24"
    >
      {/* the colour changes exactly at the middle of the box */}
      <div
        style={{
          background: `linear-gradient(to bottom, ${above ? `var(${above})` : "transparent"} 50%, var(--color-surface) 50%)`,
        }}
        className="px-4 sm:px-6"
      >
        {/* by day pure white with a soft warm shadow: the off-white footer and
            the beige band would swallow it; the peak a darker beige */}
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl px-8 py-10 sm:pr-12 border border-line/10 bg-band day:bg-white day:shadow-xl day:shadow-accent-text/10 md:pl-0">
          <Peak className="pointer-events-none absolute -bottom-16 -right-10 h-60 w-auto text-page/60 day:text-[#e6d8bf]" />
          <div className="relative grid gap-10 md:grid-cols-[18.5rem_1fr] md:items-center md:gap-0">
            {onAbout ? (
              // on /about itself the photo alone: a link to the page you're on
              // would lead nowhere
              <img
                src="/hannes-portrait.jpg"
                width={960}
                height={960}
                loading="lazy"
                alt=""
                className="h-32 w-32 justify-self-center rounded-full object-cover ring-4 ring-line/15"
              />
            ) : (
              // photo and text are one link, so both share the hover
              <a
                href={localize("/about", lang)}
                className="group flex flex-col items-center gap-4 justify-self-center"
              >
                <img
                  src="/hannes-portrait.jpg"
                  width={960}
                  height={960}
                  loading="lazy"
                  alt=""
                  className="h-32 w-32 rounded-full object-cover ring-4 ring-line/15 transition group-hover:-translate-y-0.5 group-hover:ring-line/40"
                />
                <span className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-[0.15em] text-ink transition group-hover:text-heading">
                  {de ? "Mehr über mich" : "More about me"}
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </a>
            )}
            <div>
              <h2 className="text-balance text-3xl font-bold leading-tight text-heading">
                {de ? "Lassen Sie uns sprechen." : "Let's talk."}
              </h2>
              <p className="mt-3 max-w-xl text-lg text-ink">
                {de
                  ? "Sie sprechen immer direkt mit mir. Das Erstgespräch ist kostenlos."
                  : "You always talk to me directly. The intro call is free."}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {/* the free call is the main action, mail and phone second */}
                <a
                  href={links.cal}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-accent px-5 py-2.5 font-semibold text-on-accent transition hover:bg-accent-hover"
                >
                  {de
                    ? "Kostenloses Erstgespräch buchen"
                    : "Book a free intro call"}
                </a>
                <a
                  href={links.mail}
                  className="rounded-full border px-5 py-2.5 font-semibold transition border-line/20 text-heading hover:border-line/50"
                >
                  {mail}
                </a>
                <a
                  href={phone.href}
                  className="rounded-full border px-5 py-2.5 font-semibold transition border-line/20 text-heading hover:border-line/50"
                >
                  {phone.label}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
