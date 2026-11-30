import Link from "next/link";
import type { ReactNode } from "react";
import { parseInline, type InlineNode } from "@/lib/blog/inline";

/** A post's text with its links, bold and italic (marks: lib/blog/inline.ts). Links to other posts stay in the site;
 *  links out open in a new tab. */
export function Inline({ text }: { text: string }) {
  return <>{render(parseInline(text))}</>;
}

function render(nodes: InlineNode[]): ReactNode[] {
  return nodes.map((n, i) => {
    if (typeof n === "string") return n;
    const kids = render(n.children);
    if (n.kind !== "link") return n.kind === "b" ? <strong key={i}>{kids}</strong> : <em key={i}>{kids}</em>;
    if (n.href.startsWith("/")) {
      return (
        <Link key={i} href={n.href}>
          {kids}
        </Link>
      );
    }
    return (
      <a key={i} href={n.href} target="_blank" rel="noopener noreferrer">
        {kids}
      </a>
    );
  });
}
