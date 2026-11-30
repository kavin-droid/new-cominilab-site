import type { BlogBlock } from "@/lib/blog/types";
import { YouTube } from "./YouTube";
import { Inline } from "./Inline";

/** The post body in CominiLab type. Styles: .bl-prose in app/_lab/blog/blog.css. The prose skips the scroll rise-in
 *  (data-no-reveal): paragraphs fading in one by one get in the way of reading. */
export function PostBody({ blocks, title }: { blocks: BlogBlock[]; title: string }) {
  let videos = 0;
  return (
    <div className="bl-prose" data-no-reveal>
      {blocks.map((block, i) => {
        switch (block.type) {
          case "heading": {
            const Tag = `h${block.level}` as "h2" | "h3" | "h4";
            return (
              <Tag key={i}>
                <Inline text={block.text} />
              </Tag>
            );
          }
          case "list": {
            const Tag = block.ordered ? "ol" : "ul";
            return (
              <Tag key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>
                    <Inline text={item} />
                  </li>
                ))}
              </Tag>
            );
          }
          case "image":
            return (
              <figure key={i} className="bl-frame">
                <img src={block.src} alt={block.alt} loading="lazy" decoding="async" />
                {block.caption ? (
                  <figcaption className="bl-caption">
                    <Inline text={block.caption} />
                  </figcaption>
                ) : null}
              </figure>
            );
          case "embed": {
            if (block.embedType !== "youtube" || block.gone) return null;
            videos += 1;
            return <YouTube key={i} url={block.url} title={`${title}, video ${videos}`} />;
          }
          case "quote":
            // a person's own words: a note card in the hand font (owner, 30 Nov), one <p> per paragraph of theirs
            return (
              <figure key={i} className="bl-quote">
                <svg className="bl-quote-mark" width="40" height="32" viewBox="0 0 40 32" aria-hidden="true">
                  <path d="M4 30 V18 Q4 6 16 3 L17 8 Q10 10 10 17 H16 V30 Z M24 30 V18 Q24 6 36 3 L37 8 Q30 10 30 17 H36 V30 Z" />
                </svg>
                <blockquote>
                  {block.text.split(/\n\s*\n/).map((para, j) => (
                    <p key={j}>
                      <Inline text={para} />
                    </p>
                  ))}
                </blockquote>
                {block.cite ? (
                  <figcaption className="bl-quote-cite">
                    <Inline text={block.cite} />
                  </figcaption>
                ) : null}
              </figure>
            );
          case "paragraph":
          default:
            return (
              <p key={i}>
                <Inline text={block.text} />
              </p>
            );
        }
      })}
    </div>
  );
}
