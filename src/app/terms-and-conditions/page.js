import PageHero from "@/components/common/PageHero";
import LegalDocument from "@/components/legal/LegalDocument";
import { buildMetadata } from "@/lib/seo";

// Legal text. Have a lawyer review it before going live.
const legalUpdated = "2026-12-08";
const legalUpdatedLabel = "8 December 2026";

const sections = [
  {
    heading: "Acceptance of these terms",
    paragraphs: [
      "By visiting liftsky24 pages, sending us an enquiry or hiring LiftSky24 (“we”, “us”), you agree to these Terms and Conditions. If you do not agree, please do not use the website or our services."
    ]
  },
  {
    heading: "Our services",
    paragraphs: [
      "LiftSky24 provides web development, software development, mobile app development, search engine optimisation, social media marketing and digital marketing. The exact scope, deliverables, timeline and fee for each project are set out in a written proposal or agreement."
    ]
  },
  {
    heading: "Quotes and payments",
    paragraphs: [
      "Quotes are valid for 15 days unless stated otherwise. Projects start after the agreed advance is received. Remaining payments follow the milestones in the proposal.",
      "Recurring services such as SEO, social media and ad management are billed monthly in advance. Advertising spend on platforms such as Google and Meta is paid directly by you and is not part of our fee.",
      "Late payments may pause work until the invoice is cleared."
    ]
  },
  {
    heading: "Client responsibilities",
    paragraphs: [
      "You agree to provide content, images, access and feedback on time, and to confirm you own or have the right to use all materials you give us. Delays in feedback can move delivery dates."
    ]
  },
  {
    heading: "Revisions and approvals",
    paragraphs: [
      "Each proposal states the number of revision rounds included. Extra changes beyond the agreed scope are quoted separately. Approval of a design or milestone means we can proceed to the next stage."
    ]
  },
  {
    heading: "Intellectual property",
    paragraphs: [
      "After full payment, you own the final deliverables created specifically for you, such as designs, code and content, except for third-party assets, licences and open-source components, which remain under their own terms.",
      "We may display non-confidential work in our portfolio unless you ask us in writing not to."
    ]
  },
  {
    heading: "Third-party services",
    paragraphs: [
      "Many projects rely on third parties such as hosting providers, domain registrars, payment gateways and advertising platforms. Their pricing and policies are outside our control, and we are not responsible for changes they make."
    ]
  },
  {
    heading: "No guarantee of results",
    paragraphs: [
      "We work carefully to improve visibility, traffic and leads. Search rankings, ad performance and social reach depend on factors outside our control, including search engine and platform algorithm changes. We do not guarantee specific rankings, traffic or sales figures."
    ]
  },
  {
    heading: "Confidentiality",
    paragraphs: [
      "We keep your business information, credentials and project data confidential and use them only to deliver the services. This does not apply to information that is public or that we must disclose by law."
    ]
  },
  {
    heading: "Limitation of liability",
    paragraphs: [
      "To the extent allowed by law, LiftSky24 is not liable for indirect or consequential losses, including lost profits or data. Our total liability for any claim is limited to the amount you paid us for the service in question during the preceding three months."
    ]
  },
  {
    heading: "Termination",
    paragraphs: [
      "Either party may end an ongoing service with 30 days written notice. Work completed up to the termination date remains payable. We may suspend or end services immediately if these terms are seriously breached."
    ]
  },
  {
    heading: "Governing law",
    paragraphs: [
      "These terms are governed by the laws of India. Disputes will first be discussed in good faith, and if unresolved, will be subject to the courts of the jurisdiction in which LiftSky24 is registered."
    ]
  },
  {
    heading: "Changes and contact",
    paragraphs: [
      "We may update these terms from time to time. The date at the top shows when they were last changed. For questions, write to contact.liftsky24@gmail.com."
    ]
  }
];

export const metadata = buildMetadata({ title: "Terms and Conditions", description: "Terms and conditions for using the LiftSky24 website and services.", path: "/terms-and-conditions" });

export default function TermsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Terms and Conditions", href: "/terms-and-conditions" }]}
        lines={["Terms of", <><em>working together.</em></>]}
        lead="The ground rules for our website and services, written to be read."
        extra={<div className="meta2"><span>Last updated <time dateTime={legalUpdated}>{legalUpdatedLabel}</time></span></div>}
      />
      <section className="sec pt-[clamp(16px,3vw,40px)]">
        <LegalDocument sections={sections} />
      </section>
    </>
  );
}
