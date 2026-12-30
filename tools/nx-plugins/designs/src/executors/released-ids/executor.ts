// #region Imports

import { logger, type ExecutorContext } from '@nx/devkit';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { findVanishedIds } from './findVanishedIds.js';
import type { IReleasedIds } from './IReleasedIds.js';
import type { IReleasedIdsOptions } from './executor.options.js';

// #endregion

/**
 * Compares the list of permanent identifiers with the one of the newest version tag.
 *
 * @public
 * @param options - Names the checked-in list.
 * @param context - Supplies the workspace root.
 * @returns Whether every released identifier still exists.
 */
export default async function executor(options: IReleasedIdsOptions, context: ExecutorContext): Promise<{ success: boolean }> {
    const released = readLastRelease(context.root, options.file);
    if (!released) {
        logger.info('No earlier release has a directory of designs.');
        return { success: true };
    }
    const vanished = findVanishedIds(released, JSON.parse(readFileSync(path.resolve(context.root, options.file), 'utf8')) as IReleasedIds);
    if (vanished.length) {
        logger.error(`Released identifiers must never vanish: ${vanished.join(', ')}. Withdraw a design with "selectable: false" instead.`);
        return { success: false };
    }
    logger.info('Every released design and font still exists.');
    return { success: true };
}

function readLastRelease(root: string, file: string): IReleasedIds | null {
    const git = (...args: readonly string[]): string => execFileSync('git', args, { cwd: root, encoding: 'utf8', timeout: 30_000 });
    const [tag] = git('tag', '--list', 'v*', '--sort=-v:refname').split('\n');
    // The list exists only since the designs of all media share one directory.
    if (!tag || !git('ls-tree', '--name-only', tag, '--', file).trim()) return null;
    return JSON.parse(git('show', `${tag}:${file}`)) as IReleasedIds;
}
