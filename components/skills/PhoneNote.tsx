'use client';

import { useState } from 'react';
import { Check, Send } from 'lucide-react';

/** These tools run on a computer and most readers hold a phone, so offer to carry the page over. */
export function PhoneNote({ className = '' }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  const send = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) return await navigator.share({ title: document.title, url });
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Closed the share sheet, or the browser blocks both. Nothing to undo.
    }
  };

  return (
    <p className={`text-[15px] leading-[1.7] text-fg-2 md:hidden ${className}`}>
      ต้องใช้บนคอม ถ้าอ่านจากมือถืออยู่ ส่งหน้านี้ให้ตัวเองไว้เปิดบนคอม{' '}
      <button type="button" onClick={send} className="cursor-pointer py-1 font-semibold whitespace-nowrap text-accent underline-offset-4 hover:underline">
        {copied ? <Check size={15} aria-hidden className="mr-1.5 inline align-[-2px]" /> : <Send size={15} aria-hidden className="mr-1.5 inline align-[-2px]" />}
        <span aria-live="polite">{copied ? 'คัดลอกลิงก์แล้ว' : 'ส่งหน้านี้'}</span>
      </button>
    </p>
  );
}
