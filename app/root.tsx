import type { LinksFunction, LoaderFunctionArgs } from "react-router";
import type { ReactNode } from "react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteError,
} from "react-router";
import Footer from "~/components/site/footer";
import Header from "~/components/site/header";
import { localize, useLang } from "~/i18n";
import styles from "~/tailwind.css?url";

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: styles },
  // preload the two weights used above the fold
  {
    rel: "preload",
    href: "/fonts/source-sans-3-latin-300-normal.woff2",
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  },
  {
    rel: "preload",
    href: "/fonts/source-sans-3-latin-400-normal.woff2",
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  },
  // favicons
  { rel: "icon", href: "/favicon.ico", sizes: "48x48" },
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  { rel: "manifest", href: "/site.webmanifest" },
];

function Document({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  const lang = useLang();
  return (
    <html lang={lang}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#15233A" />
        {/* the saved light/dark choice, before the first paint (themeToggle.tsx) */}
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        {title && <title>{title}</title>}
        <Meta />
        <Links />
        {import.meta.env.PROD && <Analytics />}
      </head>
      <body className="bg-page font-brand text-ink antialiased">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

const themeInit = `try{if(localStorage.getItem("theme")==="day"){document.documentElement.dataset.theme="day";document.querySelector('meta[name="theme-color"]').setAttribute("content","#F6F1E7")}}catch(e){}`;

// cookieless visitor stats (Plausible, self-hosted on stats.hschaletzky.com).
// Script and events go through this domain (Caddy forwards /js/pa-* and /api/event),
// so the browser never talks to a third party. Clicks on the intro call, email and
// phone leave the site without a request, so they are counted here as events.
const plausibleInit = `
window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};
plausible.init({endpoint:"/api/event"});
document.addEventListener("click",function(e){
  var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(!a)return;
  var h=a.getAttribute("href")||"";
  var n=h.indexOf("cal.com/")>-1?"Erstgespräch":h.indexOf("mailto:")===0?"E-Mail":h.indexOf("tel:")===0?"Telefon":null;
  if(n)window.plausible(n);
},true);
`;

function Analytics() {
  return (
    <>
      <script async src="/js/pa-zJRtAXMl_Y8qMFPzUAxeh.js" />
      <script dangerouslySetInnerHTML={{ __html: plausibleInit }} />
    </>
  );
}

// the website business moved to IT-Wart (2026-12): its former pages, the guide
// and the old addresses that once led there answer 410 Gone, so search engines
// drop them
const gonePrefixes = ["/websites", "/ratgeber"];
const goneOld = [
  "/website-check-up",
  "/website-erstellen",
  "/hosting-wartung",
  "/e-mail-einrichtung",
  "/google-sichtbarkeit",
  "/website-sprechstunde",
  "/website-sicherheit",
];

// runs for every request, also when no route matches
export function loader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const en = url.pathname.startsWith("/en/");
  const path = (en ? url.pathname.slice(3) : url.pathname).replace(/\/$/, "");
  const gone =
    goneOld.includes(path) ||
    gonePrefixes.some((p) => path === p || path.startsWith(p + "/"));
  if (gone) throw new Response("Gone", { status: 410 });
  return null;
}

// the 410 check only matters on the first request, not on every click
export const shouldRevalidate = () => false;

export default function App() {
  return (
    <Document>
      <Outlet />
    </Document>
  );
}

// 404 and unexpected errors, rendered in the site design
export function ErrorBoundary() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  const gone = isRouteErrorResponse(error) && error.status === 410;
  const lang = useLang();
  const text =
    lang === "de"
      ? {
          title: gone
            ? "Seite entfernt"
            : notFound
              ? "Seite nicht gefunden"
              : "Fehler",
          label: gone ? "410" : notFound ? "404" : "Fehler",
          heading: gone
            ? "Dieses Angebot gibt es nicht mehr."
            : notFound
              ? "Diese Seite gibt es nicht."
              : "Etwas ist schiefgelaufen.",
          text: gone
            ? "Ich biete keine Websites mehr an. Auf der Startseite finden Sie, was ich heute mache: Cloud und Integrationen."
            : notFound
              ? "Vielleicht ist sie umgezogen. Auf der Startseite finden Sie alles Wichtige."
              : "Bitte versuchen Sie es gleich noch einmal.",
          back: "Zur Startseite",
        }
      : {
          title: gone ? "Page removed" : notFound ? "Page not found" : "Error",
          label: gone ? "410" : notFound ? "404" : "Error",
          heading: gone
            ? "This offer is no longer available."
            : notFound
              ? "This page doesn't exist."
              : "Something went wrong.",
          text: gone
            ? "I no longer offer websites. The home page shows what I do today: cloud and integrations."
            : notFound
              ? "Maybe it moved. You'll find everything important on the home page."
              : "Please try again in a moment.",
          back: "Back to the start",
        };

  return (
    <Document title={`${text.title} | Hannes Schaletzky`}>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="mx-auto flex max-w-3xl flex-1 flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-text">
            {text.label}
          </p>
          <h1 className="mt-4 text-4xl font-light text-heading sm:text-5xl">
            {text.heading}
          </h1>
          <p className="mt-6 text-lg">{text.text}</p>
          <a
            href={localize("/", lang)}
            className="mt-10 rounded-full bg-accent px-6 py-3 font-semibold text-on-accent transition hover:bg-accent-hover"
          >
            {text.back}
          </a>
        </main>
        <Footer />
      </div>
    </Document>
  );
}
