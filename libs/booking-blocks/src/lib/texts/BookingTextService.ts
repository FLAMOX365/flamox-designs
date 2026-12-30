// #region Imports

import { computed, inject, Injectable, type Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import type { BookingText } from '@flamox365/booking-model';
import { TranslateService } from '@pixel-brewery/mosaik-elements-angular/runtime';

// #endregion

/**
 * Writes the fixed texts of the booking pages. The texts come from the translations of the application, each under `loc.booking.` and its name from `bookingTextKeys`.
 *
 * @private
 */
@Injectable({ providedIn: 'root' })
export class BookingTextService {
    // #region Fields

    private readonly _translate = inject(TranslateService);
    private readonly _language = toSignal(this._translate.languageChanged, { initialValue: this._translate.currentLanguage });

    // #endregion

    // #region Properties

    /**
     * Writes one text in the current language. A change of the language replaces the function, so every reader follows it.
     *
     * @public
     * @readonly
     */
    public readonly text: Signal<BookingText> = computed(() => {
        this._language();
        return (key, ...values) => this._translate.translate(`loc.booking.${key}`, ...values);
    });

    // #endregion
}
