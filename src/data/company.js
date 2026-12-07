import { contactData } from "./contact-data";

// Single source of truth for company facts reused across the site.
export const COMPANY_NAME = "Pharmapack Pharmaceutical Industries";
export const SITE_URL = "https://www.pharmapackegypt.com";
export const FOUNDED_YEAR = 2003;
export const yearsSinceFounded = () => new Date().getFullYear() - FOUNDED_YEAR;

export const SOCIAL_LINKS = [
  { name: "Facebook", href: "https://www.facebook.com/pharmapackegypt" },
  { name: "Instagram", href: "https://www.instagram.com/pharmapackegypt/" },
];

// Shared Open Graph settings. A page that sets its own `openGraph` replaces
// the layout's, so pages spread this in.
export const siteOpenGraph = {
  siteName: COMPANY_NAME,
  type: "website",
  locale: "en_US",
};

// Structured data (schema.org) that tells search engines who the company is.
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY_NAME,
  alternateName: "Pharmapack",
  url: SITE_URL,
  logo: `${SITE_URL}/logos/pharmapack-logo.png`,
  foundingDate: String(FOUNDED_YEAR),
  email: contactData.contactInfo.email,
  telephone: contactData.contactInfo.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Piece 184 A, First Industrial Zone",
    addressLocality: "6th of October City",
    addressRegion: "Giza",
    addressCountry: "EG",
  },
  sameAs: SOCIAL_LINKS.map((s) => s.href),
};
