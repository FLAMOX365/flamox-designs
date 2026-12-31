// #region Imports

import type { EmailDesignSettings, EmailIntl, IMailAreas, MailBlock } from '@flamox365/email-model';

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
     * The labels of the areas. Their language is the language of the email.
     *
     * @public
     * @readonly
     */
    readonly intl: EmailIntl;

    /**
     * The address of the portal without a slash at the end. It serves the fonts below `/assets/fonts/email`, so no third party learns who opens an email.
     *
     * @public
     * @readonly
     */
    readonly portalUrl: string;
}
