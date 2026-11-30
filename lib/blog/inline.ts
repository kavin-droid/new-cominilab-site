/** The inline marks a post's text may carry (restored from the original posts' Markdown, 30 Nov):
 *  [words](href) for a link, **words** for bold, _words_ for italic. Nothing else is read as markup, so a stray
 *  "[1]" or a lone "*" stays plain text. Parsed to a small tree; components/lab/blog/Inline.tsx renders it as React
 *  elements (no HTML strings). */
export type InlineNode =
  | string
  | { kind: "link"; href: string; children: InlineNode[] }
  | { kind: "b" | "i"; children: InlineNode[] };

const isWord = (c: string | undefined) => !!c && /[\p{L}\p{N}]/u.test(c);

/** [text](href) at k, with brackets and parentheses balanced (Wikipedia URLs carry "(...)"). */
function readLink(s: string, k: number): { text: string; href: string; end: number } | null {
  let depth = 0;
  let j = k;
  for (; j < s.length; j++) {
    if (s[j] === "[") depth++;
    else if (s[j] === "]" && --depth === 0) break;
  }
  if (j >= s.length || s[j + 1] !== "(") return null;
  let p = 0;
  let m = j + 1;
  for (; m < s.length; m++) {
    if (s[m] === "(") p++;
    else if (s[m] === ")" && --p === 0) break;
  }
  if (m >= s.length) return null;
  const href = s.slice(j + 2, m).trim();
  if (!/^(https?:\/\/|\/|mailto:)/.test(href)) return null;
  return { text: s.slice(k + 1, j), href, end: m + 1 };
}

/** The index of the closing marker for an emphasis opened at k, or -1. */
function findClose(s: string, k: number, mark: "**" | "_"): number {
  for (let j = k; j < s.length; j++) {
    if (s[j] === "[") {
      const l = readLink(s, j);
      if (l) {
        j = l.end - 1;
        continue;
      }
    }
    if (mark === "**" && s.startsWith("**", j)) return j;
    if (mark === "_" && s[j] === "_" && s[j - 1] !== " " && !isWord(s[j + 1])) return j;
  }
  return -1;
}

export function parseInline(s: string): InlineNode[] {
  const out: InlineNode[] = [];
  let buf = "";
  const flush = () => {
    if (buf) out.push(buf);
    buf = "";
  };
  let k = 0;
  while (k < s.length) {
    const c = s[k];
    if (c === "[") {
      const l = readLink(s, k);
      if (l) {
        flush();
        out.push({ kind: "link", href: l.href, children: parseInline(l.text) });
        k = l.end;
        continue;
      }
    }
    if (c === "*" && s[k + 1] === "*") {
      const e = findClose(s, k + 2, "**");
      if (e > k + 2) {
        flush();
        out.push({ kind: "b", children: parseInline(s.slice(k + 2, e)) });
        k = e + 2;
        continue;
      }
    }
    if (c === "_" && !isWord(s[k - 1]) && s[k + 1] && s[k + 1] !== " ") {
      const e = findClose(s, k + 1, "_");
      if (e > k + 1) {
        flush();
        out.push({ kind: "i", children: parseInline(s.slice(k + 1, e)) });
        k = e + 1;
        continue;
      }
    }
    buf += c;
    k++;
  }
  flush();
  return out;
}

/** The words alone, marks dropped (for alt text, titles, scans). */
export function inlineText(s: string): string {
  const walk = (n: InlineNode[]): string => n.map((x) => (typeof x === "string" ? x : walk(x.children))).join("");
  return walk(parseInline(s));
}
