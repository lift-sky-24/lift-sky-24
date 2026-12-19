import PageHero from "@/components/common/PageHero";
import SectionHead from "@/components/common/SectionHead";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import { buildMetadata } from "@/lib/seo";

const description = "Contact LiftSky24 for websites, apps, SEO and digital marketing. We reply within 24 hours, Monday to Saturday.";
export const metadata = buildMetadata({ title: "Contact Us", description, path: "/contact" });

// "What happens next" steps. Edit the text here.
const steps = [
  { label: "Step 1", title: "We read and reply", text: "A real person reads your message and replies within 24 hours with questions or ideas." },
  { label: "Step 2", title: "A free discovery call", text: "A short call to understand your goals, audience and budget. No pressure to buy." },
  { label: "Step 3", title: "A clear proposal", text: "You get scope, timeline and a fixed quote. Start when you are ready." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact", href: "/contact" }]}
        lines={["Let’s build", <>something <em>higher.</em></>]}
        lead="Tell us about your project. We reply within 24 hours, Monday to Saturday, 10am to 7pm IST."
      />
      <section className="sec pt-[clamp(16px,3vw,40px)]">
        <div className="wrap ct">
          <div>
            <span className="eyebrow rv">Get in touch</span>
            <h2 className="h2 rv mt-[18px]" style={{ "--d": "0.08s" }}>Prefer to talk first?</h2>
            <p className="lead rv mt-5" style={{ "--d": "0.14s" }}>Call, email or send the form. Whatever is easiest for you.</p>
            <ContactInfo />
          </div>
          <ContactForm />
        </div>
      </section>
      <section className="sec pt-0">
        <div className="wrap">
          <SectionHead eyebrow="What happens next" title="Three steps, no pressure." />
          <div className="next mt-12">
            {steps.map((s, i) => (
              <div className="nx rv" style={{ "--d": `${i * 0.1}s` }} key={s.title}>
                <b>{s.label}</b>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
