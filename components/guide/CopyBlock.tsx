'use client';

import { useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';

/** A code block with a copy button. Prompts are written to be pasted, so the text wraps. */
export function CopyBlock({ children, openHref }: { children?: React.ReactNode; /** Claude with this prompt already typed in. */ openHref?: string | null }) {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(ref.current?.textContent?.trim() ?? '');
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard access can be blocked; select the text so it can still be copied by hand.
      if (ref.current) window.getSelection()?.selectAllChildren(ref.current);
    }
  };

  return (
    <div className="copy-block my-5 rounded-[14px] bg-sunk">
      <pre ref={ref}>
        {children}
      </pre>
      <div className="flex justify-end">
        {openHref && (
          <a
            href={openHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 px-3 py-2.5 text-[14px] font-medium text-accent no-underline underline-offset-4 hover:underline"
          >
            เปิดใน Claude
            <ArrowUpRight size={15} aria-hidden />
          </a>
        )}
        <button
          type="button"
          onClick={copy}
          className="flex cursor-pointer items-center gap-1.5 px-4 py-2.5 text-[14px] font-medium text-accent hover:underline"
        >
          {copied ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
          <span aria-live="polite">{copied ? 'คัดลอกแล้ว' : 'คัดลอก'}</span>
        </button>
      </div>
    </div>
  );
}
