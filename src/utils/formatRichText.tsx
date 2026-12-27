import type { ReactNode } from 'react';

/**
 * Safely renders simple inline markdown (**bold** and `code`) as React elements
 * without using raw HTML injection.
 */
export function renderInlineMarkdown(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#1C1B18]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="rounded bg-[#F2F2EC] px-1.5 py-0.5 font-mono text-[0.88em] text-[#1E4D2B] break-words"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}
