// #region Imports

import type { z } from 'zod';
import type { designLookShape } from './designLookShape.js';

// #endregion

/**
 * The properties every medium shares: website, booking page, email and PDF.
 *
 * @public
 */
export type IDesignLook = { readonly [TKey in keyof typeof designLookShape]: z.output<(typeof designLookShape)[TKey]> };
