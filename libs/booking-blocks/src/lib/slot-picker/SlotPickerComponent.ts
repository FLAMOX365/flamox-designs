// #region Imports

import { Component, computed, inject, input, linkedSignal, model } from '@angular/core';
import { AppointmentTimeText, type IBookingDay } from '@flamox365/booking-model';
import { formatLabel } from '@flamox365/design-model';
import { TypographyDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/directives';
import { IconNameDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/icon';
import { ButtonComponent } from '@pixel-brewery/mosaik-elements-angular/components/button';
import { CalendarComponent } from '@pixel-brewery/mosaik-elements-angular/components/calendar';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import type { IDateChangedEventDetail } from '@pixel-brewery/mosaik-elements-foundation/controls';
import { BOOKING_INTL } from '../intl/BOOKING_INTL.js';
import { calendarDay } from './calendarDay.js';

// #endregion

interface IWeekDay {
    readonly day: string;
    readonly label: string;
    readonly weekday: string;
    readonly number: string;
    readonly isOpen: boolean;
}

interface ISlotCell {
    readonly key: string;
    readonly startsAt: string;
    readonly label: string;
}

interface ISlotGroup {
    readonly label: string;
    readonly slots: ReadonlyArray<{ readonly startsAt: string; readonly label: string }>;
}

const NOON = 12;
const WEEK = 7;
/** Free starts of one day get at least this many reserved cells, so that the page keeps its height from day to day. */
const MIN_SLOT_CELLS = 12;
const SLOT_COLUMNS = 4;

/**
 * Bookable days and the free starts of the chosen day. `calendar` shows a month next to the starts; `week` shows a strip
 * of seven days with arrows above a grid of starts whose cells are reserved, so that changing the day never moves the
 * page.
 *
 * @public
 */
@Component({
    selector: 'flamox-slot-picker',
    templateUrl: './SlotPickerComponent.html',
    styleUrl: './SlotPickerComponent.scss',
    imports: [ButtonComponent, CalendarComponent, IconNameDirective, TextComponent, TypographyDirective],
})
export class SlotPickerComponent {
    // #region Fields

    /**
     * The days with their free starts.
     *
     * @public
     * @readonly
     */
    public readonly days = input.required<readonly IBookingDay[]>();

    /**
     * The time zone of the location.
     *
     * @public
     * @readonly
     */
    public readonly timeZone = input.required<string | undefined>();

    /**
     * The language in which days and times are written.
     *
     * @public
     * @readonly
     */
    public readonly locale = input.required<string>();

    /**
     * Locks the choice.
     *
     * @public
     * @readonly
     */
    public readonly disabled = input(false);

    /**
     * A month beside the starts or a strip of seven days above them.
     *
     * @public
     * @readonly
     */
    public readonly layout = input<'calendar' | 'week'>('calendar');

    /**
     * The chosen start, or an empty text while nothing is chosen.
     *
     * @public
     * @readonly
     */
    public readonly startsAt = model('');

    /**
     * The day in view when it is chosen outside too; without it the picker decides.
     *
     * @public
     * @readonly
     */
    public readonly day = model('');

    protected readonly formatLabel = formatLabel;
    protected readonly intl = inject(BOOKING_INTL);
    protected readonly bookableDays = computed(() => this.days().filter((day) => day.startsAt.length > 0));
    protected readonly selectedDay = linkedSignal<readonly IBookingDay[], string>({
        source: this.bookableDays,
        computation: (days, previous) => {
            const chosen = days.find((day) => day.startsAt.includes(this.startsAt()));
            const kept = days.find((day) => day.day === (this.day() || previous?.value));
            return (chosen ?? kept ?? days[0])?.day ?? '';
        },
    });
    protected readonly calendarValue = computed(() => calendarDay.toLocalDate(this.selectedDay()));
    protected readonly firstDay = computed(() => calendarDay.toLocalDate(this.bookableDays()[0]?.day));
    protected readonly lastDay = computed(() => calendarDay.toLocalDate(this.bookableDays().at(-1)?.day));
    protected readonly closedDays = computed(() => this.findClosedDays());
    protected readonly dayLabel = computed(() => {
        const start = this.selectedStarts()[0];
        return start ? AppointmentTimeText.day(start, this.locale(), this.timeZone()) : '';
    });
    protected readonly groups = computed<ReadonlyArray<ISlotGroup>>(() => {
        const slots = this.selectedStarts().map((startsAt) => ({
            startsAt,
            label: AppointmentTimeText.clock(startsAt, this.locale(), this.timeZone()),
            isMorning: AppointmentTimeText.hour(startsAt, this.timeZone()) < NOON,
        }));
        const groups: readonly ISlotGroup[] = [
            { label: this.intl().slots.morning, slots: slots.filter((slot) => slot.isMorning) },
            { label: this.intl().slots.afternoon, slots: slots.filter((slot) => !slot.isMorning) },
        ];
        return groups.filter((group) => group.slots.length > 0);
    });

    /** Week of the strip, counted from the week that starts with the first bookable day. */
    protected readonly week = linkedSignal<{ readonly first: string | undefined; readonly day: string }, number>({
        source: () => ({ first: this.bookableDays()[0]?.day, day: this.selectedDay() }),
        computation: ({ first, day }) => Math.max(0, Math.floor(calendarDay.between(first, day) / WEEK)),
    });
    protected readonly weekCount = computed(() => {
        const days = this.bookableDays();
        return days.length ? Math.floor(calendarDay.between(days[0]?.day, days.at(-1)?.day) / WEEK) + 1 : 0;
    });
    protected readonly weekDays = computed<ReadonlyArray<IWeekDay>>(() => {
        const first = this.bookableDays()[0]?.day;
        if (!first) {
            return [];
        }
        const open = new Set(this.bookableDays().map((day) => day.day));
        const weekday = new Intl.DateTimeFormat(this.locale(), { weekday: 'short', timeZone: 'UTC' });
        const long = new Intl.DateTimeFormat(this.locale(), {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            timeZone: 'UTC',
        });
        return Array.from({ length: WEEK }, (_, index) => {
            const day = calendarDay.add(first, this.week() * WEEK + index);
            const instant = calendarDay.toInstant(day);
            return {
                day,
                label: long.format(instant),
                weekday: weekday.format(instant),
                number: String(instant.getUTCDate()),
                isOpen: open.has(day),
            };
        });
    });
    protected readonly monthLabel = computed(() => {
        const day = this.weekDays()[0]?.day;
        return day ? new Intl.DateTimeFormat(this.locale(), { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(calendarDay.toInstant(day)) : '';
    });
    /** Free starts of the chosen day, filled up with empty cells to the size of the busiest day. */
    protected readonly slotCells = computed<ReadonlyArray<ISlotCell>>(() => {
        const busiest = Math.max(MIN_SLOT_CELLS, ...this.bookableDays().map((day) => day.startsAt.length));
        const count = Math.ceil(busiest / SLOT_COLUMNS) * SLOT_COLUMNS;
        const starts = this.selectedStarts();
        return Array.from({ length: count }, (_, index) => {
            const startsAt = starts[index] ?? '';
            return {
                key: startsAt || `vacant-${index}`,
                startsAt,
                label: startsAt ? AppointmentTimeText.clock(startsAt, this.locale(), this.timeZone()) : '',
            };
        });
    });

    private readonly selectedStarts = computed(() => this.bookableDays().find((day) => day.day === this.selectedDay())?.startsAt ?? []);

    // #endregion

    // #region Methods

    protected chooseDay(day: string): void {
        if (day === this.selectedDay() || !this.bookableDays().some((entry) => entry.day === day)) {
            return;
        }
        this.openDay(day);
    }

    /** Shows the next or previous week and chooses its first free day, so the times below always belong to a day in view. */
    protected showWeek(step: number): void {
        const week = Math.min(Math.max(this.week() + step, 0), Math.max(this.weekCount() - 1, 0));
        const days = this.bookableDays();
        const first = days[0]?.day;
        const start = first ? calendarDay.add(first, week * WEEK) : undefined;
        const end = first ? calendarDay.add(first, week * WEEK + WEEK - 1) : undefined;
        const open = start && end ? days.find((day) => day.day >= start && day.day <= end) : undefined;
        if (open) {
            this.chooseDay(open.day);
        }
        this.week.set(week);
    }

    protected selectDay(detail: IDateChangedEventDetail): void {
        const day = detail.value ? calendarDay.fromLocalDate(detail.value.date) : null;
        if (!day || day === this.selectedDay() || !this.bookableDays().some((entry) => entry.day === day)) {
            return;
        }
        this.openDay(day);
    }

    private openDay(day: string): void {
        this.selectedDay.set(day);
        this.startsAt.set('');
        // Last, so that whoever follows the day can already suggest a start in it.
        this.day.set(day);
    }

    private findClosedDays(): Date[] {
        const last = this.lastDay();
        const cursor = this.firstDay();
        if (!cursor || !last) {
            return [];
        }
        const open = new Set(this.bookableDays().map((day) => day.day));
        const closed: Date[] = [];
        for (const day = new Date(cursor); day <= last; day.setDate(day.getDate() + 1)) {
            if (!open.has(calendarDay.fromLocalDate(day))) {
                closed.push(new Date(day));
            }
        }
        return closed;
    }

    // #endregion
}
