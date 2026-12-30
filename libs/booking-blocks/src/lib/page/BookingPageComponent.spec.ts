// #region Imports

import { provideZonelessChangeDetection, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { form } from '@angular/forms/signals';
import {
    type BookingSampleView,
    bookingTextKeys,
    createBookingSample,
    defaultBookingDesign,
    type IBookingForm,
    type IBookingPage,
} from '@flamox365/booking-model';
import { designs } from '@flamox365/design-model';
import { provideTheme } from '@pixel-brewery/mosaik-elements-angular/cdk/theme';
import { provideTranslationRegistry } from '@pixel-brewery/mosaik-elements-angular/cdk/translate';
import { TranslateService } from '@pixel-brewery/mosaik-elements-angular/runtime';
import { JoyTheme } from '@pixel-brewery/mosaik-themes';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// #endregion

// The published package, because only its build has compiled templates.
const packageUrl = `${import.meta.dirname}/../../../../../dist/libs/booking-blocks/fesm2022/flamox365-booking-blocks.mjs`;
const { BookingPageComponent }: typeof import('../../index.js') = await import(packageUrl);

const brand = { name: 'Demo', logoUrl: null, primaryColor: '#0a5c36' };
const answers: IBookingForm = {
    topicId: 'showroom',
    advisorId: '',
    startsAt: '',
    salutation: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    street: '',
    streetNumber: '',
    postalCode: '',
    city: '',
    countryCode: 'DE',
    product: '',
    message: '',
};
const createPage = (design: string, change: Partial<IBookingPage> = {}): IBookingPage => ({
    ...createBookingSample({ settings: { ...defaultBookingDesign, design }, imageUrl: null }, brand, 'en', (key) => key),
    ...change,
});

function render(page: IBookingPage) {
    const fixture = TestBed.createComponent(BookingPageComponent);
    fixture.componentRef.setInput('page', page);
    fixture.componentRef.setInput(
        'form',
        TestBed.runInInjectionContext(() => form(signal(answers))),
    );
    fixture.detectChanges();
    const find = (id: string) => (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>(`[test-id="${id}"]`);
    return { fixture, find };
}

describe('BookingPageComponent', () => {
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideZonelessChangeDetection(), provideTheme({ theme: JoyTheme.JOY_THEME, mode: 'light' }), provideTranslationRegistry()],
        });
    });

    afterEach(() => TestBed.resetTestingModule());

    it.each(designs.map(({ id }) => id))('shows the first step in the design %s', (id) => {
        const { find } = render(createPage(id));

        expect(find('booking-page')?.dataset['design']).toBe(id);
        expect(find('booking-progress')).not.toBeNull();
        expect(find('booking-next')).not.toBeNull();
    });

    it.each<[BookingSampleView, string, string]>([
        ['topic', 'booking-topic-showroom', 'appointment-confirmation'],
        ['time', 'appointment-slot-month', 'appointment-confirmation'],
        ['contact', 'booking-email', 'appointment-confirmation'],
        ['booked', 'appointment-confirmation', 'booking-progress'],
    ])('draws the page %s from the sample', (view, shown, hidden) => {
        const design = { settings: defaultBookingDesign, imageUrl: null };
        const { find } = render(createBookingSample(design, brand, 'en', (key) => key, view));

        expect(find(shown)).not.toBeNull();
        expect(find(hidden)).toBeNull();
    });

    it('passes the shared look to the page', () => {
        const { find } = render(createPage('stage'));

        const { style } = find('booking-page')?.parentElement as HTMLElement;

        expect(style.getPropertyValue('--booking-main')).toBe('#0a5c36');
        expect(style.getPropertyValue('--booking-spacing')).toBe('1');
    });

    it('reports that the customer goes on instead of changing the step itself', () => {
        const { fixture, find } = render(createPage('split'));
        const next = vi.fn();
        fixture.componentInstance.next.subscribe(next);

        find('booking-next')?.dispatchEvent(new MouseEvent('click', { bubbles: true }));

        expect(next).toHaveBeenCalledOnce();
    });

    it.each(['booking-topic-showroom', 'booking-next'])('locks %s in a preview and keeps the page scrollable', (id) => {
        const { fixture, find } = render(createPage('split'));
        const isLocked = (element: HTMLElement | null | undefined): boolean =>
            Boolean(element) && (element?.inert === true || isLocked(element?.parentElement));

        expect(isLocked(find(id))).toBe(false);

        fixture.componentRef.setInput('isPreview', true);
        fixture.detectChanges();

        expect(isLocked(find(id))).toBe(true);
        expect(isLocked((fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('[part="body"]'))).toBe(false);
    });

    it('asks the application for every text and follows a change of the language', () => {
        const translate = TestBed.inject(TranslateService);
        translate.addTranslations('en', Object.fromEntries(bookingTextKeys.map((key) => [`loc.booking.${key}`, `english ${key} {0}`])));
        translate.addTranslations('nl', Object.fromEntries(bookingTextKeys.map((key) => [`loc.booking.${key}`, `dutch ${key} {0}`])));
        translate.currentLanguage = 'en';
        const { fixture, find } = render(createPage('stage'));
        const progress = () => (find('booking-progress') as unknown as { readonly text: string }).text;

        expect(progress()).toBe('english steps.progress 1');

        translate.currentLanguage = 'nl';
        fixture.detectChanges();

        expect(progress()).toBe('dutch steps.progress 1');
    });
});
