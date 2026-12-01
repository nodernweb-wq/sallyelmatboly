export const abs = (SITE, p) => (!p ? "" : /^https?:/.test(p) ? p : SITE.url.replace(/\/$/, "") + p);

export function buildMetadata({ SITE }) {
  return {
    metadataBase: new URL(SITE.url),
    title: { absolute: SITE.title },
    description: SITE.description,
    keywords: SITE.keywords,
    authors: [{ name: SITE.owner }],
    alternates: { canonical: "/" },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
    openGraph: { type: "website", url: SITE.url, siteName: SITE.name, title: SITE.title, description: SITE.description, locale: SITE.locale, images: [{ url: abs(SITE, SITE.ogImage), alt: SITE.title }] },
    twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description, images: [abs(SITE, SITE.ogImage)] },
    other: { "geo.region": "EG", "geo.placename": SITE.countryName },
    verification: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION } : undefined,
    formatDetection: { telephone: false },
  };
}

export function jsonLd({ SITE, HERO, SERVICES, CONTACT_LINKS: C, WORKS }) {
  const sameAs = [C.instagram, C.tiktok].filter((u) => u && u.length > 30);
  const person = { "@type": "Person", "@id": `${SITE.url}/#person`, name: SITE.owner, jobTitle: SITE.role, url: SITE.url, image: abs(SITE, HERO.image), worksFor: { "@id": `${SITE.url}/#business` }, sameAs, knowsAbout: ["مونتاج الفيديو", "الريلز", "إعلانات UGC", "كتابة السكريبت", "مونتاج البودكاست"] };
  const business = {
    "@type": ["ProfessionalService", "LocalBusiness"], "@id": `${SITE.url}/#business`, name: SITE.name, url: SITE.url, logo: abs(SITE, SITE.logo), image: abs(SITE, HERO.image), description: SITE.description,
    address: { "@type": "PostalAddress", addressCountry: "EG" }, areaServed: [{ "@type": "Country", name: "Egypt" }, "Worldwide"], founder: { "@id": `${SITE.url}/#person` }, sameAs, inLanguage: "ar",
    telephone: C.whatsapp ? `+${C.whatsapp}` : undefined, priceRange: "$$",
    hasOfferCatalog: { "@type": "OfferCatalog", name: SERVICES.title, itemListElement: SERVICES.items.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.text } })) },
  };
  const videos = WORKS.items.filter((w) => w.video).map((w) => ({ "@type": "VideoObject", name: w.title, description: w.title, thumbnailUrl: abs(SITE, w.cover), contentUrl: abs(SITE, w.video), uploadDate: "2025-01-01" }));
  return { "@context": "https://schema.org", "@graph": [{ "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: SITE.name, inLanguage: "ar", publisher: { "@id": `${SITE.url}/#business` } }, person, business, ...videos] };
}
