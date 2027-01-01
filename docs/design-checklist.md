# Build and check a new design

The instruction for everyone who adds a design, written so that it can be handed to an AI as it is. [Add a design or an option](designs.md) names the files. This page names the order, the rules and everything that has to be looked at before a design is ready. Each point stands here because one of the first seven designs got it wrong.

Hand it over like this:

> Build a new design for all four media. Follow `AGENTS.md`, `docs/designs.md` and `docs/design-checklist.md` completely. The design is called **name**. Its idea in one sentence: **idea**. It differs from the existing designs by **trait**. Collect every finding, fix them together, and report the checklist with what you saw. Do not commit or publish.

## Before the first line

1. **One recognizable trait.** Write down in one sentence what makes the design different, for example "the headline lies on the picture". All four media show this trait with their own means. If you cannot name it, it is an option and not a design.
2. **Look at all existing designs** with `yarn showcase` at `http://localhost:4700/compare`. Take the closest one as a model for the files, not for the look.
3. **Choose the values**: width of the content, sizes of the three title levels, space between sections, corners, and what a card is in this design (frame, area, line or nothing).
4. **Decide what each medium cannot show.** An email never puts a headline on a photo. A PDF is always light, and its address window, folding marks, legal details, totals and footer keep their place. The booking page keeps its steps, fields and their order.

## Order of work

1. Directory: identifier, English name and description, sketch, description and picture format per medium. Nobody can rename the identifier later.
2. Website, because it shows the most. Finish it for the home page first, then page by page.
3. Booking page, email, PDF.
4. A template that shows the design at its best, if there is to be one. `designTemplates.ts` holds the look, and each medium refers to it by the identifier: `libs/website-model/src/lib/templates` (a class with the pages and their first texts), `bookingTemplates.ts`, `emailTemplates.ts` and `documentTemplates.ts`.
5. `yarn verify:ids`, then the checks below with all sizes of content.
6. Collect all findings, fix them together, check everything once more, and only then hand over.

## Rules

- **Only the look.** Changing the design never changes, hides or reorders content that a user has chosen. Every template works with every design.
- **Shared rules live in `base.css`**, the design file only holds what differs. A defect that several designs show is fixed once in `base.css`, never seven times.
- **Keep names of designs out of the blocks.** A few blocks ask for a design because it needs other markup: slides in `Reviews.astro`, `Projects.astro` and `Products.astro`, the picture of a category in `Categories.astro` and `ProductListing.astro`, the side column in `ProductListing.astro`, the number of menu entries and the search field in `Header.astro`, the length of lists in `Guide.astro` and `Projects.astro`, the map in `Sites.astro`, the tones in `blockMarkers.ts` and the icon of the wish list in `WebsiteContext.ts`. Go through this list and decide for each one whether the default fits. Search for `settings.design` to find new places.
- **Use the variables** for colors, corners and spacing (`--surface`, `--text`, `--main`, `--on-main`, `--radius`, `--unit`, `--spacing`). A fixed value ignores what the user has chosen.
- **Widths**: up to 800 px is a phone, 801 to 1080 px a tablet, above that a desktop. Give the tablet its own rules; four columns of text do not fit there. The design file loads after `base.css`, so a plain rule in it also beats the rule for phones there. Put it into `@media (min-width: 801px)` or repeat the value for phones.
- **Everything in a grid or flex row may shrink**: `minmax(0, 1fr)` instead of `1fr`, and `min-width: 0` on children. Otherwise one long word widens the whole page. Text directly inside a flex or grid element also needs `overflow-wrap: anywhere`, and an element in a column that aligns to the start needs `max-width: 100%`.
- **Mosaik elements** for every control, never an own imitation. If one is defective, fix it in Mosaik.
- **A picture beside a text** gets its height from the row or its shape from `aspect-ratio`, never both. Otherwise it grows over the text as soon as the text gets longer.
- **Every picture goes through `imageAttributes`.** Without an address it draws a neutral placeholder in the size the design gives the picture. A plain `<img>` shows the symbol of a broken picture instead. Large pictures at the top of a page disappear completely when there is none.
- **English texts only**, and every visible text comes from an Intl class. Leave room for other languages: German and Ukrainian labels are often a third longer.
- **A published PDF class never changes**, nor does anything in `libs/document-blocks/src/lib/engine`, `src/lib/layouts` or the font files. A later correction is a new class and a new entry in `documentLayoutVersions`.

## Content to check with

Seven tidy sample records hide nearly every defect. Go through all pages with each of these amounts:

| Content      | What it reveals                                                                                |
| ------------ | ---------------------------------------------------------------------------------------------- |
| None         | Empty sections, headings without anything below, gaps where a section is missing               |
| One          | A single card stretched over the whole width or lost on the left, sliders without a next slide |
| Two          | Half-empty rows                                                                                |
| Five         | A last row that is not full                                                                    |
| Forty        | Endless pages, menus and footers; lists that need "Show more" (`shortList.ts`)                 |
| Long texts   | Names, places and headings that are cut, overlap or leave their card                           |
| Bare records | Cards without picture, description, phone number, role or opening hours                        |

To get them, put this below `sampleData` in `apps/showcase/src/data/content.ts`, rename the existing constant to `baseData`, and take it out again afterwards:

```ts
/** Brings every list to one amount. `long` stretches names and texts, `bare` leaves out pictures and descriptions. */
function sized(data: IWebsiteData, amount: number, kind?: 'long' | 'bare'): IWebsiteData {
    const change = (key: string, value: unknown): unknown => {
        if (kind === 'long' && ['name', 'title', 'role', 'place'].includes(key)) return `${String(value)} Chimneysweeperassociation and Fireplace Restoration`;
        if (kind === 'long' && ['description', 'text', 'lead'].includes(key)) return `${String(value)} `.repeat(8).trim();
        if (kind === 'bare' && ['image', 'roomImage'].includes(key)) return { src: '', alt: '' };
        if (kind === 'bare' && key === 'images') return [];
        if (kind === 'bare' && ['description', 'lead', 'phone'].includes(key)) return '';
        return value;
    };
    const list = <T extends object>(records: readonly T[]): T[] =>
        Array.from({ length: amount }, (_, index) => {
            const record = JSON.parse(JSON.stringify(records[index % records.length], change)) as T & { id?: string; name?: string };
            const round = Math.floor(index / records.length) + 1;
            if (round === 1) return record;
            return { ...record, ...(record.id && { id: `${record.id}-${round}` }), ...(record.name && { name: `${record.name} ${round}` }) };
        });
    return {
        ...data,
        products: list(data.products),
        categories: list(data.categories),
        manufacturers: list(data.manufacturers),
        services: list(data.services),
        sites: list(data.sites),
        people: list(data.people),
        projects: list(data.projects),
        posts: list(data.posts),
        awards: list(data.awards),
    };
}

export const sampleData = sized(baseData, 40); // 0, 1, 2, 5, 40, then 7 with 'long' and 7 with 'bare'
```

Also try what this does not cover: a company name of 45 characters, twelve entries in the menu, seven different opening hours, a site with many nearby places, a product with 30 documents and 600 choices, a picture that is very wide, very tall or tiny.

## Choices to check with

Look at the home page, a product and the contact page with every value once. Pairs that belong together go together:

- light, dark and the setting of the device
- every ground, and every tone of a section, also two of the same tone in a row
- square and round corners, tight and wide spacing
- both heading colors
- a very light main color such as yellow and a very dark one: text on it and links in it stay readable
- a wide and a narrow font

## Website, page by page

Look at 1440, 820 and 390 px. Scroll to the end of every page and operate everything: menus, sliders, filters, dialogs, "Show more", forms.

**Header**

- [ ] Long company name with a full menu: nothing overlaps at any width between 1081 and 1440 px, drag the window to see it
- [ ] The menu moves closer together, then gives way to the menu button; on phones the phone number gives way before the name does
- [ ] The menu button is always reachable, a long menu scrolls, Escape and a click beside it close it
- [ ] Readable over the picture, over a page without a picture and after scrolling

**First section and headings**

- [ ] With and without a picture, with and without short facts
- [ ] A long heading is set smaller (`isLongTitle.ts`) and does not fill the screen
- [ ] Only words that are longer than a line are divided
- [ ] Nothing covers a face or the subject of the picture on a phone

**Sections**

- [ ] Each section also as the first and as the last one on a page; a card that overhangs must not cover the footer
- [ ] Two sections in a row have the same distance everywhere, and none leaves an empty area
- [ ] Cards of a row are equally high; price, button and badges stand in one line
- [ ] Badges, kinds and roles wrap below the name in a narrow column instead of pushing it out
- [ ] People without a photo show their initials, every other card shows the placeholder in the same size as a picture
- [ ] Buttons of a slider stay within the screen, even beside a long heading
- [ ] Long lists begin with their first entries and a button for the rest

**Products**

- [ ] Search, filters and sorting stand in one straight row, with one filter and with many, and with a fixed number of filters per row
- [ ] Hundreds of values in a filter, no value, no result
- [ ] Product: price and choices come before a long description
- [ ] Tables in every look: with frame, without frame and as plain text, with and without lines, with two and with six columns on a desktop and a phone
- [ ] Tables have a smallest column width and scroll sideways on a phone; documents and videos are not cut
- [ ] Wish list and comparison with one, two and four products on a phone
- [ ] The bar for comparing products below the list with none, one, two and three chosen products; it never covers the last product

**Other pages**

- [ ] Location, person, project, guide article, legal texts, comparison, wish list, page not found
- [ ] Form: labels, fields of one row in one line, errors only after sending, confirmation after sending
- [ ] Footer: many links, long names, opening hours, on a tablet as well
- [ ] Logo in the header and the footer (`?logo=sign`, `both`, `name`): a wide and a tall one, light and dark, never cut

**Beyond the screen**

- [ ] Print view of a product, an article and the home page: the content is there, header and buttons are not
- [ ] Without scripts: menus open, everything that a button would show is visible
- [ ] With reduced motion, and by keyboard alone with a visible focus
- [ ] Pictures have the right `space` in `imageAttributes`, so phones do not load large files
- [ ] In the designer (`/designer`): selecting, marking and an empty section work

## Booking page

- [ ] Every step at 1440, 820 and 390 px: topic, person, day and time, details, confirmation, error, nothing available
- [ ] One topic and twelve, long names and descriptions, one free time and a full day
- [ ] With and without picture, logo and short text; a wide and a tall logo
- [ ] `surface`, `openTopics`, `hasTextOnMain` and `hasCenteredHead` in `bookingDesigns.ts` fit the design
- [ ] The button for the next step stays reachable on a phone
- [ ] Changing the design in the preview leaves the page where it was

## Email

- [ ] At 680 and 390 px, light and dark, with and without header picture
- [ ] Without heading, button or signature; with a table, a long address and a long document number
- [ ] Readable with pictures blocked, because many programs block them first
- [ ] The picture format in the directory is the one the layout shows
- [ ] Below the style limit of Gmail (a test checks it) and without anything Outlook does not know: tables instead of grid, no headline on a photo

## PDF

- [ ] Letter, offer and invoice with one and with several pages, with and without cover and picture
- [ ] Long parties, long product names, many positions, a tall footer
- [ ] No heading alone at the foot of a page, the sum together with at least one position
- [ ] The address stands in the window of the envelope, the footer on every page
- [ ] An invoice shows a picture only on request
- [ ] The files of all other designs are unchanged to the byte: create them before and after the change and compare them

## All media together

- [ ] `/compare?template=<id>` shows the four media side by side: same colors, fonts, corners and the same trait. They look like one company.
- [ ] The sketch shows the arrangement that the design really has
- [ ] The descriptions for assistants describe what the medium really draws, including the picture format
- [ ] The design can be told from every other one at a glance

## Let the browser search first

Eyes get tired after a hundred pages. Paste this into the console of a page. It lists overflow, cut and overlapping texts, narrow columns, endless sections, missing pictures and technical texts. Reload the page after changing the width.

<!-- cspell:ignore Rects -->

```js
(() => {
    const found = [];
    const report = (problem, element, detail = '') =>
        found.push({ problem, where: element.closest('.block, header, footer')?.className ?? '', text: element.textContent.trim().slice(0, 60), detail });
    // Mosaik elements keep their scroll area inside of themselves, so the way up leads through their slots.
    const above = (element) => element.assignedSlot ?? element.parentElement ?? element.getRootNode().host;
    const isScrolled = (element) => {
        for (let box = above(element); box && box !== document.body; box = above(box))
            if (/auto|scroll|hidden|clip/.test(getComputedStyle(box).overflowX)) return true;
        return false;
    };
    const visible = [...document.body.querySelectorAll('*')].filter(
        (element) => element.checkVisibility({ visibilityProperty: true, opacityProperty: true }) && element.offsetWidth > 1,
    );
    const texts = visible
        .flatMap((element) =>
            [...element.childNodes]
                .filter((node) => node.nodeType === Node.TEXT_NODE && node.data.trim())
                .map((node) => {
                    const range = document.createRange();
                    range.selectNodeContents(node);
                    return { element, node, lines: [...range.getClientRects()].filter(({ width }) => width > 1) };
                }),
        )
        .filter(({ lines }) => lines.length > 0);

    if (document.documentElement.scrollWidth > innerWidth)
        report('page wider than the window', document.body, document.documentElement.scrollWidth - innerWidth);
    for (const element of visible) {
        const { left, right, height } = element.getBoundingClientRect();
        if ((right > innerWidth + 1 || left < -1) && !isScrolled(element) && !element.closest('[aria-hidden=true]')) report('outside the window', element);
        if (innerWidth < 600 && element.matches('a, button, summary') && !element.closest('p, label') && height < 24)
            report('too small for a finger', element, Math.round(height));
        if (element.matches('img') && (!element.getAttribute('src') || (element.currentSrc && element.complete && !element.naturalWidth)))
            report('picture does not load', element, element.src);
        if (element.matches('.block') && height > innerHeight * (innerWidth < 600 ? 5 : 3))
            report('section without an end', element, `${(height / innerHeight).toFixed(1)} screens`);
    }
    for (const { element, node, lines } of texts) {
        if (/###|undefined|NaN|\[object|\{\d\}/.test(node.data)) report('technical text', element);
        if (lines.length > 4 && node.data.trim().length / lines.length < 11) report('column too narrow', element, `${lines.length} lines`);
        const card = element.closest('article, .card');
        const picture = card?.querySelector('img')?.getBoundingClientRect();
        const isPlaced = [...(card?.querySelectorAll('*') ?? [])].some((part) => part.contains(element) && getComputedStyle(part).position === 'absolute');
        const isOnPicture = ({ left, right, top, bottom }) =>
            left < picture.right - 2 && right > picture.left + 2 && top < picture.bottom - 4 && bottom > picture.top + 4;
        if (picture && !isPlaced && lines.some(isOnPicture)) report('text on the picture of its card', element);
        for (let box = element; box && box !== document.body; box = above(box)) {
            const { overflowX, overflowY } = getComputedStyle(box);
            // Slides of a carousel wait outside of its edge on purpose.
            if (/auto|scroll/.test(overflowX + overflowY) || box.matches('mosaik-carousel-item')) break;
            if (!/hidden|clip/.test(overflowX + overflowY)) continue;
            const edge = box.getBoundingClientRect();
            if (lines.some(({ right, bottom }) => right > edge.right + 1 || bottom > edge.bottom + 4)) report('text cut off', element);
            break;
        }
    }
    const rows = texts
        .filter(({ element }) => !isScrolled(element))
        .flatMap(({ element, lines }) => lines.map((line) => ({ element, line })))
        .sort((a, b) => a.line.top - b.line.top);
    rows.forEach((a, index) => {
        for (const b of rows.slice(index + 1)) {
            if (b.line.top > a.line.bottom - 4) break;
            const isOver = a.line.left < b.line.right - 2 && b.line.left < a.line.right - 2 && b.line.bottom > a.line.top + 4;
            if (isOver && !a.element.contains(b.element) && !b.element.contains(a.element))
                report('texts on top of each other', a.element, b.element.textContent.trim().slice(0, 40));
        }
    });
    console.table(found);
    return found.length;
})();
```

It finds candidates, not verdicts: look at each one. It does not see a picture that is badly cropped, an ugly gap, poor contrast or a wrong order. The page has to be visible while it runs, because a covered window stops lazy pictures and motion.

## What the tests already check

`yarn verify` draws every template in every design and every design in every medium. It finds a missing file, broken links, duplicate identifiers, missing alternative texts, more than one main heading, unknown icons, texts written directly into a block, texts on top of each other in a PDF, unreadable buttons in an email and a changed identifier. Nothing in it looks at a website in a browser: overflow, overlaps, empty areas, tablets, long texts, print and motion are only found by the steps above.

## Ready when

- [ ] Every point above is ticked or explained, for all widths and all amounts of content
- [ ] Findings that also concern other designs are fixed there too, and those designs were looked at again
- [ ] The test content is out of `content.ts` again
- [ ] `yarn verify` passes
- [ ] The report says what was seen in the browser, what only a test covers and what was not checked

Deliver once, not finding by finding. A merge publishes the packages, and every application has to update all of them together: server, website and editor need the same version, otherwise the website does not know the new design. Afterwards the application translates name and description by the identifier.

When a defect slips through anyway, add the missing point to this page together with the correction.
