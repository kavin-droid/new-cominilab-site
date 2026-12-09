// One legal page (Privacy Policy or Terms of Use) in the site's look: a plain readable column, headings in the site's
// type, the other page linked at the foot. The words live in lib/lab/legal.ts.
import Link from "next/link";
import { LEGAL_UPDATED, type LegalDoc as Doc } from "@/lib/lab/legal";
import "./legal.css";

export default function LegalDoc({ doc }: { doc: Doc }) {
  const other = doc.slug === "privacy" ? { href: "/legal/terms/", label: "Terms of Use" } : { href: "/legal/privacy/", label: "Privacy Policy" };
  return (
    <main className="lg-page">
      <article className="lab-wrap lg-col">
        <h1 className="lab-h1">{doc.title}</h1>
        <p className="lg-updated">Last updated {LEGAL_UPDATED}</p>
        <p className="lg-intro">{doc.intro}</p>
        {doc.sections.map((s) => (
          <section key={s.h} className="lg-sec">
            <h2>{s.h}</h2>
            {s.p?.map((t) => <p key={t}>{t}</p>)}
            {s.li && <ul>{s.li.map((t) => <li key={t}>{t}</li>)}</ul>}
          </section>
        ))}
        <p className="lg-other">
          See also the <Link href={other.href}>{other.label}</Link>.
        </p>
      </article>
    </main>
  );
}
