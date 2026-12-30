export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://media.forloktechnologies.in";
export const SITE_NAME = "ForLokMedia";
export const TAGLINE = "Connecting Local Influence with Local Business.";
export const DESCRIPTION =
  "ForLokMedia connects local businesses in Andhra Pradesh and Telangana with relevant, verified local creators, and helps run the campaign from brief to report.";

export const PARENT_NAME = "Forlok Technologies Private Limited";
export const PARENT_URL = "https://www.forloktechnologies.in";

/** Shared group inbox until ForLokMedia has its own address. */
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@ezway.in";
export const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");

export const NAV = [
  { href: "/brands", label: "For businesses" },
  { href: "/creators", label: "For creators" },
  { href: "/about", label: "About" },
] as const;
