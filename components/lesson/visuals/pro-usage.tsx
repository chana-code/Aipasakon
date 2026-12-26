import type { ReactElement } from 'react';
import { BUILDER } from './pro-usage-builder';
import { CONNECTORS } from './pro-usage-connectors';
import { CONTEXT } from './pro-usage-context';
import { SAFETY } from './pro-usage-safety';
import { SKILLS } from './pro-usage-skills';
import { TALKING } from './pro-usage-talking';
import { TOKENS } from './pro-usage-tokens';

/** Pictures for level 3, one file per lesson. */
export const PRO_USAGE: Record<string, ReactElement> = {
  ...CONTEXT, ...TOKENS, ...SKILLS, ...CONNECTORS, ...BUILDER, ...TALKING, ...SAFETY,
};
