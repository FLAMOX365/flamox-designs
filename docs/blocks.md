# Add a block

A block consists of a definition in the model and one component. Both are closed units.

1. **Definition.** Add the block to `freeBlocks.ts`, `pageBlocks.ts` or `globalBlocks.ts` in `libs/website-model/src/lib/blocks`. Its fields are the only place where a setting is described. Give each field a `requires` when it works only under a condition, so that the designer can explain it.
2. **Component.** Create `libs/website-blocks/src/lib/blocks/<Name>.astro`. It receives `block` and `context`, contains its complete markup and its own script, and imports no other `.astro` file. Take buttons, fields, cards and carousels from Mosaik.
3. **Registration.** Add the component to `blockComponents.ts`. TypeScript reports a missing entry.
4. **Look.** Add shared rules to `styles/base.css`. A design file contains only what differs in that design.
5. **Icons.** Register a new icon in `setup.ts` under the name that the FLAMOX365 portal uses.
6. **Showcase.** Add invented content and use the block in a template.

The tests render every template in every design and follow every link. They also check that a block stays closed, uses registered icons and defines no custom element.

## Templates and designs

A template in `libs/website-model/src/lib/templates` selects pages, blocks and first texts. A design in `libs/website-model/src/lib/theme/designs.ts` and `libs/website-blocks/src/lib/styles` decides about the look. Neither knows the other, so every combination has to work.
