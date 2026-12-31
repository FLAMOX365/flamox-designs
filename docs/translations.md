# Texts and translations

The packages contain only English texts. The applications own every translation and assign it, so a new language or a better wording needs no release of the packages.

## Labels

Every component has a class with its labels, as in Mosaik. The class extends `ElementIntlBase`, each label is a public field with its English text. One collection per medium holds all classes:

| Medium       | Collection     | Package                     | Reaches the drawing through            |
| ------------ | -------------- | --------------------------- | -------------------------------------- |
| Website      | `WebsiteIntl`  | `@flamox365/website-model`  | `intl` of `WebsiteContext.load`        |
| Booking page | `BookingIntl`  | `@flamox365/booking-model`  | The injection token `BOOKING_INTL`     |
| Email        | `EmailIntl`    | `@flamox365/email-model`    | `intl` of `renderEmail`                |
| Document     | `DocumentIntl` | `@flamox365/document-model` | `intl` of `DocumentPdfRenderer.render` |

The classes are plain TypeScript, so they work the same in Astro, Angular and Node.js.

```ts
import { WebsiteIntl } from '@flamox365/website-model';
import { TranslatorService } from '@pixel-brewery/mosaik-elements';
import { translations } from './translations.js';

const translator = new TranslatorService('de');
translator.addTranslations('de', translations.de);

const intl = new WebsiteIntl('de').translate((label) => translator.translate(`website.${label}`));
```

- A label has the name of its component and its own, for example `enquiry.send`. `intl.labels` lists all of them, `WebsiteLabel` and its siblings are their types.
- `translate` asks for the translation of every label, `assign` replaces single ones. Unknown labels and blank texts change nothing.
- The locale of the collection also decides how numbers, prices and days are written.
- `{0}` and `{1}` stand for values. `formatLabel` fills them in.
- The own words of an organization are assigned last. For a website they are `IWebsite.texts`; `websiteTextAreas` groups the labels for an editor.

Assign the same labels whenever an issued document is drawn again. Otherwise the file changes.

## First texts of a website

A template fills a new website with English texts, which the organization changes afterwards. `listStarterTexts` names all of them, page names and addresses included. Pass the translations with `template.create({ texts })`; the key is the English text.

## Names of settings

Designs, options, blocks and fields bring an English name and, where it helps, a hint. A designer translates them by identifier or by the English text and shows the English text until it has a translation.

## Add a text

1. Add the label to the class of its component in `libs/<medium>-model/src/lib/intl`. A new component gets a class and a field in the collection.
2. Read it from `intl` in the drawing. In a script of the website, add it to `browserLabels.ts` and read it with `label('…')`.
3. Tell the applications: a label without a translation appears in English.

Never rename or delete a label: applications store translations and own words under its name.
