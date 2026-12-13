export const SITE_URL = "https://peonode.com";
export const SITE_NAME = "PeoNode";

// Brand positioning — used where it fits naturally (hero copy, homepage
// metadata, schema). Never auto-appended to other pages' descriptions.
export const SITE_TAGLINE =
  "PeoNode — Technology Resources, Hosting Reviews & Free Online Tools";

export const SITE_DESCRIPTION =
  "PeoNode brings together hosting reviews, domain research, developer tutorials, technical SEO guides, and free online tools for DNS, IP, and image tasks.";

// Sitewide keyword themes — homepage/schema use only. Individual pages must
// declare their own keywords; do not merge these into every page.
export const TARGET_KEYWORDS = [
  "free web tools",
  "DNS propagation checker",
  "IP lookup tool",
  "image compressor",
  "technical SEO audit",
  "programmable SEO",
];

/** Default title when a page does not supply its own. */
export const DEFAULT_TITLE = `${SITE_NAME} — Technology Resources, Free Online Tools & Hosting Reviews`;

export const DEFAULT_OG_IMAGE = `${SITE_URL}/blog-banner-1200x675.webp`;
export const DEFAULT_OG_IMAGE_ALT =
  "PeoNode technology resources, hosting reviews, and free online tools";

/**
 * Social profiles. These still resolve to the accounts created under the
 * previous brand; swap them for the PeoNode handles once those accounts
 * exist. Centralised here so the change is a single edit.
 */
export const SOCIAL_LINKS = [
  "https://www.facebook.com/rankstack",
  "https://twitter.com/rankstack",
  "https://www.linkedin.com/company/rankstack",
  "https://www.instagram.com/rankstack",
  "https://www.youtube.com/@rankstack",
];

/** X/Twitter handle used for twitter:site and twitter:creator meta. */
export const TWITTER_HANDLE = "@rankstack";

/** Public contact address used in the footer, contact pages and JSON-LD. */
export const CONTACT_EMAIL = "hello@peonode.com";

export function absoluteUrl(path = "/") {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Page metadata factory for the App Router Metadata API.
 * - Descriptions are used exactly as provided (no tagline append, no slicing).
 * - Keywords are page-specific (no sitewide merge).
 * - Canonical always matches the sitemap URL (no trailing slash).
 */
export function createMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  image = DEFAULT_OG_IMAGE,
  imageAlt = DEFAULT_OG_IMAGE_ALT,
  type = "website",
  publishedTime,
  modifiedTime,
  section,
  tags,
  noIndex = false,
} = {}) {
  const url = absoluteUrl(path);
  const resolvedTitle = title
    ? `${title} | ${SITE_NAME}`
    : DEFAULT_TITLE;
  const resolvedDescription = description || SITE_DESCRIPTION;

  return {
    title: { absolute: resolvedTitle },
    description: resolvedDescription,
    keywords: Array.from(new Set(keywords.filter(Boolean))),
    alternates: {
      canonical: url,
    },
    openGraph: {
      type,
      url,
      siteName: SITE_NAME,
      locale: "en_US",
      title: resolvedTitle,
      description: resolvedDescription,
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(section ? { section } : {}),
      ...(tags?.length ? { tags } : {}),
    },
    twitter: {
      card: "summary_large_image",
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      title: resolvedTitle,
      description: resolvedDescription,
      images: [image],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}
