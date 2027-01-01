import type { DesignId } from '@flamox365/design-model';

/**
 * Names what must be true before a setting can have an effect.
 *
 * @public
 */
export interface IFieldRequirement {
    /** Another setting of the same block, optionally with the value or one of the values it must have. */
    readonly property?: string;
    readonly equals?: string | readonly string[];
    /** A page that must be enabled. */
    readonly page?: string;
    /** Prices must be shown on the website. */
    readonly prices?: boolean;
    /** Designs that ignore the setting, together with the reason shown to the user. */
    readonly ignoredBy?: readonly DesignId[];
    readonly reason?: string;
}
