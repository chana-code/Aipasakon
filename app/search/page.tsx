'use client';
import { useEffect } from 'react';
import { PageHead } from '@/components/chrome/PageHead';
import { cleanResultUrl } from '@/lib/search/result-url';

type PagefindUI = { triggerSearch: (term: string) => void };

export default function SearchPage() {
  useEffect(() => {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = '/pagefind/pagefind-ui.css';
    document.head.appendChild(css);

    const script = document.createElement('script');
    script.src = '/pagefind/pagefind-ui.js';
    script.onload = () => {
      const UI = (window as unknown as { PagefindUI: new (o: object) => PagefindUI }).PagefindUI;
      const ui = new UI({
        element: '#search',
        showImages: false,
        showSubResults: false,
        processResult: (result: { url: string }) => ({ ...result, url: cleanResultUrl(result.url) }),
        translations: {
          placeholder: 'พิมพ์คำที่อยากหา',
          clear_search: 'ล้าง',
          load_more: 'ดูเพิ่ม',
          zero_results: 'ไม่พบ “[SEARCH_TERM]” ลองคำที่สั้นลง หรือสะกดเป็นภาษาอังกฤษ',
          many_results: 'พบ [COUNT] รายการสำหรับ “[SEARCH_TERM]”',
          one_result: 'พบ [COUNT] รายการสำหรับ “[SEARCH_TERM]”',
          searching: 'กำลังค้นหา “[SEARCH_TERM]”',
        },
      });
      // The header search box sends people here with ?q=…
      const q = new URLSearchParams(window.location.search).get('q')?.trim();
      if (q) ui.triggerSearch(q);
    };
    document.body.appendChild(script);

    return () => {
      css.remove();
      script.remove();
    };
  }, []);

  return (
    <div className="shell min-h-[60vh]" data-pagefind-ignore>
      <style>{`
        #search {
          --pagefind-ui-scale: 1;
          --pagefind-ui-primary: var(--accent);
          --pagefind-ui-text: var(--fg-1);
          --pagefind-ui-background: var(--bg-card);
          --pagefind-ui-border: var(--line-2);
          --pagefind-ui-tag: var(--bg-sunk);
          --pagefind-ui-border-width: 1px;
          --pagefind-ui-border-radius: 14px;
          --pagefind-ui-font: var(--font-thai);
        }
        #search .pagefind-ui__result { border-color: var(--line); }
        #search .pagefind-ui__result-excerpt { color: var(--fg-2); line-height: 1.75; }
        #search mark { background: none; color: var(--accent); font-weight: 600; }
      `}</style>
      <PageHead title="ค้นหา">ค้นได้ทั้งข่าว บทเรียน คำศัพท์ และ Skill</PageHead>
      <div id="search" className="max-w-[820px]" />
    </div>
  );
}
