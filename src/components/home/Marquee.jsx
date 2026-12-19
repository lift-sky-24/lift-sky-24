// Endless row of technologies. Edit the list below.
const tech = ["Next.js", "React", "Node.js", "Flutter", "React Native", "WordPress", "Shopify", "Laravel", "Python", "Figma", "Google Ads", "Meta Ads", "Search Console", "Analytics"];

export default function Marquee() {
  return (
    <div className="mq" aria-label="Technologies and platforms we work with">
      <div className="mq-t">
        {tech.map((t) => (
          <span key={t}>{t}</span>
        ))}
        {/* second copy makes the loop seamless; hidden from screen readers */}
        {tech.map((t) => (
          <span key={`${t}-copy`} aria-hidden="true">{t}</span>
        ))}
      </div>
    </div>
  );
}
