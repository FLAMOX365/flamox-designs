import type { DesignId } from '@flamox365/design-model';

/**
 * The parts of a website that decide about the availability of a setting.
 *
 * @public
 */
export interface IFieldContext {
    readonly settings: { readonly design: DesignId; readonly prices: boolean };
    readonly pages: readonly { readonly id: string; readonly name: string; readonly enabled: boolean }[];
}
