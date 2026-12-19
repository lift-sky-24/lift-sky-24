"use client";

import { useState } from "react";
import Icon from "@/components/common/Icon";
import { cn } from "@/lib/utils";

// The four panels. Edit the text here.
const values = [
  { icon: "bolt", title: "Clarity", text: "We explain things plainly, share progress often and never hide behind jargon. You always know what is happening and why." },
  { icon: "pen", title: "Craft", text: "We care about the details: spacing, speed, clean code. Work should look good and run well, down to the last pixel." },
  { icon: "users", title: "Care", text: "Your business is not a ticket number. We treat your customers and your deadlines the way we would treat our own." },
  { icon: "chart", title: "Results", text: "Pretty is not enough. We set goals, track them and report honestly, so every project is judged by what it achieves." },
];

/** Four panels that expand on hover (desktop) or tap (touch). */
export default function Values() {
  const [active, setActive] = useState(null);
  return (
    <div className="vals">
      {values.map((v, i) => (
        <div className={cn("val rv", active === i && "on")} style={{ "--d": `${i * 0.08}s` }} tabIndex={0} onClick={() => setActive(i)} key={v.title}>
          <span className="bn"><Icon name={v.icon} size={52} strokeWidth={1.5} /></span>
          <div>
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
