import type { ReactNode } from "react";
import ContactBox from "~/components/site/contactBox";
import { useContactLinks } from "~/components/site/contactTopic";
import FaqSection from "~/components/site/faqSection";
import Footer from "~/components/site/footer";
import Header from "~/components/site/header";
import HeroQuote, { HeroQuoteProvider } from "~/components/site/heroQuote";
import { calUrl } from "~/components/site/siteNav";
import SplitHero, { type Fact } from "~/components/site/splitHero";
import { useLang, type Lang } from "~/i18n";

type Faq = { question: string; answer: string };

// the client voice next to the hero, where the page names none of its own
const defaultQuote = "Tien Hào Vu";

// the frame of every cloud offer page: hero on top (the career facts next to
// the photo, a client voice), then the page's own sections, then FAQ and the
// contact box
export default function OfferPage({
  hero,
  heroQuote,
  faq,
  children,
}: {
  hero: {
    title: string;
    highlight: string;
    cta: string;
    text: string;
    // optional: button target other than /contact (e.g. the booking page)
    ctaHref?: string;
  };
  // name of the client voice next to the hero; the sections below leave it out
  heroQuote?: string;
  faq: { heading: string; faqs: Faq[] };
  children: ReactNode;
}) {
  const lang = useLang();
  const links = useContactLinks();
  const quote = heroQuote ?? defaultQuote;
  const ctaHref =
    hero.ctaHref === calUrl ? links.cal : (hero.ctaHref ?? links.contact);

  return (
    <HeroQuoteProvider value={quote}>
      <div className="min-h-screen">
        <Header />

        <main>
          <SplitHero
            title={hero.title}
            highlight={hero.highlight}
            text={hero.text}
            facts={careerFacts(lang)}
            cta={{ label: hero.cta, href: ctaHref }}
            media={<HeroQuote name={quote} />}
          />

          {children}

          <FaqSection
            heading={faq.heading}
            faqs={faq.faqs}
            className="bg-band"
          />

          <ContactBox above="--color-band" />
        </main>

        <Footer />
      </div>
    </HeroQuoteProvider>
  );
}

// the facts next to the photo on the cloud pages (the same as on /about)
export function careerFacts(lang: Lang): Fact[] {
  const de = lang === "de";
  return [
    {
      label: de ? "Freiberuflich" : "Freelance",
      value: de ? "seit 2024" : "since 2024",
    },
    {
      label: de ? "Erfahrung" : "Experience",
      value: `${new Date().getFullYear() - 2019}+ ${de ? "Jahre" : "years"}`,
    },
    { label: de ? "Stationen" : "Previously", value: "KPMG · DigitalService" },
    { label: "Stack", value: "TypeScript · AWS" },
  ];
}
