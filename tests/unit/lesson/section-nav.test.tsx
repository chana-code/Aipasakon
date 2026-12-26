import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { SectionNav } from '@/components/reader/SectionNav';

const tops: Record<string, number> = {};

function Page() {
  return (
    <article id="a">
      <SectionNav articleId="a" />
      <div className="prose-chapter">
        <h2>หนึ่ง</h2>
        <h3>หนึ่งย่อย</h3>
        <h2>สอง</h2>
        <h2>แหล่งอ้างอิง</h2>
      </div>
      <h2>คำถามที่พบบ่อย</h2>
    </article>
  );
}

describe('<SectionNav>', () => {
  beforeEach(() => {
    Object.assign(tops, { หนึ่ง: 400, หนึ่งย่อย: 800, สอง: 1200, แหล่งอ้างอิง: 2000, คำถามที่พบบ่อย: 2400 });
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
      return { top: tops[this.textContent ?? ''] ?? 0, bottom: 0, height: 0 } as DOMRect;
    });
    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => { cb(0); return 1; });
    window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
  });
  afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

  it('says how many sections there are before the reader starts, not counting sources and FAQ', () => {
    render(<Page />);
    expect(screen.getByRole('button', { name: /บทนี้มี 2 ตอน/ })).toHaveAttribute('aria-expanded', 'false');
  });

  it('names the section being read, also when scrolling back up', () => {
    render(<Page />);
    Object.assign(tops, { หนึ่ง: -900, หนึ่งย่อย: -500, สอง: 60 });
    fireEvent.scroll(window);
    expect(screen.getByRole('button', { name: /2\/2.*สอง/ })).toBeInTheDocument();
    Object.assign(tops, { หนึ่ง: -500, หนึ่งย่อย: -100, สอง: 300 });
    fireEvent.scroll(window);
    expect(screen.getByRole('button', { name: /1\/2.*หนึ่ง/ })).toBeInTheDocument();
  });

  it('opens a list of every section, jumps on tap and closes', () => {
    render(<Page />);
    fireEvent.click(screen.getByRole('button', { name: /บทนี้มี/ }));
    const list = screen.getByRole('navigation', { name: 'สารบัญของบทนี้' });
    expect(within(list).getAllByRole('link').map(a => a.textContent)).toEqual(['1หนึ่ง', 'หนึ่งย่อย', '2สอง', 'แหล่งอ้างอิง', 'คำถามที่พบบ่อย']);
    fireEvent.click(within(list).getByRole('link', { name: /สอง/ }));
    expect(window.scrollTo).toHaveBeenCalledOnce();
    expect(screen.queryByRole('navigation', { name: 'สารบัญของบทนี้' })).toBeNull();
  });

  it('closes with Escape and gives focus back to the button', () => {
    render(<Page />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('navigation')).toBeNull();
    expect(button).toHaveFocus();
  });
});
