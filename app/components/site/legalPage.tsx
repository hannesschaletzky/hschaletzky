import type { ReactNode } from "react";
import Footer from "~/components/site/footer";
import Header from "~/components/site/header";

// layout for the legal pages (German, as required for a German business)
export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen" lang="de">
      <Header />
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
        {/* hyphens: "Datenschutzerklärung" is wider than a small phone */}
        <h1 className="hyphens-auto break-words text-4xl font-light text-heading sm:text-5xl">
          {title}
        </h1>
        <p className="mt-3 text-sm text-ink-muted">Stand: {updated}</p>
        <div className="mt-12 space-y-10 leading-relaxed">{children}</div>
      </main>
      <Footer />
    </div>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold text-heading">{title}</h2>
      {children}
    </section>
  );
}

export function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-accent-text underline underline-offset-4 hover:text-accent-text-hover"
    >
      {children}
    </a>
  );
}
