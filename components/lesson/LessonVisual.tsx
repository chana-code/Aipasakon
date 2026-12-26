import type { ReactElement } from 'react';
import { IN_PRACTICE } from './visuals/in-practice';
import { PRODUCTS } from './visuals/products';
import { PRO_USAGE } from './visuals/pro-usage';
import { VIBE_CODING_A } from './visuals/vibe-coding-a';
import { VIBE_CODING_B } from './visuals/vibe-coding-b';
import { WHAT_IS_AI } from './visuals/what-is-ai';

/**
 * Every picture a lesson can place. In the lesson source (v3/*.md) a picture is one line,
 * `<!-- VISUAL: next-word-loop -->`, which scripts/convert-v3.ts turns into <LessonVisual id="next-word-loop" />.
 */
export const LESSON_VISUALS: Record<string, ReactElement> = {
  ...WHAT_IS_AI, ...PRODUCTS, ...PRO_USAGE, ...IN_PRACTICE, ...VIBE_CODING_A, ...VIBE_CODING_B,
};

export function LessonVisual({ id }: { id: string }) {
  return LESSON_VISUALS[id] ?? null;
}
