// #region Imports

import { optionSignStyle } from '../context/optionSignStyle.js';

// #endregion

/** The element an option needs inside of its control. */
const optionElements: Readonly<Record<string, string>> = { 'mosaik-select': 'mosaik-select-item', 'mosaik-checkbox-group': 'mosaik-checkbox' };

/**
 * Adds the options that a page only names. They keep their order, and options that are already there stay untouched.
 *
 * @remarks Every element from the server carries its complete appearance, so a hundred closed options would multiply the size of a page.
 */
export function addOptions(control: HTMLElement): void {
    const { options } = control.dataset;
    const name = optionElements[control.localName];
    if (!options || !name) return;
    delete control.dataset['options'];
    const known = new Map([...control.querySelectorAll(name)].map((option) => [option.getAttribute('value') ?? '', option]));
    const example = control.querySelector(name);
    control.append(
        ...(JSON.parse(options) as readonly (readonly [value: string, label: string, sign?: string])[]).map(([value, label, sign]) => {
            const existing = known.get(value);
            if (existing) return existing;
            const option = document.createElement(name);
            option.className = example?.className ?? '';
            option.setAttribute('value', value);
            option.setAttribute('label', label);
            if (sign) option.append(createSign(sign), createSelection(sign, label));
            return option;
        }),
    );
}

function createSign(background: string): HTMLElement {
    const sign = document.createElement('i');
    sign.slot = 'start';
    sign.style.cssText = optionSignStyle(background);
    return sign;
}

/** The closed field shows this part of the chosen option. */
function createSelection(background: string, label: string): HTMLElement {
    const selection = document.createElement('mosaik-select-item-visual');
    selection.slot = 'selection';
    selection.append(createSign(background), label);
    return selection;
}
