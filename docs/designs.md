# Add a design or an option

A design exists once and appears in every medium. Applications read the directory, so a new design needs no change there: publish a release and update the packages.

This page names the files. [Build and check a new design](design-checklist.md) names the order, the rules and everything to look at before a design is ready. Follow both.

## A design

1. **Directory.** Add a file to `libs/design-model/src/lib/designs` and list it in `designs.ts`. It holds the identifier, an English name and description, the sketch, and per medium a description for assistants and the picture format. Never rename or reuse an identifier; organizations store it.
2. **Website.** Add a style sheet to `libs/website-blocks/src/lib/styles`.
3. **Booking page.** Add a style sheet to `libs/booking-blocks/src/lib/designs` and an entry to `bookingDesigns.ts`.
4. **Email.** Add a layout to `libs/email-blocks/src/lib/layouts` and list it in `emailLayouts.ts`.
5. **PDF.** Add a class to `libs/document-blocks/src/lib/designs` and an entry to `documentLayoutVersions`. The readme of the package explains why a published class never changes.
6. **Record the identifier.** Run `yarn verify:ids`.

The compiler reports a medium without the design, and the tests draw every design in every medium. Compare all four with the same colors, fonts and options: they have to look like one company.

Set `selectable: false` to withdraw a design. Whoever uses it keeps it, nobody else can choose it. Never delete one.

## A font

Add the `@fontsource-variable` package to `libs/design-model` and an entry to `fonts.ts`. Run `yarn nx test design-model -u` to write `fonts/fonts.css`. For PDFs, add the font files to `libs/document-blocks/fonts` and one entry each to `documentTextCuts` and `documentHeadingCuts`. The license has to allow embedding.

## Another option

Corners, spacing, ground, heading color and light or dark are lists in `libs/design-model/src/lib/look`. An entry carries its values, so most entries need no further code.

## Texts

A design or option brings its identifier with an English name. The application translates it by its identifier, for example under `loc.design.*`, and shows the English name until a translation exists. [Texts and translations](translations.md) explains the labels of the media.
