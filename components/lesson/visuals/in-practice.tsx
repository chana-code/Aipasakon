import type { ReactElement } from 'react';
import { BUILD_ONCE } from './in-practice-build';
import { DOCS } from './in-practice-docs';
import { ONRAMP } from './in-practice-onramp';
import { TROUBLE } from './in-practice-trouble';

/** Pictures for level 4, one file per lesson. */
export const IN_PRACTICE: Record<string, ReactElement> = { ...ONRAMP, ...DOCS, ...BUILD_ONCE, ...TROUBLE };
