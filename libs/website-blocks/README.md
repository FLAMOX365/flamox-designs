# @flamox365/website-blocks

The blocks and designs of [FLAMOX365 websites](https://github.com/FLAMOX365/flamox-website-blocks#readme) for Astro, built with Mosaik elements.

Only the Astro application that serves the websites needs this package. API and designer use `@flamox365/website-model`.

```js
// astro.config.mjs
integrations: [mosaik({ theme: { resolver: '@flamox365/website-blocks/theme' }, setup: '@flamox365/website-blocks/setup' })];
```

```astro
---
import { WebsiteContext, WebsitePage } from '@flamox365/website-blocks';

const context = await WebsiteContext.load({ website, content, routes, visit });
if (!context) return new Response(null, { status: 404 });
---

<WebsitePage {context} origin={Astro.url.origin} />
```

[Set up a website](https://github.com/FLAMOX365/flamox-website-blocks/blob/main/docs/website.md) shows the complete integration.

- Every page is complete without scripts: search, filters, comparison and wish list live in the address.
- A visitor loads one design, at most two fonts and only the Mosaik elements that the page uses.
- Videos and maps of other providers load after a click.
