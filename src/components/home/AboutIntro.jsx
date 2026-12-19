import Icon from "@/components/common/Icon";
import ScrollWords from "@/components/common/ScrollWords";
import ButtonLink from "@/components/common/ButtonLink";

// The three small cards on the right. icon = a name from components/common/Icon.jsx
const principles = [
  { icon: "bolt", title: "Fast by default", text: "Lean code, optimised images and hosting that keeps pages loading quickly on mobile data." },
  { icon: "chart", title: "Built to be measured", text: "Analytics and tracking are set up on day one, so every rupee and every lead can be traced." },
  { icon: "users", title: "A real partner", text: "You talk to the people doing the work, with plain updates and no jargon." },
];

export default function AboutIntro() {
  return (
    <section className="sec" id="about">
      <div className="wrap about">
        <div>
          <span className="eyebrow rv">About LiftSky24</span>
          {/* highlight = words that turn orange while you scroll */}
          <ScrollWords
            text="We are a digital studio that builds what your business needs to go higher: sharp websites, reliable software and apps, and marketing that is measurable. We care about speed, clean code and results you can see in your numbers, so your brand can grow without limits."
            highlight="higher,measurable,grow"
            className="mt-[22px]"
          />
          <div className="rv mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/about" variant="ghost">Our story</ButtonLink>
            <ButtonLink href="/contact" variant="ghost">Talk to our team</ButtonLink>
          </div>
        </div>
        <div className="principles">
          {principles.map((p, i) => (
            <div className="pr rv" style={{ "--d": `${i * 0.1}s` }} key={p.title}>
              <span className="ic"><Icon name={p.icon} size={22} /></span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
