# Add a block

A block consists of a definition in the model and one component. Both are closed units.

1. **Definition.** Add the block to `freeBlocks.ts`, `pageBlocks.ts` or `globalBlocks.ts` in `libs/website-model/src/lib/blocks`. Its fields are the only place where a setting is described. Give each field a `requires` when it works only under a condition, so that the designer can explain it.
2. **Component.** Create `libs/website-blocks/src/lib/blocks/<Name>.astro`. It receives `block` and `context`, contains its complete markup and its own script, and imports no other `.astro` file. Take buttons, fields, cards and carousels from Mosaik.
3. **Texts.** Every visible text is a label of an Intl class; [Texts and translations](translations.md) names the steps.
4. **Registration.** Add the component to `blockComponents.ts`. TypeScript reports a missing entry.
5. **Look.** Add shared rules to `styles/base.css`. A design file contains only what differs in that design.
6. **Icons.** Register a new icon in `setup.ts` under the name that the FLAMOX365 portal uses.
7. **Showcase.** Add invented content and use the block in a template.

The tests render every template in every design and follow every link. They also check that a block stays closed, uses registered icons and defines no custom element.

## Change a block

Stored websites and published files stay readable. Never rename or delete a stored identifier. When a setting gets another meaning, give the definition an `upgrade` that turns the older properties into the current ones; it runs before every validation and also receives properties that are already up to date. A property that an older version did not know receives its initial value by itself.

## Choices without a reload

What a visitor chooses lives in the address, and the server renders it. So a choice can be shared and works without scripts. With scripts the page must neither load again nor move, so `PageRefresher` fetches the address and exchanges only the marked part:

| Attribute           | Put it on                                                                                                                                           |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `data-exchange`     | The part that changes, with the names of its parameters separated by spaces. Its links and its form exchange only this part. Empty: the whole page. |
| `data-steps`        | Also on this part, when the back button should return to the step before, as in the product finder.                                                 |
| `data-shows-lists`  | A block that shows the wish list or the comparison.                                                                                                 |
| `data-shows-choice` | A block that shows the chosen configuration of a product.                                                                                           |

Every page loads `PageRefresher` with its header, so the attributes are enough. Scroll position, focus, open sections and the parameters of other blocks stay. A block that holds state of its own imports `PageRefresher`, listens to `PageRefresher.refreshed` and sets it again. Put `data-exchange` around the smallest part that changes, so that maps, videos and entered values beside it survive.

## Templates and designs

A template in `libs/website-model/src/lib/templates` selects pages, blocks and first texts. A design in `libs/design-model/src/lib/designs` and `libs/website-blocks/src/lib/styles` decides about the look; [Add a design](designs.md) describes it. Neither knows the other, so every combination has to work.
