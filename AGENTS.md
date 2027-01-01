# FLAMOX365 designs — Agent Guide

Nx monorepo for the designs of FLAMOX365 and the blocks that draw them on websites, booking pages, in emails and PDFs. Yarn 4 through Corepack; `package.json` is authoritative.

| Path                       | Responsibility                                                                                      |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| `libs/design-model`        | What all media share: designs, options, fonts, color rules. Pure TypeScript.                        |
| `libs/<medium>-model`      | Settings, content and validation of one medium. Pure TypeScript for servers and browsers.           |
| `libs/<medium>-blocks`     | Draws one medium: `website` with Astro, `booking` with Angular, `email` as HTML, `document` as PDF. |
| `apps/showcase`            | Every website template in every design with invented content. Not published.                        |
| `docs`                     | How to add and check a design, set up a website and a designer, how to add a block                  |
| `.github/scripts`, `tools` | Release and package checks                                                                          |

## Designs

- A choice that several media can show belongs to `design-model`, never to a single medium. The same design with the same choices has to look like one company everywhere. [Add a design](docs/designs.md) names every file.
- Whoever adds a design or changes the look of one follows [Build and check a new design](docs/design-checklist.md) completely, in a real browser and with no, few, many, long and bare records. The tests do not see overflow, overlaps or empty areas. Collect all findings and fix them together.
- A medium knows only its own model and `design-model`, never another medium. Blocks do not export their model again.
- Leave out an option only where the technology cannot show it, and say so in the readme of the package.
- Identifiers are stored by organizations. Never rename, reuse or delete one; `yarn verify:ids` checks that.
- This repository contains only English texts, everywhere: names, hints, first texts of templates, labels, the showcase. Never write German or any other language into it, except as test data that needs it. Translations belong to the applications.
- Every text a visitor or recipient reads is a label of an Intl class in `libs/<medium>-model/src/lib/intl`, one class per component as in Mosaik. [Texts and translations](docs/translations.md) shows how to add one.
- The sealed first PDF version stays unchanged to the byte.

## Website blocks

- A block is a closed unit: one `.astro` file that imports no other `.astro` file of this repository. Repeating markup in several blocks is fine and better than a shared component.
- Use Mosaik elements for buttons, fields, cards, carousels and every other control. Never define an own custom element or a class that extends `HTMLElement`. Fix a defect of a Mosaik element in Mosaik, never here.
- Use the icons of the FLAMOX365 portal under the same names. `libs/website-blocks/src/lib/setup.ts` registers exactly the icons that blocks draw.
- Do things where they are needed. Add a TypeScript file only when several blocks need the code.
- A setting exists once, as a field in `libs/website-model/src/lib/blocks`. Form, validation and TypeScript type follow from it. Tell the user when a setting has no effect instead of ignoring it silently.
- A design changes only the look, never the content. Every template works with every design, in light and dark, on a phone and on a desktop.
- Pages work without scripts wherever possible: search, filters and lists live in the address. Scripts improve that and load only where a block needs them.
- Contact other providers such as YouTube or a measurement service only after the visitor agreed. The map of the sites is the only exception: it is the Mosaik map with tiles of OpenFreeMap and loads with its page.
- Never write visible text into a block. Take it from `context.intl`, fill values in with `formatLabel`, and read it in scripts with `label('…')`. The English text is plain, everyday language.

## Boundaries

- The packages never load data on their own. Content comes through `IWebsiteContent`.
- Never put data of real organizations, credentials, API addresses, tenants, permissions or protected images into this public repository.
- There is no shop: no cart, no order, no payment. There is no free HTML. An address of its own in a link always passes `WebAddress`, so it never runs a script.

## Code

- Native ESM only. Relative imports end in `.js`.
- Class regions in this order: `Fields`, `Ctor`, `Properties`, `Methods`. Private fields start with `_`, interfaces with `I`. No `any`.
- Public exports carry a TSDoc block with `@public`.
- Run `yarn verify` before handing over a change. Look at a changed block in the showcase as well, in all designs.

## Releases

A merge into `main` publishes a patch release through `.github/workflows/release.yml`, unless it only changes `docs`, `.github` or a Markdown file in the root. Versions come from Git tags; keep `0.0.0` in the source manifests. The repository owner decides about releases. Never publish from a local machine, replace a published version or delete a package.
