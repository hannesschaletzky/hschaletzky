import { useLocation } from "react-router";
import { useEffect, useState } from "react";
import {
  getSiteMap,
  getSiteNav,
  isGermanOnly,
} from "~/components/site/siteNav";
import { localize, switchLang, useLang } from "~/i18n";

// the language switch links to the same page in the other language (the
// German-only pages, legal texts and the guide, switch to the English start page)
function useOtherLang() {
  const lang = useLang();
  const { pathname, search } = useLocation();
  // the topic of a request (?thema=…, see contactTopic.ts) survives the switch
  const thema = new URLSearchParams(search).get("thema");
  const href = isGermanOnly(pathname)
    ? "/en"
    : switchLang(pathname) +
      (thema ? `?thema=${encodeURIComponent(thema)}` : "");
  return { lang, href } as const;
}

// DE | EN in a rounded frame, the active language filled
function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, href } = useOtherLang();
  return (
    <div
      className={`flex items-center rounded-full border border-line/20 p-0.5 text-xs font-semibold ${className}`}
    >
      {(["de", "en"] as const).map((code) =>
        code === lang ? (
          <span
            key={code}
            aria-current="true"
            className="rounded-full bg-heading px-2.5 py-1 text-page"
          >
            {code.toUpperCase()}
          </span>
        ) : (
          <a
            key={code}
            href={href}
            hrefLang={code}
            lang={code}
            aria-label={code === "de" ? "Deutsch" : "English"}
            className="rounded-full px-2.5 py-1 text-ink transition hover:text-heading"
          >
            {code.toUpperCase()}
          </a>
        ),
      )}
    </div>
  );
}

export default function Header() {
  const lang = useLang();
  const de = lang === "de";
  const [menuOpen, setMenuOpen] = useState(false);
  // the first three groups belong to the three main links, in the same order
  const siteMap = getSiteMap(lang);

  // close the mobile menu with Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-20 border-b border-line/10 bg-page/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6">
        <a
          href={localize("/", lang)}
          aria-label={
            de ? "Hannes Schaletzky – Startseite" : "Hannes Schaletzky – home"
          }
        >
          {/* white letters and a teal A at night, navy and caramel by day */}
          <img
            src="/brand/hasc-wortmarke-night.svg"
            width={525}
            height={121}
            alt="HASC"
            className="h-5 w-auto sm:h-6 day:hidden"
          />
          <img
            src="/brand/hasc-wortmarke-day.svg"
            width={525}
            height={121}
            alt=""
            className="hidden h-5 w-auto sm:h-6 day:block"
          />
        </a>
        <nav
          aria-label={de ? "Hauptnavigation" : "Main navigation"}
          className="flex items-center gap-3 text-sm sm:gap-6"
        >
          {/* each main link opens a small menu with the pages of its area, on
              hover and on keyboard focus (CSS only, so it works without
              JavaScript). The link itself leads to the overview */}
          {getSiteNav(lang).map((link, i) => (
            // only with a mouse (pointer-fine): on a touch screen a tap opens
            // the page, never the menu, so tablets get the menu button instead
            <div
              key={link.href}
              className="group relative hidden md:pointer-fine:block"
            >
              <a
                href={link.href}
                className="inline-flex items-center gap-1.5 hover:text-heading group-focus-within:text-heading group-hover:text-heading"
              >
                {link.label}
                <svg
                  viewBox="0 0 12 12"
                  className="h-2.5 w-2.5 text-ink-muted transition-transform group-focus-within:rotate-180 group-hover:rotate-180"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2.5 4.5 6 8l3.5-3.5" />
                </svg>
              </a>
              {/* the padding above the box bridges the gap, so the menu stays
                  open on the way down; it closes with a short delay */}
              <div className="invisible absolute -left-5 top-full pt-5 opacity-0 transition-[opacity,visibility] delay-100 duration-150 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:delay-0 group-hover:visible group-hover:opacity-100 group-hover:delay-0">
                <ul className="min-w-60 rounded-2xl border border-line/10 bg-surface p-2 shadow-xl shadow-black/30">
                  {/* without the overview: the main link already leads there */}
                  {siteMap[i].links.slice(1).map((sub) => (
                    <li key={sub.href}>
                      <a
                        href={sub.href}
                        {...(sub.external && {
                          target: "_blank",
                          rel: "noreferrer",
                        })}
                        className="block whitespace-nowrap rounded-xl px-3 py-2 text-ink-soft hover:bg-line/5 hover:text-heading focus-visible:bg-line/5"
                      >
                        {sub.label}
                        {sub.external && <span aria-hidden="true"> ↗</span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          <LangSwitch />
          <a
            href={localize("/contact", lang)}
            className="rounded-full bg-accent px-4 py-2 font-semibold text-on-accent transition hover:bg-accent-hover"
          >
            {de ? "Kontakt" : "Contact"}
          </a>
          <button
            type="button"
            aria-label={
              menuOpen
                ? de
                  ? "Menü schließen"
                  : "Close menu"
                : de
                  ? "Menü öffnen"
                  : "Open menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-heading hover:bg-line/10 md:pointer-fine:hidden"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </nav>
      </div>

      {/* mobile menu with every page */}
      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label={de ? "Menü" : "Menu"}
          // the header sticks to the top, so the menu scrolls inside itself:
          // at most the rest of the screen below the header bar (77 px)
          className="max-h-[calc(100dvh-77px)] overflow-y-auto overscroll-contain border-t border-line/10 bg-page px-4 pb-8 pt-4 sm:px-6 md:pointer-fine:hidden"
        >
          {siteMap.map((group) => (
            <div key={group.title} className="mt-4">
              {/* the heading leads to the group's main page, as in the footer */}
              <p className="text-xs font-semibold uppercase tracking-[0.2em]">
                <a
                  href={group.links[0].href}
                  onClick={() => setMenuOpen(false)}
                  className="inline-block py-1 text-accent-text hover:text-accent-text-hover"
                >
                  {group.title}
                </a>
              </p>
              <ul className="mt-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      {...(link.external && {
                        target: "_blank",
                        rel: "noreferrer",
                      })}
                      onClick={() => setMenuOpen(false)}
                      className="block py-2 text-lg text-heading hover:text-accent-text-hover"
                    >
                      {link.label}
                      {link.external && <span aria-hidden="true"> ↗</span>}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      )}
    </header>
  );
}
