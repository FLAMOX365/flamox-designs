/**
 * The look of the color or picture in front of an option.
 *
 * @remarks Mosaik shows the chosen option inside of the field, where no style sheet of the page applies.
 */
export function optionSignStyle(background: string): string {
    return `display:block;flex:none;width:24px;height:24px;border-radius:99px;box-shadow:inset 0 0 0 1px #0003;background:${background}`;
}
