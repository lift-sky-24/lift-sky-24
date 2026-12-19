import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";

/** Contact block at the bottom of the home page. */
export default function Contact() {
  return (
    <section className="sec contact" id="contact">
      <div className="wrap ct">
        <div>
          <span className="eyebrow rv">Contact</span>
          <h2 className="rv mt-[18px]" style={{ "--d": "0.08s" }}>
            Ready for <em>lift-off?</em>
          </h2>
          <p className="lead rv mt-6" style={{ "--d": "0.14s" }}>
            Tell us about your project. We reply within 24 hours with ideas, a rough timeline and a clear quote.
          </p>
          <ContactInfo />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
