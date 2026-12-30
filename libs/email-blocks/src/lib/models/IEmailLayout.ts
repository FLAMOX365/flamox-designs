// #region Imports

import type { MailBlock } from '@flamox365/email-model';
import type { EmailTone } from '../paint/IEmailPalette.js';
import type { IEmailAreaStyle } from './IEmailAreaStyle.js';
import type { IEmailRenderContext } from './IEmailRenderContext.js';
import type { IEmailSurfaces } from './IEmailSurfaces.js';
import type { IEmailTextStyle } from './IEmailTextStyle.js';

// #endregion

/** The finished parts that a design arranges. */
export interface IEmailLayoutParts {
    readonly context: IEmailRenderContext;
    readonly heading: string | null;
    readonly blocks: ReadonlyArray<MailBlock>;
    /** The finished areas; empty without any. */
    readonly areas: ReadonlyArray<string>;
    readonly hasPicture: boolean;
    /** Draws the logo or the name of the sender for the given surface. */
    readonly logo: (width: number, surface: EmailTone) => string;
    /** Draws the header picture cut to the given size; empty without a picture. */
    readonly picture: (width: number, height: number, css?: string) => string;
}

/** The email of one design. */
export interface IEmailLayout {
    readonly surfaces: IEmailSurfaces;
    readonly text: IEmailTextStyle;
    readonly area: IEmailAreaStyle;
    /** Draws the rows of the outer table. */
    readonly render: (parts: IEmailLayoutParts) => string;
}
