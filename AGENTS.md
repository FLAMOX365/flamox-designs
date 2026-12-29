# FLAMOX365 website blocks — Agent Guide

Nx monorepo for the blocks, designs and templates of FLAMOX365 websites. Yarn 4 through Corepack; `package.json` is authoritative.

| Path                       | Responsibility                                                                                      |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| `libs/website-model`       | Blocks with their settings, pages, templates, designs, addresses, validation. No framework, no I/O. |
| `libs/website-blocks`      | One Astro component per block, the page around them and the style sheets of the designs.            |
| `apps/showcase`            | Every template in every design with invented content. Not published.                                |
| `docs`                     | How to set up a website and a designer, how to add a block                                          |
| `.github/scripts`, `tools` | Release and package checks                                                                          |

## Blocks

- A block is a closed unit: one `.astro` file that imports no other `.astro` file of this repository. Repeating markup in several blocks is fine and better than a shared component.
- Use Mosaik elements for buttons, fields, cards, carousels and every other control. Never define an own custom element or a class that extends `HTMLElement`. Fix a defect of a Mosaik element in Mosaik, never here.
- Use the icons of the FLAMOX365 portal under the same names. `libs/website-blocks/src/lib/setup.ts` registers exactly the icons that blocks draw.
- Do things where they are needed. Add a TypeScript file only when several blocks need the code.
- A setting exists once, as a field in `libs/website-model/src/lib/blocks`. Form, validation and TypeScript type follow from it. Tell the user when a setting has no effect instead of ignoring it silently.
- A design changes only the look, never the content. Every template works with every design, in light and dark, on a phone and on a desktop.
- Pages work without scripts wherever possible: search, filters and lists live in the address. Scripts improve that and load only where a block needs them.
- Contact other providers such as YouTube or a measurement service only after the visitor agreed. The map of the sites is the only exception: it is the Mosaik map with tiles of OpenFreeMap and loads with its page.
- Every visible text is informal (`du`) and in everyday language. Write it in German through `context.texts.t('…')`, and in scripts through `browserText('…')`. Add the text in English, Italian, Dutch and Ukrainian to `libs/website-model/src/lib/texts/visitorTexts.ts`, in the group of its area; the compiler and `WebsiteTexts.spec.ts` find a missing one.

## Boundaries

- The packages never load data on their own. Content comes through `IWebsiteContent`.
- Never put data of real organizations, credentials, API addresses, tenants, permissions or protected images into this public repository.
- There is no shop: no cart, no order, no payment. There is no free HTML and no free address in a link.

## Code

- Native ESM only. Relative imports end in `.js`.
- Class regions in this order: `Fields`, `Ctor`, `Properties`, `Methods`. Private fields start with `_`, interfaces with `I`. No `any`.
- Public exports carry a TSDoc block with `@public`.
- Run `yarn verify` before handing over a change. Look at a changed block in the showcase as well, in all designs.

## Releases

A merge into `main` publishes a patch release through `.github/workflows/release.yml`. Versions come from Git tags; keep `0.0.0` in the source manifests. The repository owner decides about releases. Never publish from a local machine, replace a published version or delete a package.
