import Link from "next/link";
import type { ReactNode } from "react";
import { WordReveal } from "@/components/MotionPrimitives";

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith("**")) {
      nodes.push(
        <strong key={`b-${key}`} className="font-semibold text-[#222222]">
          {token.slice(2, -2)}
        </strong>,
      );
    } else {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const [, label, href] = linkMatch;
        const className =
          "font-medium text-[#927000] underline decoration-[#E0B100] underline-offset-2 hover:text-[#222222]";
        nodes.push(
          href.startsWith("/") ? (
            <Link key={`a-${key}`} href={href} className={className}>
              {label}
            </Link>
          ) : (
            <a key={`a-${key}`} href={href} className={className}>
              {label}
            </a>
          ),
        );
      }
    }

    key += 1;
    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function isTableSeparator(line: string) {
  return /^\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?$/.test(line.trim());
}

function splitTableRow(line: string) {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

export default function LegalDocument({ markdown }: { markdown: string }) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let index = 0;
  let key = 0;

  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.trim();

    if (!trimmed) {
      index += 1;
      continue;
    }

    if (trimmed === "---") {
      blocks.push(
        <hr key={`hr-${key}`} className="my-8 border-[#E8E2D3]" />,
      );
      key += 1;
      index += 1;
      continue;
    }

    if (trimmed.startsWith("# ")) {
      blocks.push(
        <h1
          key={`h1-${key}`}
          className="font-serif text-3xl font-bold leading-tight tracking-tight text-[#222222] sm:text-4xl"
        >
          <WordReveal text={trimmed.slice(2)} trigger="view" delay={0} />
        </h1>,
      );
      key += 1;
      index += 1;
      continue;
    }

    if (trimmed.startsWith("## ")) {
      blocks.push(
        <h2
          key={`h2-${key}`}
          className="mt-10 font-serif text-xl font-bold leading-tight text-[#222222] sm:text-2xl"
        >
          <WordReveal text={trimmed.slice(3)} trigger="view" delay={0} />
        </h2>,
      );
      key += 1;
      index += 1;
      continue;
    }

    if (trimmed.startsWith("|")) {
      const rows: string[][] = [];
      while (index < lines.length && lines[index].trim().startsWith("|")) {
        if (!isTableSeparator(lines[index])) {
          rows.push(splitTableRow(lines[index]));
        }
        index += 1;
      }

      const [header, ...body] = rows;
      blocks.push(
        <div key={`table-${key}`} className="mt-4 max-w-full overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
            {header && (
              <thead>
                <tr className="border-b border-[#E8E2D3] bg-[#FBF8F1]">
                  {header.map((cell) => (
                    <th
                      key={cell}
                      className="px-3 py-2 font-semibold text-[#222222]"
                    >
                      {renderInline(cell)}
                    </th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {body.map((row) => (
                <tr key={row.join("-")} className="border-b border-[#EFEAE0]">
                  {row.map((cell, cellIndex) => (
                    <td
                      key={`${cellIndex}-${cell}`}
                      className="px-3 py-2 align-top text-[#57534E]"
                    >
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      key += 1;
      continue;
    }

    if (/^[-*]\s+/.test(trimmed) || /^\d+\.\s+/.test(trimmed)) {
      const ordered = /^\d+\.\s+/.test(trimmed);
      const items: string[] = [];
      while (index < lines.length) {
        const itemLine = lines[index].trim();
        if (ordered ? /^\d+\.\s+/.test(itemLine) : /^[-*]\s+/.test(itemLine)) {
          items.push(itemLine.replace(ordered ? /^\d+\.\s+/ : /^[-*]\s+/, ""));
          index += 1;
          continue;
        }
        break;
      }

      const ListTag = ordered ? "ol" : "ul";
      blocks.push(
        <ListTag
          key={`list-${key}`}
          className={`mt-4 space-y-2 pl-5 text-sm leading-relaxed text-[#57534E] ${
            ordered ? "list-decimal" : "list-disc"
          }`}
        >
          {items.map((item) => (
            <li key={item}>{renderInline(item)}</li>
          ))}
        </ListTag>,
      );
      key += 1;
      continue;
    }

    const paragraphLines = [trimmed];
    index += 1;
    while (index < lines.length) {
      const next = lines[index].trim();
      if (
        !next ||
        next === "---" ||
        next.startsWith("#") ||
        next.startsWith("|") ||
        /^[-*]\s+/.test(next) ||
        /^\d+\.\s+/.test(next)
      ) {
        break;
      }
      paragraphLines.push(next);
      index += 1;
    }

    blocks.push(
      <p
        key={`p-${key}`}
        className="mt-4 text-sm leading-relaxed text-[#57534E] sm:text-[0.95rem]"
      >
        {paragraphLines.map((paragraphLine, lineIndex) => (
          <span key={`${lineIndex}-${paragraphLine}`}>
            {lineIndex > 0 && <br />}
            {renderInline(paragraphLine)}
          </span>
        ))}
      </p>,
    );
    key += 1;
  }

  return <article className="legal-document">{blocks}</article>;
}
