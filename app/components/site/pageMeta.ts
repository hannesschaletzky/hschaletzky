import { siteUrl } from "~/components/site/sitePages";
import { localize, type Lang } from "~/i18n";
import { mail, phone } from "~/components/site/siteNav";

// title, description, link preview (Open Graph), canonical URL and the links
// between the German and English version of a page
// path is the German address ("/cloud"), the English one is derived from it
// image: own preview under /og/<image>-<lang>.png (2x, centred for square crops)
export function pageMeta({
  title,
  description,
  path,
  lang,
  image,
  germanOnly = false,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  lang: Lang;
  image?: string;
  // pages without an English version (the guide) get no language alternates
  germanOnly?: boolean;
  type?: "website" | "article";
}) {
  const urls = {
    de: siteUrl + (path === "/" ? "" : path),
    en: siteUrl + localize(path, "en"),
  };
  const url = urls[lang];
  const alternates = germanOnly
    ? []
    : [
        { tagName: "link", rel: "alternate", hrefLang: "de", href: urls.de },
        { tagName: "link", rel: "alternate", hrefLang: "en", href: urls.en },
        {
          tagName: "link",
          rel: "alternate",
          hrefLang: "x-default",
          href: urls.de,
        },
        {
          property: "og:locale:alternate",
          content: lang === "de" ? "en_US" : "de_DE",
        },
      ];
  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    ...alternates,
    { property: "og:type", content: type },
    { property: "og:site_name", content: "Hannes Schaletzky" },
    { property: "og:locale", content: lang === "de" ? "de_DE" : "en_US" },
    { property: "og:url", content: url },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    {
      property: "og:image",
      content: image
        ? `${siteUrl}/og/${image}-${lang}.png`
        : `${siteUrl}/${lang === "de" ? "og-image-de" : "og-image"}.png`,
    },
    { property: "og:image:width", content: image ? "2400" : "1200" },
    { property: "og:image:height", content: image ? "1260" : "630" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}

// a service with its starting price (net for companies, gross for consumers)
function offer(
  name: string,
  minPrice?: number,
  vatIncluded?: boolean,
  unitText?: string,
) {
  return {
    "@type": "Offer",
    itemOffered: { "@type": "Service", name },
    ...(minPrice !== undefined && {
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice,
        priceCurrency: "EUR",
        valueAddedTaxIncluded: vatIncluded,
        ...(unitText && { unitText }),
      },
    }),
  };
}

// structured data for Google: who offers what, where
export const businessJsonLd = (lang: Lang) => ({
  "script:ld+json": {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Hannes Schaletzky",
    url: siteUrl,
    image: `${siteUrl}/hannes-portrait.jpg`,
    logo: `${siteUrl}/icon-512.png`,
    email: mail,
    telephone: phone.number,
    // the same address as in the imprint
    address: {
      "@type": "PostalAddress",
      streetAddress: "Fasanenstraße 38",
      postalCode: "10719",
      addressLocality: "Berlin",
      addressCountry: "DE",
    },
    // DACH: remote or on-site in Germany, Austria and Switzerland
    areaServed: ["Germany", "Austria", "Switzerland"].map((name) => ({
      "@type": "Country",
      name,
    })),
    founder: {
      "@type": "Person",
      name: "Hannes Schaletzky",
      jobTitle: "Freelance Software Engineer",
      sameAs: [
        "https://linkedin.com/in/hannesschaletzky/",
        "https://github.com/hannesschaletzky",
      ],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: lang === "de" ? "Leistungen" : "Services",
      itemListElement: [
        offer(lang === "de" ? "Architektur-Review" : "Architecture review"),
        offer(lang === "de" ? "Systemintegration" : "System integration"),
        offer(lang === "de" ? "Migration nach AWS" : "Migration to AWS"),
        offer(
          lang === "de" ? "Betrieb & Rufbereitschaft" : "Operations & on-call",
        ),
      ],
    },
    knowsAbout: [
      "System integration",
      "Xurrent (formerly 4me)",
      "IT service management",
      "CMDB",
      "Microsoft Intune",
      "Microsoft Entra ID",
      "Microsoft Graph",
      "AWS",
      "Node.js",
      "TypeScript",
    ],
  },
});

// structured data for the about page: the person behind the business
export const personJsonLd = {
  "script:ld+json": {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Hannes Schaletzky",
    url: `${siteUrl}/about`,
    image: `${siteUrl}/hannes-portrait.jpg`,
    jobTitle: "Freelance Software Engineer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Berlin",
      addressCountry: "DE",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Augsburg",
    },
    knowsLanguage: ["de", "en", "fr"],
    knowsAbout: [
      "System integration",
      "Xurrent (formerly 4me)",
      "IT service management",
      "CMDB",
      "Microsoft Intune",
      "Microsoft Entra ID",
      "Microsoft Graph",
      "AWS",
      "Node.js",
      "TypeScript",
    ],
    sameAs: [
      "https://linkedin.com/in/hannesschaletzky/",
      "https://github.com/hannesschaletzky",
      "https://blog.hschaletzky.com",
    ],
  },
};

// structured data for a page of the cloud area: the service, the path to it
// (start › cloud › service) and its questions with answers
export function serviceJsonLd({
  name,
  description,
  path,
  lang,
  faqs,
}: {
  name: string;
  description: string;
  path: string;
  lang: Lang;
  faqs: { question: string; answer: string }[];
}) {
  const url = siteUrl + localize(path, lang);
  const de = lang === "de";
  const crumbs = [
    { name: de ? "Start" : "Home", url: siteUrl + localize("/", lang) },
    {
      name: de ? "Cloud & Integrationen" : "Cloud & Integrations",
      url: siteUrl + localize("/cloud", lang),
    },
    ...(path === "/cloud" ? [] : [{ name, url }]),
  ];
  return {
    "script:ld+json": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          name,
          description,
          url,
          serviceType: name,
          provider: {
            "@type": "ProfessionalService",
            name: "Hannes Schaletzky",
            url: siteUrl,
          },
          areaServed: ["Germany", "Austria", "Switzerland"].map((country) => ({
            "@type": "Country",
            name: country,
          })),
          inLanguage: lang,
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((crumb, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: crumb.name,
            item: crumb.url,
          })),
        },
        {
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        },
      ],
    },
  };
}
