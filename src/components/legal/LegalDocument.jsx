import { Fragment } from "react";
import TocNav from "@/components/common/TocNav";
import Link from "next/link";

/** Numbered legal text with a sticky contents menu. sections: [{heading, paragraphs}] */
export default function LegalDocument({ sections }) {
  const toc = sections.map((s, i) => ({ id: `p${i + 1}`, label: `${i + 1}. ${s.heading}` }));
  return (
    <div className="wrap doc">
      <TocNav items={toc} label="Contents" />
      <article className="prose">
        {sections.map((s, i) => (
          <Fragment key={s.heading}>
            <h2 id={`p${i + 1}`}>{i + 1}. {s.heading}</h2>
            {s.paragraphs.map((p) => (<p key={p}>{p}</p>))}
          </Fragment>
        ))}
        <p className="mt-10">
          Questions about this page? <Link href="/contact">Contact us</Link>.
        </p>
      </article>
    </div>
  );
}
