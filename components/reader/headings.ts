export interface TocItem {
  id: string;
  text: string;
  level: number; // 2 = h2, 3 = h3
}

function slugify(text: string, index: number): string {
  const base = text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-');
  return base ? `${base}` : `section-${index}`;
}

/** Finds the h2/h3 headings of a rendered lesson and gives each an id to link to. Safe to call more than once. */
export function collectHeadings(root: HTMLElement): { headings: HTMLHeadingElement[]; items: TocItem[] } {
  const headings = Array.from(root.querySelectorAll<HTMLHeadingElement>('h2, h3'));
  const seen = new Set<string>();
  const items = headings.map((h, i) => {
    const text = h.textContent?.trim() ?? '';
    let id = h.id;
    if (!id) {
      id = slugify(text, i);
      // Ensure uniqueness
      let candidate = id;
      let n = 1;
      while (seen.has(candidate)) candidate = `${id}-${n++}`;
      id = candidate;
      h.id = id;
    }
    seen.add(id);
    // offset for the fixed nav so anchored headings aren't hidden
    h.style.scrollMarginTop = '88px';
    return { id, text, level: h.tagName === 'H3' ? 3 : 2 };
  });
  return { headings, items };
}

/** Calls back with the id of the last heading above `line` px from the top, now and on every scroll. '' before the first one. */
export function watchSection(headings: HTMLHeadingElement[], line: number, onChange: (id: string) => void): () => void {
  let waiting = false;
  const update = () => {
    waiting = false;
    onChange(headings.filter(h => h.getBoundingClientRect().top <= line).at(-1)?.id ?? '');
  };
  const onScroll = () => {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(update);
  };
  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  return () => window.removeEventListener('scroll', onScroll);
}
