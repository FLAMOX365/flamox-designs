// #region Imports

import { afterRenderEffect, Directive, ElementRef, inject, input } from '@angular/core';

// #endregion

/**
 * Brings the start of a stepped surface back into view when the step changes and its top is out of sight.
 *
 * @private
 */
@Directive({ selector: '[flamoxStepScroll]' })
export class StepScrollDirective {
    // #region Fields

    public readonly step = input.required<unknown>({ alias: 'flamoxStepScroll' });

    private readonly _host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    private _shown: unknown;

    // #endregion

    // #region Ctor

    public constructor() {
        afterRenderEffect(() => {
            const step = this.step();
            if (this._shown !== undefined && this._shown !== step) {
                this.reveal();
            }
            this._shown = step;
        });
    }

    // #endregion

    // #region Methods

    private reveal(): void {
        const top = this._host.getBoundingClientRect().top;
        if (top < 0 || top > window.innerHeight * 0.6) {
            this._host.scrollIntoView({ block: 'start', behavior: 'smooth' });
        }
    }

    // #endregion
}
