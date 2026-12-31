// #region Imports

import { Component, computed, inject, input, model, output } from '@angular/core';
import type { IAppointmentPage } from '@flamox365/booking-model';
import { formatLabel } from '@flamox365/design-model';
import { TypographyDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/directives';
import { IconNameDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/icon';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardActionsComponent, CardComponent, CardContentComponent, CardHeaderComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { EmptyStateComponent } from '@pixel-brewery/mosaik-elements-angular/components/empty';
import { ErrorStateComponent } from '@pixel-brewery/mosaik-elements-angular/components/error-state';
import { MessageComponent } from '@pixel-brewery/mosaik-elements-angular/components/message';
import { PressButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/press-button';
import { SkeletonComponent } from '@pixel-brewery/mosaik-elements-angular/components/skeleton';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { AppointmentConfirmationComponent } from '../confirmation/AppointmentConfirmationComponent.js';
import { BookingHeroComponent } from '../hero/BookingHeroComponent.js';
import { StepScrollDirective } from '../page/StepScrollDirective.js';
import { SlotPickerComponent } from '../slot-picker/SlotPickerComponent.js';
import { AppointmentSummaryCardComponent } from '../summary/AppointmentSummaryCardComponent.js';
import { BOOKING_INTL } from '../intl/BOOKING_INTL.js';

// #endregion

/**
 * The page on which a customer moves or cancels one appointment. It shows a given state and reports what the customer wants.
 *
 * Content between its tags appears below the appointment, for example the legal links of the application.
 *
 * @public
 */
@Component({
    selector: 'flamox-appointment-page',
    templateUrl: './AppointmentPageComponent.html',
    styleUrl: './AppointmentPageComponent.scss',
    imports: [
        AppointmentConfirmationComponent,
        AppointmentSummaryCardComponent,
        BookingHeroComponent,
        ButtonComponent,
        CardActionsComponent,
        CardComponent,
        CardContentComponent,
        CardHeaderComponent,
        EmptyStateComponent,
        ErrorStateComponent,
        IconNameDirective,
        MessageComponent,
        PressButtonComponent,
        SkeletonComponent,
        SlotPickerComponent,
        StepScrollDirective,
        TextComponent,
        TypographyDirective,
    ],
})
export class AppointmentPageComponent {
    // #region Fields

    /**
     * Everything the page shows.
     *
     * @public
     * @readonly
     */
    public readonly page = input.required<IAppointmentPage>();

    /**
     * The new start, or an empty text while nothing is chosen.
     *
     * @public
     * @readonly
     */
    public readonly startsAt = model('');

    /**
     * The customer loads the page again after a failure.
     *
     * @public
     * @readonly
     */
    public readonly retry = output();

    /**
     * The customer loads the free times again after a failure.
     *
     * @public
     * @readonly
     */
    public readonly retrySlots = output();

    /**
     * The customer wants to choose another time.
     *
     * @public
     * @readonly
     */
    public readonly openReschedule = output();

    /**
     * The customer leaves the choice of another time.
     *
     * @public
     * @readonly
     */
    public readonly closeReschedule = output();

    /**
     * The customer moves the appointment to the chosen start.
     *
     * @public
     * @readonly
     */
    public readonly reschedule = output();

    /**
     * The customer cancels the appointment.
     *
     * @public
     * @readonly
     */
    public readonly cancelAppointment = output();

    /**
     * The customer asks for directions to the location.
     *
     * @public
     * @readonly
     */
    public readonly planRoute = output();

    protected readonly formatLabel = formatLabel;
    protected readonly intl = inject(BOOKING_INTL);
    protected readonly isOpen = computed(() => ['REQUESTED', 'CONFIRMED'].includes(this.page().appointment?.status ?? ''));
    protected readonly hasFreeTimes = computed(() => this.page().days.some(({ startsAt }) => startsAt.length > 0));
    protected readonly preparation = computed(() => (this.isOpen() ? (this.page().appointment?.preparation ?? []) : []));
    protected readonly headline = computed(() => {
        const { appointment } = this.page();
        return appointment ? formatLabel(this.intl().hero.personalTitle, appointment.advisor.name) : '';
    });
    /** Tells why the page offers no change any more and how to reach the location instead. */
    protected readonly closedChangeText = computed(() => {
        const { appointment } = this.page();
        if (!appointment || appointment.canChange || !this.isOpen()) return '';
        return appointment.phone ? formatLabel(this.intl().manage.tooLatePhone, appointment.phone) : this.intl().manage.tooLateText;
    });

    // #endregion
}
