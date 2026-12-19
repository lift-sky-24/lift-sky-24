import ProcessSteps from "@/components/common/ProcessSteps";

// The five steps. Edit the text here.
const steps = [
  { dot: "T-4", label: "Discover", title: "We learn your business", text: "Goals, customers, competitors and what success looks like. We agree scope, timeline and budget before any work begins." },
  { dot: "T-3", label: "Design", title: "You see it before we build it", text: "Wireframes and a full visual design in your brand colours, reviewed with you until it feels right." },
  { dot: "T-2", label: "Build", title: "Clean code, steady updates", text: "Development in short cycles with regular demos, so you can test progress as it happens." },
  { dot: "T-1", label: "Launch", title: "Tested, tracked, live", text: "Speed, mobile and SEO checks, analytics set up, and a smooth go-live with nothing left to chance." },
  { dot: "T-0", label: "Ascend", title: "Growth that keeps climbing", text: "SEO, social and ad campaigns plus monthly reports in plain language, so your numbers keep moving up." },
];

export default function Process() {
  return (
    <section className="sec proc" id="process">
      <div className="wrap proc-grid">
        <div className="proc-l">
          <span className="eyebrow rv">How we work</span>
          <h2 className="h2 rv mt-[18px]" style={{ "--d": "0.08s" }}>A clear countdown to launch.</h2>
          <p className="lead rv mt-[22px]" style={{ "--d": "0.16s" }}>Five stages, no surprises. You always know what is happening and what comes next.</p>
        </div>
        <ProcessSteps steps={steps} />
      </div>
    </section>
  );
}
