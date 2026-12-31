// #region Imports

import { Component, computed, inject, input } from '@angular/core';
import type { BookingDesignSettings, IBookingTrust } from '@flamox365/booking-model';
import { formatLabel } from '@flamox365/design-model';
import { TypographyDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/directives';
import { IconNameDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/icon';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CarouselComponent, CarouselItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/carousel';
import { DividerComponent } from '@pixel-brewery/mosaik-elements-angular/components/divider';
import { ExpanderComponent, ExpanderGroupComponent } from '@pixel-brewery/mosaik-elements-angular/components/expander';
import { IconComponent } from '@pixel-brewery/mosaik-elements-angular/components/icon';
import { ImageComponent } from '@pixel-brewery/mosaik-elements-angular/components/image';
import { RatingComponent } from '@pixel-brewery/mosaik-elements-angular/components/rating';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { BOOKING_INTL } from '../intl/BOOKING_INTL.js';

// #endregion

/** The three fixed steps of a booking. */
const steps = [
    { title: 'chooseTitle', text: 'chooseText', icon: 'calendarToday' },
    { title: 'contactTitle', text: 'contactText', icon: 'person' },
    { title: 'confirmTitle', text: 'confirmText', icon: 'mail' },
] as const;

/**
 * What a booking page shows below the booking, as far as its design switches it on: the average of the surveys, comments, awards, how a booking works and frequently asked questions.
 *
 * @private
 */
@Component({
    selector: 'flamox-booking-extras',
    templateUrl: './BookingExtrasComponent.html',
    styleUrl: './BookingExtrasComponent.scss',
    host: { '[attr.hidden]': 'isEmpty() ? "" : null', '[attr.data-design]': 'settings().design' },
    imports: [
        ButtonComponent,
        CarouselComponent,
        CarouselItemComponent,
        DividerComponent,
        ExpanderComponent,
        ExpanderGroupComponent,
        IconComponent,
        IconNameDirective,
        ImageComponent,
        RatingComponent,
        TextComponent,
        TypographyDirective,
    ],
})
export class BookingExtrasComponent {
    // #region Fields

    public readonly settings = input.required<Readonly<BookingDesignSettings>>();
    /** Without it nothing about the organization appears. */
    public readonly trust = input<IBookingTrust | null>(null);
    public readonly locale = input.required<string>();

    protected readonly steps = steps;
    protected readonly formatLabel = formatLabel;
    protected readonly intl = inject(BOOKING_INTL);
    protected readonly rating = computed(() => (this.settings().showRatings ? (this.trust()?.rating ?? null) : null));
    protected readonly average = computed(
        () => this.rating()?.average.toLocaleString(this.locale(), { minimumFractionDigits: 1, maximumFractionDigits: 1 }) ?? '',
    );
    protected readonly quotes = computed(() => (this.settings().showQuotes ? (this.trust()?.quotes ?? []) : []));
    protected readonly awards = computed(() =>
        this.settings().showAwards ? (this.trust()?.awards ?? []).map((award) => ({ ...award, kindName: this.intl().awardKind[award.kind] })) : [],
    );
    protected readonly questions = computed(() => (this.settings().showQuestions ? this.settings().questions : []));
    /** Score and awards share one chapter; the comments have their own. */
    protected readonly hasProof = computed(() => this.rating() !== null || this.awards().length > 0);
    protected readonly isEmpty = computed(
        () => !this.hasProof() && this.quotes().length === 0 && !this.settings().showHowItWorks && this.questions().length === 0,
    );

    // #endregion
}
