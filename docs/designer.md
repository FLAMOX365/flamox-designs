# The designer

The designer edits the website as plain data and shows the real website in a frame. It needs only `@flamox365/website-model`, never a block component, so it can be written in any framework.

## Form

`blockDefinitions` describes every block: name, purpose, icon, where it may stand, and its fields. Each field has a `kind` that selects the control, a `label` and an optional `hint`. The options of a choice can carry a `description`; show it inside the option. Hide a field while the setting it `requires` has another value: `availability` then returns no `reason`.

| Method                               | Purpose                                                                            |
| ------------------------------------ | ---------------------------------------------------------------------------------- |
| `definition.createProperties(…)`     | The settings of a new block                                                        |
| `field.availability(…)`              | Whether a setting has an effect right now, and the reason to show when it has none |
| `definition.emptyReason(…)`          | Why a block does not appear yet                                                    |
| `new WebsiteFormat().emptyBlocks(…)` | Everything that is still empty, for example to warn before publishing              |
| `template.create(…)`                 | A complete new website                                                             |

`pageDefinitions` contains every standard page. Users arrange blocks freely on the home page and on their own pages. On all other pages they turn sections on and off.

## Preview

The website renders the current draft with `editing: { parentOrigin }`. Blocks then carry their identifier and empty blocks explain what is missing. Published pages contain neither.

Both sides exchange messages with `postMessage`. Read them with `parsePreviewMessage` and check source and origin first.

| Message                  | Direction          | Purpose                                                                                                                            |
| ------------------------ | ------------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| `website-preview:ready`  | Website → designer | The page is complete                                                                                                               |
| `website-preview:select` | Website → designer | The user clicked a block                                                                                                           |
| `website-preview:mark`   | Designer → website | Highlights a block and scrolls to it on request                                                                                    |
| `website-preview:load`   | Designer → website | Shows an address with the current draft and keeps the scroll position                                                              |
| `website-preview:search` | Website → designer | Title, description and picture of the page for search engines and shared links, and as `suggestion` what applies without own words |
| `website-preview:names`  | Designer → website | The name of every kind of block in the language of the user                                                                        |

The frame around a block shows its name. Answer every `ready` with `names`, for example `{ projects: 'Kundenprojekte' }`; without them the English names appear.

Offer the labels of `websiteTextAreas` for editing and store the own words in `IWebsite.texts`; the labels of a translated `WebsiteIntl` are the usual words to show beside them. `isBlankPage` tells whether a page is hidden because it has nothing to show yet.

Inside the frame, a link to another website, a phone number or a mailbox does nothing, so the designer always shows only this website. Leave `allow-popups` out of the `sandbox` of the frame to keep new windows closed as well.

The page `/designer` of the showcase is a small working example.
