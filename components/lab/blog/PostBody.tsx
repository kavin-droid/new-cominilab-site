import type { BlogBlock } from "@/lib/blog/types";
import { YouTube } from "./YouTube";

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
            return <Tag key={i}>{block.text}</Tag>;
          }
          case "list": {
            const Tag = block.ordered ? "ol" : "ul";
            return (
              <Tag key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </Tag>
            );
          }
          case "image":
            return (
              <figure key={i} className="bl-frame">
                <img src={block.src} alt={block.alt} loading="lazy" decoding="async" />
              </figure>
            );
          case "embed": {
            if (block.embedType !== "youtube" || block.gone) return null;
            videos += 1;
            return <YouTube key={i} url={block.url} title={`${title}, video ${videos}`} />;
          }
          case "quote":
            return <blockquote key={i}>{block.text}</blockquote>;
          case "paragraph":
          default:
            return <p key={i}>{block.text}</p>;
        }
      })}
    </div>
  );
}
