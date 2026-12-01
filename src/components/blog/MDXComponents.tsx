import type { MDXComponents } from 'mdx/types';
import { Children, isValidElement, type ReactNode } from 'react';
import Image from 'next/image';
import BlogInlineCTA from './BlogInlineCTA';

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

/** Recursively extract plain text from React children (handles bold, italic, links, etc.) */
function extractText(node: ReactNode): string {
  if (typeof node === 'string') return node;
  if (typeof node === 'number') return String(node);
  if (!node) return '';
  if (isValidElement(node)) {
    return extractText((node.props as { children?: ReactNode }).children);
  }
  if (Array.isArray(node)) {
    return node.map(extractText).join('');
  }
  return Children.toArray(node).map(extractText).join('');
}

const headingClass = {
  2: "mt-14 scroll-mt-24 text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-ink-800 md:text-[32px]",
  3: "mt-9 scroll-mt-24 text-[21px] font-semibold leading-[1.25] tracking-[-0.01em] text-ink-800 md:text-[23px]",
  4: "mt-8 scroll-mt-24 text-[18px] font-semibold leading-[1.3] text-ink-800 md:text-[19px]",
} as const;

function createHeading(level: 2 | 3 | 4) {
  const Tag = `h${level}` as const;
  return function Heading({ children }: { children?: React.ReactNode }) {
    const text = extractText(children);
    const id = slugify(text);
    return (
      <Tag id={id} className={headingClass[level]}>
        <a href={`#${id}`} className="text-inherit no-underline">
          {children}
        </a>
      </Tag>
    );
  };
}

const bodyText = "text-[17px] leading-[1.7] text-grey-700 md:text-[19px]";

export const mdxComponents: MDXComponents = {
  BlogInlineCTA: BlogInlineCTA as unknown as React.ComponentType,
  h2: createHeading(2),
  h3: createHeading(3),
  h4: createHeading(4),

  a: ({ href, children, ...props }) => {
    const isExternal = href?.startsWith("http");
    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="text-ink-800 underline decoration-grey-400 underline-offset-[3px] transition-colors hover:decoration-ink-800"
        {...props}
      >
        {children}
      </a>
    );
  },

  img: ({ src, alt }) => {
    if (!src || typeof src !== "string") return null;
    return (
      <span className="mt-10 flex flex-col gap-3" role="figure">
        <Image
          src={src}
          alt={alt || ""}
          width={800}
          height={450}
          sizes="(min-width: 1024px) 700px, 100vw"
          className="h-auto max-h-[520px] w-auto max-w-full rounded-[6px] border border-paper-line object-contain"
        />
        {alt && <span className="block text-[14px] leading-[1.5] text-grey-500">{alt}</span>}
      </span>
    );
  },

  blockquote: ({ children }) => (
    <blockquote className="mt-8 border-l-[3px] border-accent bg-paper-100 px-6 py-5 text-grey-700 md:px-8 [&>p:first-child]:mt-0">
      {children}
    </blockquote>
  ),

  pre: ({ children, ...props }) => (
    <pre
      className="mt-8 overflow-x-auto rounded-[6px] border border-ink-line bg-ink-900 p-5 font-mono text-[14px] leading-[1.7] text-paper-100"
      {...props}
    >
      {children}
    </pre>
  ),

  code: ({ children, ...props }) => {
    const isInline = typeof children === "string" && !children.includes("\n");
    if (isInline) {
      return (
        <code className="rounded-[4px] border border-paper-line bg-paper-100 px-1.5 py-0.5 font-mono text-[0.85em] text-ink-800" {...props}>
          {children}
        </code>
      );
    }
    return <code {...props}>{children}</code>;
  },

  table: ({ children }) => (
    <div className="mt-8 overflow-x-auto">
      <table className="w-full border-collapse text-[15px]">{children}</table>
    </div>
  ),

  th: ({ children }) => (
    <th className="border-b-2 border-paper-line px-4 py-3 text-left font-semibold text-ink-800">{children}</th>
  ),

  td: ({ children }) => (
    <td className="border-b border-paper-line px-4 py-3 text-grey-700">{children}</td>
  ),

  hr: () => <hr className="my-10 h-px border-0 bg-paper-line" />,

  ul: ({ children }) => (
    <ul className="mt-5 flex list-none flex-col gap-3 p-0 [&>li]:relative [&>li]:pl-5 [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:top-[0.65em] [&>li]:before:size-1.5 [&>li]:before:rounded-full [&>li]:before:bg-accent">
      {children}
    </ul>
  ),

  ol: ({ children }) => <ol className="mt-5 flex list-decimal flex-col gap-3 pl-6 marker:text-grey-500">{children}</ol>,

  li: ({ children }) => <li className={`${bodyText} [&>p]:mt-0`}>{children}</li>,

  p: ({ children }) => <p className={`mt-[22px] ${bodyText}`}>{children}</p>,
};
