# @flamox365/booking-model

What a booking page consists of: [settings, choices, texts and the contract of the page](https://github.com/FLAMOX365/flamox-designs#readme).

The package is plain TypeScript. An API validates settings with it, an editor reads its choices and [`@flamox365/booking-blocks`](../booking-blocks/README.md) draws the page. It knows no framework, loads nothing and books nothing.

```ts
import { bookingDesignSettingsSchema, defaultBookingDesign, normalizeBookingDesign } from '@flamox365/booking-model';

const settings = normalizeBookingDesign(bookingDesignSettingsSchema.parse({ ...defaultBookingDesign, design: 'split' }));
```

- `bookingDesignSettingsSchema` validates the look. Design and font are plain texts from [`@flamox365/design-model`](../design-model/README.md), so a new design needs no change in an API contract.
- `bookingDesignChoices` and `bookingDesignLimits` describe what an editor offers.
- `IBookingPage` and `IAppointmentPage` hold everything the pages show, `IBookingForm` holds the answers of the customer.
- `bookingTextKeys` names every fixed text of the pages. The package contains no texts, the application translates them.
- `createBookingSample` fills a page with invented content for previews; `bookingSampleViews` lists the pages it can show, from the first step to the confirmation.
