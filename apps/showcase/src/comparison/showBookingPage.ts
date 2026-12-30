// #region Imports

import '@angular/compiler';
import { createComponent, inputBinding, provideZonelessChangeDetection } from '@angular/core';
import { createApplication } from '@angular/platform-browser';
import { BookingPagePreviewComponent } from '@flamox365/booking-blocks';
import { bookingTemplates, defaultBookingDesign } from '@flamox365/booking-model';
import { findDesignTemplate } from '@flamox365/design-model';
import { provideTheme } from '@pixel-brewery/mosaik-elements-angular/cdk/theme';
import { provideTranslationRegistry } from '@pixel-brewery/mosaik-elements-angular/cdk/translate';
import { JoyTheme } from '@pixel-brewery/mosaik-themes';
import { bookingTexts } from './bookingTexts.js';

// #endregion

const { template = '', picture = '' } = document.body.dataset;
const { id, look } = findDesignTemplate(template);

/** `?geraet=mobil` shows the page as on a phone. */
const device = new URLSearchParams(location.search).get('geraet') === 'mobil' ? 'mobile' : 'desktop';
const design = { settings: { ...defaultBookingDesign, ...bookingTemplates[id], ...look }, imageUrl: picture };
const brand = { name: 'Ofenhaus Müller', logoUrl: null, primaryColor: null };
const hostElement = document.querySelector('booking-example');
if (!hostElement) throw new Error('The page has no place for the booking page.');

const application = await createApplication({
    providers: [
        provideZonelessChangeDetection(),
        provideTheme({ theme: JoyTheme.JOY_THEME, mode: 'light' }),
        provideTranslationRegistry({ defaultLanguageResolver: () => 'de', translations: { de: { ...bookingTexts } } }),
    ],
});
const page = createComponent(BookingPagePreviewComponent, {
    environmentInjector: application.injector,
    hostElement,
    bindings: [
        inputBinding('design', () => design),
        inputBinding('brand', () => brand),
        inputBinding('locale', () => 'de'),
        inputBinding('device', () => device),
    ],
});
application.attachView(page.hostView);
