# The designer

The designer edits the website as plain data and shows the real website in a frame. It needs only `@flamox365/website-model`, never a block component, so it can be written in any framework.

## Form

`blockDefinitions` describes every block: name, purpose, icon, where it may stand, and its fields. Each field has a `kind` that selects the control, a `label` and an optional `hint`. The options of a choice can carry a `description`; show it inside the option. Hide a field while the setting it `requires` has another value: `availability` then returns no `reason`.

A field of the kind `recordImages` holds own pictures for records of the organization, for example for its locations: the key is the identifier of the record, the value the one of the picture. Offer them only for the records that the field named in `picked` selects, or for all when nothing is selected. The header keeps the two versions of the logo in ordinary picture fields, so a designer has to look for pictures in `globals` as well as in the pages.

A table has its columns in a `TableColumnsField` and its rows in a `TableRowsField`; both are collections, and each names the other one. A column keeps its identifier, so its texts stay with it when it gets another name or another place. Add one with `createColumn`, which returns nothing once every column is in use, and show only the texts of the existing columns in a row. The schema refuses a column that appears twice.

`imagePlaceSize` tells how large a picture appears at its place in a design, on a desktop and on a phone. Use it to let somebody cut a picture to the shape the design shows.

The order of `IWebsite.pages` is the order of the menu, and the order of the chosen filters is their order on the page. New pages belong to the end.

| Method                               | Purpose                                                                            |
| ------------------------------------ | ---------------------------------------------------------------------------------- |
| `definition.createProperties(…)`     | The settings of a new block                                                        |
| `field.availability(…)`              | Whether a setting has an effect right now, and the reason to show when it has none |
| `definition.emptyReason(…)`          | Why a block does not appear yet                                                    |
| `new WebsiteFormat().emptyBlocks(…)` | Everything that is still empty, for example to warn before publishing              |
| `template.create(…)`                 | A complete new website                                                             |

`pageDefinitions` contains every standard page. Users arrange blocks freely on the home page and on their own pages. On all other pages they turn sections on and off.

## Preview

The website renders the current draft with `editing: { parentOrigin }`. Blocks then carry their identifier and empty blocks explain what is missing. Published pages contain neither. The product list also shows filters that have no values yet, so their order and rows can be arranged at any time.

Both sides exchange messages with `postMessage`. Read them with `parsePreviewMessage` and check source and origin first.

| Message                  | Direction          | Purpose                                                                                                                            |
| ------------------------ | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| `website-preview:ready`  | Website → designer | The page is complete                                                                                                               |
| `website-preview:select` | Website → designer | The user clicked a block                                                                                                           |
| `website-preview:mark`   | Designer → website | Highlights a block and scrolls to it on request, even when its page is still loading                                               |
| `website-preview:load`   | Designer → website | Shows an address with the current draft. The same page keeps its scroll position, another one starts at its top                    |
| `website-preview:search` | Website → designer | Title, description and picture of the page for search engines and shared links, and as `suggestion` what applies without own words |
| `website-preview:names`  | Designer → website | The name of every kind of block in the language of the user                                                                        |

The frame around a block shows its name. Answer every `ready` with `names`, for example `{ projects: 'Kundenprojekte' }`; without them the English names appear.

Offer the labels of `websiteTextAreas` for editing and store the own words in `IWebsite.texts`; the labels of a translated `WebsiteIntl` are the usual words to show beside them. `isBlankPage` tells whether a page is hidden because it has nothing to show yet.

Inside the frame, a link to another website, a phone number or a mailbox does nothing, so the designer always shows only this website. Leave `allow-popups` out of the `sandbox` of the frame to keep new windows closed as well.

The page `/designer` of the showcase is a small working example.
