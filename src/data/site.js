// Central site settings: brand text, contact details, menu links. Change them here and every page updates.
import { services } from "@/data/services";
import { projects } from "@/data/portfolio";

export const siteConfig = {
  name: "LiftSky24",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://liftsky24.com",
  tagline: "Websites, software, apps and marketing that lift your business higher.",
  title: "LiftSky24 | Web, App, SEO and Digital Marketing Agency",
  description:
    "LiftSky24 designs and builds websites, software, mobile apps and AI chatbots, then brings in customers with SEO, social media and performance marketing. One team, from first sketch to monthly growth.",
  keywords: [
    "web development company",
    "app development",
    "software development",
    "SEO services",
    "social media marketing",
    "digital marketing agency",
    "AI chatbot development",
    "LiftSky24",
  ],
  email: "contact.liftsky24@gmail.com",
  phone: "+91 88757 96652",
  phoneHref: "+918875796652",
  address: "Jaipur, Rajasthan, India",
  country: "IN",
  hours: "Mon to Sat, 10am to 7pm IST",
  locale: "en_IN",
  // Add real profile URLs here; they are used in structured data (sameAs).
  social: [],
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
};

// Header menu. "Services" gets the dropdown automatically from data/services.js
export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", children: services.map((s) => ({ label: s.name, href: `/services/${s.slug}`, icon: s.icon, text: s.short })) },
  { label: "Industries", href: "/industries" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

// Footer
export const footerQuickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  ...(projects.length ? [{ label: "Portfolio", href: "/portfolio" }] : []),
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
export const footerServiceLinks = services.map((s) => ({ label: s.name, href: `/services/${s.slug}` }));
export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Refund Policy", href: "/refund-policy" },
];
