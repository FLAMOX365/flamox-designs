// #region Imports

import type { FormFieldElement } from '@pixel-brewery/mosaik-elements-foundation/components/forms';
import {
    emailElementValidator,
    patternElementValidator,
    RequiredElementValidator,
    requiredTrueElementValidator,
} from '@pixel-brewery/mosaik-elements-foundation/forms';
import { browserText } from './browserText.js';
import { addOptions } from './options.js';
import { PageRefresher } from './PageRefresher.js';

// #endregion

/** Every page only loads the controls it shows. */
const accessors: Readonly<Record<string, () => Promise<FormFieldElement['accessor']>>> = {
    'mosaik-checkbox': async () => (await import('@pixel-brewery/mosaik-elements-foundation/components/check-box')).checkboxElementValueAccessor,
    'mosaik-checkbox-group': async () => (await import('@pixel-brewery/mosaik-elements-foundation/components/check-box')).checkBoxGroupElementValueAccessor,
    'mosaik-geobox': async () => (await import('@pixel-brewery/mosaik-elements-foundation/components/geo-box')).geoBoxElementValueAccessor,
    'mosaik-radio-group': async () => (await import('@pixel-brewery/mosaik-elements-foundation/components/radio')).radioGroupElementValueAccessor,
    'mosaik-searchbox': async () => (await import('@pixel-brewery/mosaik-elements-foundation/components/search-box')).searchBoxElementValueAccessor,
    'mosaik-select': async () => (await import('@pixel-brewery/mosaik-elements-foundation/components/select')).selectElementValueAccessor,
    'mosaik-textbox': async () => (await import('@pixel-brewery/mosaik-elements-foundation/components/text-box')).textBoxElementValueAccessor,
};

/** Passing by an empty field is no mistake, so a value is missing only once the visitor wants to send the form. */
class MissingValueValidator extends RequiredElementValidator {
    // #region Ctor

    public constructor(host: HTMLElement) {
        super(host as ConstructorParameters<typeof RequiredElementValidator>[0], () => browserText('Fülle dieses Feld bitte aus.'));
    }

    // #endregion

    // #region Methods

    public override validate(): ReturnType<RequiredElementValidator['validate']> {
        return this.host.closest<HTMLFormElement>('form')?.dataset['wasSent'] === undefined ? null : super.validate();
    }

    // #endregion
}

/**
 * Connects the Mosaik form fields with their controls and checks forms before they are sent.
 *
 * @remarks Accessors and validators are functions, so markup cannot carry them.
 */
class FormFields {
    // #region Methods

    public start(): void {
        document.addEventListener('submit', (event) => this.check(event));
        document.addEventListener('keydown', (event) => this.submit(event));
        document.addEventListener(PageRefresher.refreshed, () => this.connectAll());
        this.connectAll();
    }

    private connectAll(): void {
        for (const select of document.querySelectorAll<HTMLElement>('mosaik-select[data-options]')) addOptions(select);
        for (const field of document.querySelectorAll<FormFieldElement>('mosaik-form-field')) void this.connect(field);
    }

    private async connect(field: FormFieldElement): Promise<void> {
        const control = field.firstElementChild;
        // A property that is set before the element starts would hide its accessors.
        const [accessor] = await Promise.all([accessors[control?.localName ?? '']?.(), customElements.whenDefined('mosaik-form-field')]);
        if (!control || !accessor) return;
        field.accessor = accessor;
        field.validators = this.validators(control, field.dataset['patternMessage']);
    }

    private validators(control: Element, patternMessage = browserText('Prüfe deine Eingabe.')): FormFieldElement['validators'] {
        const isCheckbox = control.localName === 'mosaik-checkbox';
        return [
            ...(control.hasAttribute('required') && isCheckbox
                ? [requiredTrueElementValidator(() => browserText('Bitte stimme zu, damit wir dir antworten dürfen.'))]
                : []),
            ...(control.hasAttribute('required') && !isCheckbox ? [(host: HTMLElement) => new MissingValueValidator(host)] : []),
            ...(control.getAttribute('type') === 'email' ? [emailElementValidator(() => browserText('Gib eine gültige E-Mail-Adresse ein.'))] : []),
            ...(control.hasAttribute('pattern') ? [patternElementValidator(() => patternMessage)] : []),
        ];
    }

    /** Sends a form with the enter key. A browser only does that for controls outside of a shadow tree. */
    private submit({ key, target, isComposing }: KeyboardEvent): void {
        if (
            key !== 'Enter' ||
            isComposing ||
            !(target instanceof Element) ||
            !target.matches('mosaik-textbox:not([multiline]), mosaik-searchbox, mosaik-geobox')
        )
            return;
        target.closest('form')?.requestSubmit();
    }

    /** Explains all problems and leads to the first one. The page moves only when that field is out of sight. */
    private check(event: SubmitEvent): void {
        if (!(event.target instanceof HTMLFormElement)) return;
        event.target.dataset['wasSent'] = '';
        const [first] = [...event.target.querySelectorAll<FormFieldElement>('mosaik-form-field')].filter((field) => !field.reportValidity());
        if (!first) return;
        event.preventDefault();
        if (first.firstElementChild instanceof HTMLElement) first.firstElementChild.focus({ preventScroll: true });
        first.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }

    // #endregion
}

new FormFields().start();
