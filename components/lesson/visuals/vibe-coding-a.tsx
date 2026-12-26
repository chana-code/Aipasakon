import type { ReactElement } from 'react';
import { ANATOMY } from './vibe-coding-a-anatomy';
import { BUILD_LOOP } from './vibe-coding-a-build-loop';
import { CAPSTONE } from './vibe-coding-a-capstone';
import { DEPLOY } from './vibe-coding-a-deploy';
import { GIT } from './vibe-coding-a-git';
import { LOCALHOST } from './vibe-coding-a-localhost';
import { PROJECT_FILES } from './vibe-coding-a-project-files';
import { REFRAME } from './vibe-coding-a-reframe';
import { REVERSIBILITY } from './vibe-coding-a-reversibility';
import { TERMINAL } from './vibe-coding-a-terminal';

/** Pictures for lessons 5.1 to 5.10, one file per lesson. */
export const VIBE_CODING_A: Record<string, ReactElement> = {
  ...BUILD_LOOP, ...ANATOMY, ...PROJECT_FILES, ...GIT, ...TERMINAL, ...LOCALHOST, ...DEPLOY, ...CAPSTONE,
  ...REFRAME, ...REVERSIBILITY,
};
