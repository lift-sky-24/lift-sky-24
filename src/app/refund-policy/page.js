import PageHero from "@/components/common/PageHero";
import LegalDocument from "@/components/legal/LegalDocument";
import { buildMetadata } from "@/lib/seo";

// Legal text. Have a lawyer review it before going live, and change the numbers to match how you really work.
const legalUpdated = "2026-12-17";
const legalUpdatedLabel = "17 December 2026";

const sections = [
  {
    heading: "Overview",
    paragraphs: [
      "LiftSky24 delivers custom digital work: websites, software, mobile apps, AI chatbots, SEO, social media and digital marketing. Because most of this work is created specially for you and starts as soon as we begin, refunds depend on how much work has been done. This policy explains what to expect."
    ]
  },
  {
    heading: "Advance payment",
    paragraphs: [
      "Fixed-price projects begin after an advance payment, usually paid in milestones. Once we have started design, development or setup, the time already spent is not refundable.",
      "If you cancel before we have begun any work, we refund the advance minus any payment-gateway charges and third-party costs already paid on your behalf."
    ]
  },
  {
    heading: "Website, software, app and chatbot projects",
    paragraphs: [
      "If you cancel part-way, you pay for the work completed up to that point, and the balance of any advance is refunded. Completed milestones are not refundable once you have approved them or the deliverables have been handed over.",
      "If we fail to deliver the agreed scope and the delay is mainly caused by us, you may ask for a refund of the amount paid for the undelivered part. We will first try to fix the problem within a reasonable time."
    ]
  },
  {
    heading: "Monthly services (SEO, social media and marketing)",
    paragraphs: [
      "Monthly plans are billed in advance. You can stop at any time with 30 days written notice, and the current month is not refundable once the work for it has started.",
      "SEO and marketing results depend on factors such as competition, search engine updates and your own approvals. We do not guarantee rankings, followers, leads or sales, so lack of a particular result is not a ground for refund."
    ]
  },
  {
    heading: "Ad spend and third-party costs",
    paragraphs: [
      "Advertising budgets paid to Google, Meta and other platforms, as well as domains, hosting, premium plugins, stock assets, app store fees and AI or messaging usage fees, are paid to those providers and cannot be refunded by us."
    ]
  },
  {
    heading: "What is not refundable",
    paragraphs: [
      "Work already delivered and approved, change requests beyond the agreed scope, delays caused by late content or feedback from your side, and projects that were ended because of a serious breach of our terms."
    ]
  },
  {
    heading: "How to request a refund",
    paragraphs: [
      "Write to contact.liftsky24@gmail.com from your registered email with your name, project and the reason for the request. We reply within 3 working days, and approved refunds are paid to the original payment method within 7 to 10 working days."
    ]
  },
  {
    heading: "Changes to this policy",
    paragraphs: [
      "We may update this policy from time to time. The date at the top shows when it was last changed. Projects follow the policy that was in force when they started, unless your written agreement says otherwise."
    ]
  }
];

export const metadata = buildMetadata({ title: "Refund Policy", description: "How refunds, cancellations and advance payments work for LiftSky24 websites, apps, software, AI chatbots and marketing services.", path: "/refund-policy" });

export default function RefundPolicyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Refund Policy", href: "/refund-policy" }]}
        lines={["Refunds and", <><em>cancellations.</em></>]}
        lead="A clear explanation of what happens to your payment if plans change."
        extra={<div className="meta2"><span>Last updated <time dateTime={legalUpdated}>{legalUpdatedLabel}</time></span></div>}
      />
      <section className="sec pt-[clamp(16px,3vw,40px)]">
        <LegalDocument sections={sections} />
      </section>
    </>
  );
}
