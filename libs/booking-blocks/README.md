# @flamox365/booking-blocks

The booking pages of FLAMOX365 as Angular components, drawn in every [shared design](https://github.com/FLAMOX365/flamox-designs#readme) and built with Mosaik.

The library shows a booking, it does not book. The application loads the data, creates the signal form with its rules and answers the outputs.

```html
<flamox-booking-page [page]="page()" [form]="form" (next)="showNextStep()" (back)="showPreviousStep()" (book)="book()">
    <my-legal-links />
</flamox-booking-page>
```

| Component                     | Shows                                                                                  |
| ----------------------------- | -------------------------------------------------------------------------------------- |
| `flamox-booking-page`         | The booking page of a location or of one advisor, from loading to the confirmation     |
| `flamox-appointment-page`     | The page on which a customer moves or cancels an appointment, in the application theme |
| `flamox-booking-page-preview` | The real booking page with invented content for an editor, `view` chooses the page     |
| `flamox-slot-picker`          | The free days and starts                                                               |
| `flamox-advisor-photo`        | The portrait of an advisor or the initials                                             |

The contract of the pages, the settings and the names of all fixed texts live in [`@flamox365/booking-model`](../booking-model/README.md).

Its texts are the labels of `BookingIntl`, in English. The application provides `BOOKING_INTL` with its translations as a signal, so the page follows a change of the language:

```ts
{ provide: BOOKING_INTL, useFactory: () => computed(() => new BookingIntl(locale()).translate((label) => translate(label))) }
```

The application provides a Mosaik theme, loads the fonts of `@flamox365/design-model` and registers these icons: `arrowLeft`, `buildingRetail`, `calendar`, `calendarToday`, `chat`, `chevronLeft`, `chevronRight`, `edit`, `emptyState`, `errorState`, `info`, `mail`, `map`, `person`, `quote`, `star`, `successState` and the symbols of its awards. Addresses of pictures arrive complete.

## A design

`src/lib/designs` holds one style sheet per design and `bookingDesigns.ts` with the decisions a style sheet cannot make. The compiler finds a design without an entry, a test finds one without a style sheet.
