// #region Imports

import { Component, computed, inject, input } from '@angular/core';
import type { IBookedAppointment } from '@flamox365/booking-model';
import { TypographyDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/directives';
import { BadgeComponent } from '@pixel-brewery/mosaik-elements-angular/components/badge';
import { CardComponent, CardContentComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import {
    GaugeComponent,
    GaugeHubComponent,
    GaugeNeedleComponent,
    GaugeTicksComponent,
    GaugeTrackComponent,
} from '@pixel-brewery/mosaik-elements-angular/components/gauge';
import { IconComponent } from '@pixel-brewery/mosaik-elements-angular/components/icon';
import { SuccessStateComponent } from '@pixel-brewery/mosaik-elements-angular/components/success';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { BookingTextService } from '../texts/BookingTextService.js';
import { describeAppointment } from './describeAppointment.js';

// #endregion

/**
 * Day and hour of an agreed or requested appointment.
 *
 * @private
 */
@Component({
    selector: 'flamox-appointment-confirmation',
    templateUrl: './AppointmentConfirmationComponent.html',
    styleUrl: './AppointmentConfirmationComponent.scss',
    imports: [
        BadgeComponent,
        CardComponent,
        CardContentComponent,
        GaugeComponent,
        GaugeHubComponent,
        GaugeNeedleComponent,
        GaugeTicksComponent,
        GaugeTrackComponent,
        IconComponent,
        SuccessStateComponent,
        TextComponent,
        TypographyDirective,
    ],
})
export class AppointmentConfirmationComponent {
    // #region Fields

    public readonly appointment = input.required<IBookedAppointment>();
    public readonly locale = input.required<string>();
    public readonly celebrate = input(false);

    protected readonly text = inject(BookingTextService).text;
    protected readonly confirmation = computed(() => describeAppointment(this.appointment(), this.locale(), this.text()));

    protected readonly clockTransition = { type: 'spring', visualDuration: 0.9, bounce: 0.18 } as const;

    // #endregion
}
