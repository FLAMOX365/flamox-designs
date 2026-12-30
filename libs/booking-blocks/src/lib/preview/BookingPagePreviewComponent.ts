// #region Imports

import { afterNextRender, Component, computed, DestroyRef, ElementRef, inject, input, linkedSignal, signal } from '@angular/core';
import { form } from '@angular/forms/signals';
import { anyAdvisor, type BookingSampleView, createBookingSample, type IBookingBrand, type IBookingDesign, type IBookingForm } from '@flamox365/booking-model';
import { BookingPageComponent } from '../page/BookingPageComponent.js';
import { BookingTextService } from '../texts/BookingTextService.js';

// #endregion

/** The width at which the desktop preview is laid out before it is scaled to the available space. */
const desktopWidth = 1280;

/** The answers of the invented customer: the first topic is chosen, the advisor is open, the time follows on the second page. */
const answers: IBookingForm = {
    topicId: 'showroom',
    advisorId: anyAdvisor,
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

/**
 * The booking page with invented content. It cannot be used, it only shows how a design looks.
 *
 * @public
 */
@Component({
    selector: 'flamox-booking-page-preview',
    templateUrl: './BookingPagePreviewComponent.html',
    styleUrl: './BookingPagePreviewComponent.scss',
    host: {
        '[attr.data-device]': 'device()',
        '[attr.data-design]': 'design().settings.design',
        '[attr.test-id]': "'booking-page-preview'",
        '[style.--preview-zoom]': 'zoom()',
    },
    imports: [BookingPageComponent],
})
export class BookingPagePreviewComponent {
    // #region Fields

    /**
     * The look to show.
     *
     * @public
     * @readonly
     */
    public readonly design = input.required<IBookingDesign>();

    /**
     * The organization to show.
     *
     * @public
     * @readonly
     */
    public readonly brand = input.required<IBookingBrand>();

    /**
     * The language in which days and times are written.
     *
     * @public
     * @readonly
     */
    public readonly locale = input.required<string>();

    /**
     * The screen on which the page appears.
     *
     * @public
     * @readonly
     */
    public readonly device = input<'desktop' | 'mobile'>('desktop');

    /**
     * The page of the booking to show.
     *
     * @public
     * @readonly
     */
    public readonly view = input<BookingSampleView>('topic');

    protected readonly page = computed(() => createBookingSample(this.design(), this.brand(), this.locale(), this.text(), this.view()));
    protected readonly form = form(
        linkedSignal<IBookingForm>(() => ({
            ...answers,
            startsAt: this.view() === 'topic' ? '' : (this.page().days[0]?.startsAt[0] ?? ''),
        })),
    );
    protected readonly zoom = computed(() => Math.min(1, this.width() / desktopWidth));

    private readonly text = inject(BookingTextService).text;
    private readonly width = signal(desktopWidth);

    // #endregion

    // #region Ctor

    /**
     * Constructs a new instance of the `BookingPagePreviewComponent` class. It follows the width of its place.
     *
     * @public
     */
    public constructor() {
        const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
        const destroyRef = inject(DestroyRef);
        afterNextRender(() => {
            const observer = new ResizeObserver(([entry]) => this.width.set(entry?.contentRect.width ?? desktopWidth));
            observer.observe(host);
            destroyRef.onDestroy(() => observer.disconnect());
        });
    }

    // #endregion
}
