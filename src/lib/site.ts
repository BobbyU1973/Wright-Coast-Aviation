import { flightCircleShopUrl } from "@/lib/flight-circle";

export const siteConfig = {
  name: process.env.NEXT_PUBLIC_BUSINESS_NAME || "Wright Coast Aviation",
  domain: "wrightcoastaviation.com",
  canonicalUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://wrightcoastaviation.com",
  flightCircleUrl:
    process.env.NEXT_PUBLIC_FLIGHTCIRCLE_URL ||
    flightCircleShopUrl,
  contactEmail:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@wrightcoastaviation.com",
  phone: process.env.NEXT_PUBLIC_PHONE || "(336) 416-1834",
  phoneHref: process.env.NEXT_PUBLIC_PHONE_HREF || "+13364161834",
  location:
    process.env.NEXT_PUBLIC_LOCATION_LABEL ||
    "Dare County Regional Airport, Manteo, NC",
  address: {
    streetAddress: "410 Airport Road",
    addressLocality: "Manteo",
    addressRegion: "NC",
    postalCode: "27954",
    addressCountry: "US"
  },
  geo: {
    latitude: 35.9189828,
    longitude: -75.6955358
  },
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61562992080545",
    instagram: "https://www.instagram.com/wrightcoastaviation/",
    tiktok: "https://www.tiktok.com/@wright.coast.avia",
    youtube: "https://www.youtube.com/@WrightCoastAviation"
  }
};

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/learn-to-fly", label: "Learn to Fly" },
  { href: "/services", label: "Reserve Your Spot" },
  { href: "/gallery", label: "Gallery" },
  { href: "/testimonials", label: "Reviews" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" }
];

export const adminNavItems = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/gallery", label: "Photos" },
  { href: "/admin/testimonials", label: "Reviews" },
  { href: "/admin/faqs", label: "FAQs" },
  { href: "/admin/services", label: "Services" },
  { href: "/admin/leads", label: "Leads" }
];
