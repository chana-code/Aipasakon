import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { loadAllChapters } from '@/lib/content/chapters';
import { LessonVisual, LESSON_VISUALS } from '@/components/lesson/LessonVisual';
import { NOODLE_TOKENS } from '@/components/lesson/visual-data';
import { transformBody } from '@/scripts/convert-v3';

const TAG = /<LessonVisual id="([^"]+)" \/>/g;

describe('lesson visuals', () => {
  it('turns the marker in the lesson source into a component, and leaves author notes alone', () => {
    const out = transformBody('ก่อน\n\n<!-- VISUAL: next-word-loop -->\n<!-- IMAGE: ภาพที่อยากได้ -->\n\nหลัง');
    expect(out).toContain('\n\n<LessonVisual id="next-word-loop" />\n\n');
    expect(out).toContain('<!-- IMAGE: ภาพที่อยากได้ -->');
    expect(out).not.toContain('VISUAL:');
  });

  it('every picture a lesson asks for exists, and every picture we built is used', async () => {
    const used = (await loadAllChapters()).flatMap(c => [...c.body.matchAll(TAG)].map(m => m[1]!));
    expect([...new Set(used)].sort()).toEqual(Object.keys(LESSON_VISUALS).sort());
    expect(used).toHaveLength(new Set(used).size);
  });

  it.each(Object.keys(LESSON_VISUALS))('%s is a figure with a title, and adds no heading to the contents list', id => {
    const { container } = render(<LessonVisual id={id} />);
    const figure = screen.getByRole('figure');
    expect(figure.querySelector('figcaption')?.textContent?.length).toBeGreaterThan(10);
    expect(container.querySelector('h1, h2, h3, h4')).toBeNull();
  });

  it('shows nothing for an unknown id', () => {
    const { container } = render(<LessonVisual id="nope" />);
    expect(container).toBeEmptyDOMElement();
  });

  it('token pieces join back into the exact sentence they were cut from', () => {
    for (const row of NOODLE_TOKENS) {
      expect(row.words.flatMap(w => w.pieces).map(p => p.text).join('')).toBe(row.sentence.replaceAll(' ', ''));
    }
    expect(NOODLE_TOKENS.map(r => r.words.flatMap(w => w.pieces).length)).toEqual([15, 6]);
  });
});
