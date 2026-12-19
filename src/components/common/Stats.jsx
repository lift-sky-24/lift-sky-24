import Counter from "@/components/common/Counter";

// Four commitment numbers (used on the home and about pages). Edit the list below.
const stats = [
  { value: 6, suffix: "", label: "Service lines under one roof" },
  { value: 24, suffix: "h", label: "Reply time on every enquiry" },
  { value: 100, suffix: "%", label: "Custom built, no recycled templates" },
  { value: 1, suffix: "", label: "Team from idea to monthly growth" },
];

export default function Stats() {
  return (
    <div className="stats rv">
      {stats.map((s) => (
        <div className="stat" key={s.label}>
          <div className="n">
            <Counter to={s.value} />
            {s.suffix && <sup>{s.suffix}</sup>}
          </div>
          <p>{s.label}</p>
        </div>
      ))}
    </div>
  );
}
