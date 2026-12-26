import type { ReactElement } from 'react';
import { BREAKS } from './vibe-coding-b-breaks';
import { CEILING } from './vibe-coding-b-ceiling';
import { DANGER } from './vibe-coding-b-danger';
import { DATA } from './vibe-coding-b-data';
import { MEMORY } from './vibe-coding-b-memory';
import { POINTING } from './vibe-coding-b-pointing';
import { PREVIEW } from './vibe-coding-b-preview';
import { SMALL_CHANGE } from './vibe-coding-b-small-change';
import { VERIFY } from './vibe-coding-b-verify';

/** Pictures for level 5, lessons 11 to 19. One file per lesson. */
export const VIBE_CODING_B: Record<string, ReactElement> = {
  ...SMALL_CHANGE, ...PREVIEW, ...MEMORY, ...POINTING, ...DATA, ...VERIFY, ...DANGER, ...BREAKS, ...CEILING,
};
