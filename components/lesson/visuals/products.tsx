import type { ReactElement } from 'react';
import { PRODUCTS_API } from './products-api';
import { PRODUCTS_COMPARISON } from './products-comparison';
import { PRODUCTS_PRESS_ENTER } from './products-press-enter';
import { PRODUCTS_SURFACES } from './products-surfaces';
import { PRODUCTS_THE_HARNESS } from './products-the-harness';
import { PRODUCTS_THE_MODEL } from './products-the-model';

/** Pictures for level 2, one file per lesson. */
export const PRODUCTS: Record<string, ReactElement> = {
  ...PRODUCTS_THE_MODEL, ...PRODUCTS_THE_HARNESS, ...PRODUCTS_PRESS_ENTER, ...PRODUCTS_SURFACES,
  ...PRODUCTS_COMPARISON, ...PRODUCTS_API,
};
