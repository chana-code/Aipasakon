'use client';

import { useEffect, useState } from 'react';
import { collectHeadings, watchSection, type TocItem } from './headings';

/**
 * Scroll-spy Table of Contents for the chapter reading page.
 * Scans the rendered MDX article for h2/h3 headings, assigns ids where
 * missing, builds the TOC, and highlights the section currently in view.
 *
 * `articleId` is the id of the container whose headings should be tracked.
 */
export function TableOfContents({ articleId }: { articleId: string }) {
  const [items, setItems] = useState<TocItem[]>([]);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const root = document.getElementById(articleId);
    if (!root) return;

    const { headings, items: next } = collectHeadings(root);
    setItems(next);

    // The first section counts as current until the reader reaches it.
    return watchSection(headings, 120, id => setActiveId(id || (next[0]?.id ?? '')));
  }, [articleId]);

  if (items.length === 0) return null;

  return (
    <nav
      aria-label="สารบัญ"
      className="space-y-1 text-sm"
    >
      {items.map((item) => {
        const on = activeId === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById(item.id);
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                setActiveId(item.id);
                history.replaceState(null, '', `#${item.id}`);
              }
            }}
            className="block transition-all"
            style={{
              paddingLeft: item.level === 3 ? 22 : 12,
              borderLeft: `2px solid ${on ? 'var(--accent)' : 'transparent'}`,
              color: on ? 'var(--accent)' : 'var(--fg-3)',
              fontWeight: on ? 700 : 400,
              fontFamily: 'var(--font-thai)',
              fontSize: item.level === 3 ? 12.5 : 13.5,
              lineHeight: 1.5,
              paddingTop: 4,
              paddingBottom: 4,
              textDecoration: 'none',
            }}
          >
            {item.text}
          </a>
        );
      })}
    </nav>
  );
}
