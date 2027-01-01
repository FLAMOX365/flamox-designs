# @flamox365/website-model

What a [FLAMOX365 website](https://github.com/FLAMOX365/flamox-designs#readme) consists of: blocks with their settings, pages, templates, designs and addresses.

The package is plain TypeScript with [Zod](https://zod.dev) as its only dependency. API, designer and website share it, so all three follow the same rules. It loads nothing and knows no framework.

```ts
import { WebsiteFormat, websiteTemplates } from '@flamox365/website-model';

const [template] = websiteTemplates;
const website = template.create({});

const format = new WebsiteFormat();
const checked = format.parse(JSON.parse(stored));
const gaps = format.emptyBlocks(checked);
```

- `WebsiteFormat` reads and checks stored websites. `schema` is a complete Zod schema for a request body.
- `blockDefinitions`, `pageDefinitions`, `designs`, `fonts` and `websiteTemplates` are everything a designer offers.
- `WebsiteRoutes` translates between destinations and addresses. A destination is a page, a record, a way to get in touch or an address of its own. `WebAddress` checks such an address, so a link never runs a script.
- `WebsiteTheme` turns the chosen look into style sheet variables and adjusts colors until every text is readable.
- `WebsiteIntl` holds every text the website says on its own, in English. The application [assigns its translations](https://github.com/FLAMOX365/flamox-designs/blob/main/docs/translations.md).
- `IWebsiteContent` is the interface through which a website receives its content.

[The designer](https://github.com/FLAMOX365/flamox-designs/blob/main/docs/designer.md) explains forms and preview.
