import { SITE_CONFIG } from "./constants";

export interface SeoOptions {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  imageType?: string;
  type?: "website" | "article";
}

export function createSeoMeta(options: SeoOptions = {}) {
  const {
    title = `${SITE_CONFIG.name} | ${SITE_CONFIG.university}`,
    description = SITE_CONFIG.description,
    path = "",
    image = SITE_CONFIG.ogImage,
    imageWidth = SITE_CONFIG.ogImageWidth,
    imageHeight = SITE_CONFIG.ogImageHeight,
    imageAlt = SITE_CONFIG.ogImageAlt,
    imageType = SITE_CONFIG.ogImageType,
    type = "website",
  } = options;

  const slug = path.replace(/^\/+|\/+$/g, "");
  const home = SITE_CONFIG.url + "/";
  const canonicalUrl = slug ? home + slug + "/" : home;
  const group = { "@id": home + "#group" };
  const site = { "@id": home + "#website" };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...group,
        "@type": "Organization",
        name: SITE_CONFIG.name,
        alternateName: [
          SITE_CONFIG.shortName,
          "AWS Student Builder Group at University of Sri Jayewardenepura",
        ],
        areaServed: { "@type": "Country", name: "Sri Lanka" },
        url: home,
        email: SITE_CONFIG.links.email,
        sameAs: [
          SITE_CONFIG.links.linkedin,
          SITE_CONFIG.links.meetup,
          SITE_CONFIG.links.whatsapp,
        ],
      },
      {
        ...site,
        "@type": "WebSite",
        name: SITE_CONFIG.name,
        url: home,
        publisher: group,
      },
      {
        "@type":
          slug === "contact"
            ? "ContactPage"
            : slug === "team"
              ? "AboutPage"
              : "WebPage",
        "@id": canonicalUrl + "#page",
        url: canonicalUrl,
        name: title,
        description,
        isPartOf: site,
        about: group,
        inLanguage: "en",
        ...(!slug && {
          hasPart: {
            "@type": "FAQPage",
            "@id": home + "#faq",
            mainEntity: [
              {
                "@type": "Question",
                name: "Who can join AWS SBG USJ?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Students from every faculty at USJ are welcome. You can join without prior coding or cloud experience.",
                },
              },
              {
                "@type": "Question",
                name: "How do I join?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Follow our WhatsApp channel for announcements and sign up for sessions on Meetup.",
                },
              },
              {
                "@type": "Question",
                name: "Can I lead a workshop?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Email the team with your topic and what students would build.",
                },
              },
            ],
          },
        }),
      },
    ],
  };

  return {
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(schema).replace(/</g, "\\u003c"),
      },
    ],
    meta: [
      { charSet: "utf-8" as const },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title },
      { name: "description", content: description },
      { name: "theme-color", content: "#0D0D0D" },

      // Open Graph Protocol (Facebook, LinkedIn, Slack, Discord, WhatsApp)
      { property: "og:type", content: type },
      { property: "og:site_name", content: SITE_CONFIG.name },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonicalUrl },
      { property: "og:image", content: image },
      { property: "og:image:secure_url", content: image },
      { property: "og:image:type", content: imageType },
      { property: "og:image:width", content: String(imageWidth) },
      { property: "og:image:height", content: String(imageHeight) },
      { property: "og:image:alt", content: imageAlt },
      { property: "og:locale", content: "en_LK" },

      // Twitter Card tags
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
      { name: "twitter:image:alt", content: imageAlt },
    ],
    links: [{ rel: "canonical", href: canonicalUrl }],
  };
}
