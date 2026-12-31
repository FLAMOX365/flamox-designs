// #region Imports

import { Component, computed, inject, input } from '@angular/core';
import { AppointmentTimeText, type IBookedAppointment } from '@flamox365/booking-model';
import { formatLabel } from '@flamox365/design-model';
import { TypographyDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/directives';
import { CardComponent, CardContentComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { DividerComponent } from '@pixel-brewery/mosaik-elements-angular/components/divider';
import { DotComponent } from '@pixel-brewery/mosaik-elements-angular/components/dot';
import { IconComponent } from '@pixel-brewery/mosaik-elements-angular/components/icon';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { AdvisorPhotoComponent } from '../advisor-photo/AdvisorPhotoComponent.js';
import { BOOKING_INTL } from '../intl/BOOKING_INTL.js';

// #endregion

/**
 * Photo of the advisor beside topic, time and place of an appointment.
 *
 * @private
 */
@Component({
    selector: 'flamox-appointment-summary-card',
    templateUrl: './AppointmentSummaryCardComponent.html',
    styleUrl: './AppointmentSummaryCardComponent.scss',
    imports: [AdvisorPhotoComponent, CardComponent, CardContentComponent, DividerComponent, DotComponent, IconComponent, TextComponent, TypographyDirective],
})
export class AppointmentSummaryCardComponent {
    // #region Fields

    public readonly appointment = input.required<IBookedAppointment>();
    public readonly locale = input.required<string>();

    protected readonly intl = inject(BOOKING_INTL);
    protected readonly status = computed(() => this.intl().status[this.appointment().status]);
    protected readonly isOpen = computed(() => ['REQUESTED', 'CONFIRMED'].includes(this.appointment().status));
    protected readonly time = computed(() => {
        const { startsAt, endsAt, timeZone } = this.appointment();
        return formatLabel(
            this.intl().appointment.period,
            AppointmentTimeText.shortDay(startsAt, this.locale(), timeZone),
            AppointmentTimeText.clock(startsAt, this.locale(), timeZone),
            AppointmentTimeText.clock(endsAt, this.locale(), timeZone),
        );
    });

    // #endregion
}
