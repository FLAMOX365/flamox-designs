// #region Imports

import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, input, output } from '@angular/core';
import { FormField, type FieldTree } from '@angular/forms/signals';
import {
    anyAdvisor,
    AppointmentTimeText,
    bookingFormLimits,
    bookingSalutations,
    type BookingStep,
    type IBookingForm,
    type IBookingPage,
} from '@flamox365/booking-model';
import { findDesign, formatLabel } from '@flamox365/design-model';
import { TypographyDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/directives';
import { FormFieldStateDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/error';
import { IconNameDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/icon';
import { THEME } from '@pixel-brewery/mosaik-elements-angular/cdk/theme';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CardComponent } from '@pixel-brewery/mosaik-elements-angular/components/card';
import { ChoiceComponent, ChoiceGroupComponent } from '@pixel-brewery/mosaik-elements-angular/components/choice';
import { EmptyStateComponent } from '@pixel-brewery/mosaik-elements-angular/components/empty';
import { ErrorStateComponent } from '@pixel-brewery/mosaik-elements-angular/components/error-state';
import { FormFieldComponent } from '@pixel-brewery/mosaik-elements-angular/components/forms';
import { MessageComponent } from '@pixel-brewery/mosaik-elements-angular/components/message';
import { ProgressBarComponent } from '@pixel-brewery/mosaik-elements-angular/components/progress-bar';
import { ScrollComponent } from '@pixel-brewery/mosaik-elements-angular/components/scroll';
import { SelectComponent, SelectItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/select';
import { SkeletonComponent } from '@pixel-brewery/mosaik-elements-angular/components/skeleton';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { TextBoxComponent } from '@pixel-brewery/mosaik-elements-angular/components/text-box';
import { Theme2Component } from '@pixel-brewery/mosaik-elements-angular/components/theming';
import { FormFieldDirective } from '@pixel-brewery/mosaik-elements-angular/runtime';
import { AdvisorPhotoComponent } from '../advisor-photo/AdvisorPhotoComponent.js';
import { AppointmentConfirmationComponent } from '../confirmation/AppointmentConfirmationComponent.js';
import { bookingDesigns } from '../designs/bookingDesigns.js';
import { BookingExtrasComponent } from '../extras/BookingExtrasComponent.js';
import { BookingHeroComponent } from '../hero/BookingHeroComponent.js';
import { SlotPickerComponent } from '../slot-picker/SlotPickerComponent.js';
import { BOOKING_INTL } from '../intl/BOOKING_INTL.js';
import { createBookingStyles } from '../theme/createBookingStyles.js';
import { createBookingTheme, readThemeMode } from '../theme/createBookingTheme.js';
import { ChoiceScrollDirective } from './ChoiceScrollDirective.js';
import { StepScrollDirective } from './StepScrollDirective.js';

// #endregion

const locationSteps: readonly BookingStep[] = ['topic', 'time', 'contact'];
const personalSteps: readonly BookingStep[] = ['time', 'contact'];

/** Numbers the theme scopes of the pages on screen. */
let scopes = 0;

/**
 * The booking page of a location or of one advisor. It shows a given state and reports what the customer wants; the application loads, checks and books.
 *
 * Content between its tags appears below the booking, for example the legal links of the application.
 *
 * @public
 */
@Component({
    selector: 'flamox-booking-page',
    templateUrl: './BookingPageComponent.html',
    styleUrl: './BookingPageComponent.scss',
    imports: [
        AdvisorPhotoComponent,
        AppointmentConfirmationComponent,
        BookingExtrasComponent,
        BookingHeroComponent,
        ButtonComponent,
        CardComponent,
        ChoiceComponent,
        ChoiceGroupComponent,
        ChoiceScrollDirective,
        EmptyStateComponent,
        ErrorStateComponent,
        FormField,
        FormFieldComponent,
        FormFieldDirective,
        FormFieldStateDirective,
        IconNameDirective,
        MessageComponent,
        NgTemplateOutlet,
        ProgressBarComponent,
        ScrollComponent,
        SelectComponent,
        SelectItemComponent,
        SkeletonComponent,
        SlotPickerComponent,
        StepScrollDirective,
        TextBoxComponent,
        TextComponent,
        Theme2Component,
        TypographyDirective,
    ],
})
export class BookingPageComponent {
    // #region Fields

    /**
     * Everything the page shows.
     *
     * @public
     * @readonly
     */
    public readonly page = input.required<IBookingPage>();

    /**
     * The answers of the customer. The application creates the form with its rules and messages.
     *
     * @public
     * @readonly
     */
    public readonly form = input.required<FieldTree<IBookingForm>>();

    /**
     * Whether an editor shows the page as an example. Nothing can be operated then, but the page still scrolls.
     *
     * @public
     * @readonly
     */
    public readonly isPreview = input(false);

    /**
     * The customer goes on to the next step.
     *
     * @public
     * @readonly
     */
    public readonly next = output();

    /**
     * The customer goes back to the previous step, for example to choose another advisor.
     *
     * @public
     * @readonly
     */
    public readonly back = output();

    /**
     * The customer sends the booking.
     *
     * @public
     * @readonly
     */
    public readonly book = output();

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
     * The customer wants to move the booked appointment.
     *
     * @public
     * @readonly
     */
    public readonly reschedule = output();

    /**
     * The customer takes the booked appointment into an own calendar.
     *
     * @public
     * @readonly
     */
    public readonly addToCalendar = output();

    /**
     * The customer asks for directions to the location.
     *
     * @public
     * @readonly
     */
    public readonly planRoute = output();

    /**
     * The customer books another appointment.
     *
     * @public
     * @readonly
     */
    public readonly restart = output();

    /** An own scope keeps font and corners of the page from replacing the theme of the application around it. */
    protected readonly scope = `booking-page-${++scopes}`;
    protected readonly anybody = anyAdvisor;
    protected readonly limits = bookingFormLimits;
    protected readonly salutations = bookingSalutations;

    protected readonly locale = computed(() => this.page().locale);
    protected readonly formatLabel = formatLabel;
    protected readonly intl = inject(BOOKING_INTL);
    protected readonly settings = computed(() => this.page().design.settings);
    protected readonly theme = computed(() => createBookingTheme(this._theme(), this.settings(), this.page().brand?.primaryColor));
    protected readonly styles = computed(() => createBookingStyles(this.settings(), this.page().brand?.primaryColor));
    /** The head stays without a color until the organization is known. */
    protected readonly color = computed(() => (this.page().brand ? this.styles()['--booking-main'] : null));
    protected readonly themeMode = computed(() => readThemeMode(this.settings().appearance));
    protected readonly hasCard = computed(() => this.layout().surface === 'card');
    protected readonly isPersonal = computed(() => this.page().person !== null);
    protected readonly steps = computed(() => (this.isPersonal() ? personalSteps : locationSteps));
    protected readonly stepNumber = computed(() => this.steps().indexOf(this.page().step) + 1);
    protected readonly progress = computed(() => {
        const { step } = this.page();
        const name = this.intl().stepName[this.isPersonal() && step === 'time' ? 'topicAndTime' : step];
        return formatLabel(this.intl().page.progress, this.stepNumber(), this.steps().length, name);
    });
    protected readonly stepTitle = computed(() => this.intl().stepTitle[this.page().step]);
    protected readonly headline = computed(() => {
        const { brand, state, person } = this.page();
        if (!brand) return state === 'unavailable' ? this.intl().hero.locationTitle : '';
        return this.settings().headline || (person ? formatLabel(this.intl().hero.personalTitle, person.name) : this.intl().hero.locationTitle);
    });
    protected readonly subline = computed(() => {
        if (!this.page().brand) return '';
        return this.settings().subline || this.intl().hero[this.isPersonal() ? 'personalText' : 'locationText'];
    });
    protected readonly topics = computed(() =>
        this.page().topics.map((topic) => {
            const kind = formatLabel(this.intl().topic[topic.atCustomer ? 'atCustomer' : 'showroom'], topic.durationMinutes);
            return { ...topic, summary: topic.locationName ? `${kind} · ${topic.locationName}` : kind };
        }),
    );
    /** A few topics stay open side by side; more of them, or a calendar beside them, need a list. */
    protected readonly isTopicList = computed(() => this.isPersonal() || this.topics().length > this.layout().openTopics);
    protected readonly topic = computed(() => this.topics().find(({ id }) => id === this.form().topicId().value()) ?? null);
    protected readonly topicHint = computed(() => this.topic()?.description ?? this.topic()?.summary ?? '');
    protected readonly advisor = computed(() => this.page().advisors.find(({ id }) => String(id) === this.form().advisorId().value()) ?? null);
    protected readonly hasFreeTimes = computed(() => this.page().days.some(({ startsAt }) => startsAt.length > 0));
    /** What is chosen so far, line by line: topic, person and time. */
    protected readonly recap = computed(() => {
        const startsAt = this.form().startsAt().value();
        const time = startsAt ? this.describeTime(this.intl().appointment.dayAndTime, startsAt) : this.settings().showNextSlot ? this.describeFirstFree() : '';
        const person = this.isPersonal() ? '' : (this.advisor()?.name ?? this.intl().advisor.anybody);
        return [this.topic()?.name ?? '', person, time].filter((line) => line !== '');
    });

    private readonly _theme = inject(THEME);
    private readonly layout = computed(() => bookingDesigns[findDesign(this.settings().design).id]);

    // #endregion

    // #region Methods

    private describeTime(label: string, startsAt: string): string {
        const { timeZone } = this.page();
        return formatLabel(
            label,
            AppointmentTimeText.shortDay(startsAt, this.locale(), timeZone),
            AppointmentTimeText.clock(startsAt, this.locale(), timeZone),
        );
    }

    private describeFirstFree(): string {
        const { slots, days } = this.page();
        if (slots !== 'ready') return this.intl().slots[slots === 'loading' ? 'searching' : 'unavailable'];
        const first = days.find(({ startsAt }) => startsAt.length > 0)?.startsAt[0];
        return first ? this.describeTime(this.intl().slots.freeFrom, first) : this.intl().slots.nothingFree;
    }

    // #endregion
}
