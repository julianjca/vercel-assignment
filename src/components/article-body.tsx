import type { ContentBlock } from "../lib/api";

const INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/;

function Inline({ text }: { text: string }) {
  // split() with a capture group puts every markdown match at an odd index.
  return text.split(INLINE).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`")) {
      return (
        <code key={i} className="rounded bg-zinc-100 px-1 py-0.5 font-mono text-[0.9em] dark:bg-zinc-800">
          {part.slice(1, -1)}
        </code>
      );
    }
    const [, label, href] = part.match(/^\[(.+)\]\((.+)\)$/)!;
    return (
      <a key={i} href={href} className="underline underline-offset-2 hover:text-zinc-950 dark:hover:text-white">
        {label}
      </a>
    );
  });
}

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p><Inline text={block.text} /></p>;
    case "heading":
      return block.level === 2 ? (
        <h2 className="mt-4 text-2xl font-semibold text-zinc-950 dark:text-white"><Inline text={block.text} /></h2>
      ) : (
        <h3 className="mt-2 text-xl font-semibold text-zinc-950 dark:text-white"><Inline text={block.text} /></h3>
      );
    case "blockquote":
      return (
        <blockquote className="border-l-2 border-zinc-300 pl-4 italic dark:border-zinc-700">
          <Inline text={block.text} />
        </blockquote>
      );
    case "unordered-list":
    case "ordered-list": {
      const List = block.type === "ordered-list" ? "ol" : "ul";
      return (
        <List className={`flex flex-col gap-2 pl-6 ${block.type === "ordered-list" ? "list-decimal" : "list-disc"}`}>
          {block.items.map((item, i) => (
            <li key={i}><Inline text={item} /></li>
          ))}
        </List>
      );
    }
    case "image":
      // ponytail: the API sends an empty src for every image block; render them once it doesn't.
      return null;
  }
}

export function ArticleBodySkeleton({ lines = 8 }: { lines?: number }) {
  return (
    <div className="flex animate-pulse flex-col gap-3">
      {Array.from({ length: lines }, (_, i) => (
        <div key={i} className="h-5 rounded bg-zinc-200 dark:bg-zinc-900" />
      ))}
    </div>
  );
}

export default function ArticleBody({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="flex flex-col gap-5 text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
      {blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </div>
  );
}
