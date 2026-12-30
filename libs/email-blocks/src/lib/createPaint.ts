// #region Imports

import { createDesignColors } from '@flamox365/design-model';
import type { EmailDesignSettings } from '@flamox365/email-model';
import type { IEmailSurfaces } from './models/IEmailSurfaces.js';
import { createScheme } from './paint/createScheme.js';
import { EmailPaint } from './paint/EmailPaint.js';
import type { IEmailScheme } from './paint/IEmailScheme.js';

// #endregion

/** Selects the colors of an email. The main color of the settings precedes the color of the sender. */
export function createPaint(surfaces: IEmailSurfaces, settings: EmailDesignSettings, senderColor: string | null): EmailPaint {
    const create = (scheme: 'light' | 'dark'): IEmailScheme =>
        createScheme(surfaces, createDesignColors(settings, scheme, senderColor), settings.surface === 'GRADIENT');
    return settings.appearance === 'system'
        ? new EmailPaint(create('light'), create('dark'))
        : new EmailPaint(create(settings.appearance === 'dark' ? 'dark' : 'light'));
}
