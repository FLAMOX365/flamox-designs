// #region Imports

import type { EmailDesignSettings, IMailAreas, MailBlock } from '@flamox365/email-model';
import type { IEmailAreaLabels } from './areas/IEmailAreaLabels.js';

// #endregion

/**
 * Everything one email consists of.
 *
 * @public
 */
export interface IEmailRenderInput {
    /**
     * The chosen look. A choice that the installed directory does not know is drawn with the default one.
     *
     * @public
     * @readonly
     */
    readonly settings: EmailDesignSettings;

    /**
     * The color of the sender as `#rrggbb`. The main color of the settings precedes it.
     *
     * @public
     * @readonly
     */
    readonly brandColor: string | null;

    /**
     * The name of the sender, shown where no logo appears.
     *
     * @public
     * @readonly
     */
    readonly senderName: string;

    /**
     * Whether the sender has a logo.
     *
     * @public
     * @readonly
     */
    readonly hasLogo: boolean;

    /**
     * The language of the email as BCP 47 tag.
     *
     * @public
     * @readonly
     */
    readonly locale: string;

    /**
     * The subject line.
     *
     * @public
     * @readonly
     */
    readonly subject: string;

    /**
     * The preview text that mail programs show beside the subject.
     *
     * @public
     * @readonly
     */
    readonly preheader: string;

    /**
     * The message in its order. A heading at the beginning becomes the title of the email.
     *
     * @public
     * @readonly
     */
    readonly blocks: ReadonlyArray<MailBlock>;

    /**
     * The areas below the message.
     *
     * @public
     * @readonly
     */
    readonly areas: IMailAreas;

    /**
     * The wording of the areas in the language of the email.
     *
     * @public
     * @readonly
     */
    readonly labels: IEmailAreaLabels;

    /**
     * The address of the portal without a slash at the end. It serves the fonts below `/assets/fonts/email`, so no third party learns who opens an email.
     *
     * @public
     * @readonly
     */
    readonly portalUrl: string;
}
