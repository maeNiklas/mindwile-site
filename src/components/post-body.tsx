import type { JSX } from "react";

// Inline markdown: **bold**, *italic*
function renderInline(text: string): (string | JSX.Element)[] {
  const out: (string | JSX.Element)[] = [];
  const re = /(\*\*([^*]+)\*\*|\*([^*]+)\*|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[2] !== undefined) out.push(<strong key={key++}>{m[2]}</strong>);
    else if (m[3] !== undefined) out.push(<em key={key++}>{m[3]}</em>);
    else if (m[4] !== undefined && m[5] !== undefined)
      out.push(
        <a key={key++} href={m[5]} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-ember">
          {m[4]}
        </a>,
      );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function splitParagraphs(text: string): string[] {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/ /g, " ")
    .split(/\n[ \t]*\n\s*/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export function PostBody({ paragraphs }: { paragraphs: string[] }) {
  return (
    <div className="mt-10 space-y-6 text-[17px] leading-relaxed text-foreground/90">
      {paragraphs.flatMap((raw) => splitParagraphs(raw)).map((raw, i) => {
        const p = raw.trim();
        if (p.startsWith("## ")) {
          return (
            <h2 key={i} className="text-3xl md:text-4xl mt-10 leading-tight">
              {renderInline(p.slice(3))}
            </h2>
          );
        }
        if (p.startsWith("### ")) {
          return (
            <h3 key={i} className="text-2xl mt-8 leading-tight">
              {renderInline(p.slice(4))}
            </h3>
          );
        }
        if (p.startsWith("> ")) {
          const quote = p
            .split("\n")
            .map((l) => (l.startsWith("> ") ? l.slice(2) : l))
            .join(" ");
          return (
            <blockquote
              key={i}
              className="border-l-4 border-ember pl-5 italic text-xl text-foreground/80 my-8"
            >
              {renderInline(quote)}
            </blockquote>
          );
        }
        const lines = p.split("\n").map((l) => l.trimEnd());
        if (lines.length > 0 && lines.every((l) => /^[-*]\s+/.test(l))) {
          return (
            <ul key={i} className="list-disc pl-6 space-y-2 marker:text-ember">
              {lines.map((l, j) => (
                <li key={j}>{renderInline(l.replace(/^[-*]\s+/, ""))}</li>
              ))}
            </ul>
          );
        }
        if (lines.length > 0 && lines.every((l) => /^\d+\.\s+/.test(l))) {
          return (
            <ol key={i} className="list-decimal pl-6 space-y-2 marker:text-ember">
              {lines.map((l, j) => (
                <li key={j}>{renderInline(l.replace(/^\d+\.\s+/, ""))}</li>
              ))}
            </ol>
          );
        }
        return <p key={i}>{renderInline(p)}</p>;
      })}
    </div>
  );
}
