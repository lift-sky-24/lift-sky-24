import PageHero from "@/components/common/PageHero";
import LegalDocument from "@/components/legal/LegalDocument";
import { buildMetadata } from "@/lib/seo";

// Legal text. Have a lawyer review it before going live.
const legalUpdated = "2026-12-08";
const legalUpdatedLabel = "8 December 2026";

const sections = [
  {
    heading: "Who we are",
    paragraphs: [
      "LiftSky24 (“we”, “us”) is a digital agency offering web development, software and app development, SEO, social media marketing and digital marketing. This policy explains what personal data we collect through our website and services and how we use it."
    ]
  },
  {
    heading: "Information we collect",
    paragraphs: [
      "Information you give us: your name, email, phone number, company, budget and project details when you fill in a form, email us or call us.",
      "Information collected automatically: device and browser type, pages visited, approximate location and referral source, collected through cookies and analytics tools.",
      "Information from projects: when we work for you, we may handle your business data, customer lists and account access, only as needed to deliver the work."
    ]
  },
  {
    heading: "How we use information",
    paragraphs: [
      "To respond to enquiries and prepare quotes; to deliver and support our services; to send invoices and project updates; to improve our website and services; to send occasional marketing messages where you have agreed; and to meet legal obligations."
    ]
  },
  {
    heading: "Cookies and analytics",
    paragraphs: [
      "We use cookies and similar tools to remember preferences and to understand how visitors use the site, for example through Google Analytics. You can block or delete cookies in your browser settings, though some features may work less well."
    ]
  },
  {
    heading: "Sharing your information",
    paragraphs: [
      "We do not sell your personal data. We share it only with trusted providers who help us operate, such as hosting, email, analytics and payment services, and only as needed. We may also share information when required by law or to protect our rights."
    ]
  },
  {
    heading: "Data storage and security",
    paragraphs: [
      "We use reasonable technical and organisational measures to protect your data, including access controls and encrypted connections. No system is completely secure, so we cannot guarantee absolute security."
    ]
  },
  {
    heading: "How long we keep data",
    paragraphs: [
      "We keep enquiry and project data for as long as needed to provide services and meet legal and accounting requirements. You can ask us to delete your data, and we will do so unless we must keep it by law."
    ]
  },
  {
    heading: "Your rights",
    paragraphs: [
      "Under applicable Indian law, including the Digital Personal Data Protection Act, 2023, you may ask to access, correct or erase your personal data, withdraw consent, and raise a grievance. To do this, email contact.liftsky24@gmail.com and we will respond within a reasonable time."
    ]
  },
  {
    heading: "Children",
    paragraphs: [
      "Our website and services are not directed at children under 18, and we do not knowingly collect their personal data."
    ]
  },
  {
    heading: "Third-party links",
    paragraphs: [
      "Our site may link to other websites. We are not responsible for their content or privacy practices, so please read their policies."
    ]
  },
  {
    heading: "Changes to this policy",
    paragraphs: [
      "We may update this policy from time to time. The date at the top shows the latest version."
    ]
  },
  {
    heading: "Contact us",
    paragraphs: [
      "For privacy questions or requests, email contact.liftsky24@gmail.com."
    ]
  }
];

export const metadata = buildMetadata({ title: "Privacy Policy", description: "How LiftSky24 collects, uses and protects personal data.", path: "/privacy-policy" });

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy", href: "/privacy-policy" }]}
        lines={["Your privacy,", <><em>in plain words.</em></>]}
        lead="What we collect, why we collect it and the choices you have."
        extra={<div className="meta2"><span>Last updated <time dateTime={legalUpdated}>{legalUpdatedLabel}</time></span></div>}
      />
      <section className="sec pt-[clamp(16px,3vw,40px)]">
        <LegalDocument sections={sections} />
      </section>
    </>
  );
}
