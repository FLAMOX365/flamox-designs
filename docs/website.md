# Set up a website

A website is an Astro application with server rendering. It finds out whose website an address belongs to, loads the stored website and its content, and hands both to one component.

## Configuration

Mosaik renders its elements on the server. The website package brings the theme, which follows the colors, fonts and corners of the shown website, and the icons.

```js
// astro.config.mjs
import mosaik from '@pixel-brewery/mosaik-elements-astro/integration';
import { defineConfig } from 'astro/config';

export default defineConfig({
    output: 'server',
    integrations: [mosaik({ theme: { resolver: '@flamox365/website-blocks/theme' }, setup: '@flamox365/website-blocks/setup' })],
});
```

Add the adapter of your host, for example `@astrojs/vercel` or `@astrojs/node`.

## Page

One route serves every page of a website.

```astro
---
// src/pages/[...path].astro
import { WebsiteContext, WebsitePage } from '@flamox365/website-blocks';
import { WebsiteFormat, WebsiteIntl, WebsiteRoutes } from '@flamox365/website-model';

const intl = new WebsiteIntl('de').translate((label) => translator.translate(`website.${label}`));
const website = new WebsiteFormat().parse(await loadPublishedWebsite(Astro.url.hostname));
const routes = new WebsiteRoutes(website, { bookingUrl: 'https://…', enquiryUrl: '/enquiry', references });
const visit = routes.resolve(Astro.url);
const context = visit && (await WebsiteContext.load({ website, content, routes, visit, intl }));
if (!context) return new Response(null, { status: 404 });
---

<WebsitePage {context} origin={Astro.url.origin} />
```

- `WebsiteFormat` checks a stored website completely and adds settings that did not exist when it was saved.
- `WebsiteRoutes` translates between destinations and addresses. Without `bookingUrl` no booking button appears, without `enquiryUrl` no form, without `postcodeUrl` no button for the location. `references` are the records of the organization, for example from `websiteReferences(data)`: with them, a page without anything to show disappears from menus and links and answers with status 404 until there is a record.
- `WebsiteContext.load` returns nothing when a record does not exist or the page is blank. Answer with status 404 then.
- The slot `head` of `WebsitePage` accepts additional elements, for example PNG icons. The package itself draws the icon of the browser tab as SVG: the first letter of the name on the main color. `drawWebsiteIcon` returns the same drawing in any size, so that the application can convert it. Pass it the `name` that the header shows.
- `website.search` and `page.inSearch` decide whether search engines may show the website or a single page. `isInSearch` combines both, for example for a sitemap. The codes `googleVerification` and `bingVerification` appear on the home page.
- A page without its own title or description gets both from its name, its first introduction, the places and the name of the organization. Pages of single records always use the record.
- With an `origin` every page for search engines contains JSON-LD. The optional fields `openingTimes`, `country`, `mapUrl`, `publishedOn` and `updatedOn` of the records make it more complete. A product only appears there with a visible price.
- `image.shareSrc` names a JPEG with 1200 × 630 pixels for shared links, because not every messenger shows WebP.

## Own words

The website itself says a few things, such as the labels of a form. These are the labels of `WebsiteIntl`, English until your application assigns its translations; [Texts and translations](translations.md) shows how. `websiteTextAreas` lists them by area. `IWebsite.texts` replaces single ones for one website: the key is the label, for example `enquiry.send`, the value the own words. Assign them after the translations: `intl.assign(website.texts)`. Placeholders such as `{0}` stand for a value and belong into the own words as well.

Use the same `intl` for messages of your host, for example for an unknown page, so that own words apply there too.

## Content

`content` is your implementation of `IWebsiteContent`. It is the only connection to your data, and it returns only what everybody may see. `StaticWebsiteContent` serves plain data, for example a published snapshot.

`company.name` is the legal name. The header can carry another name for the website (`brandName`) and a logo in two versions, one for light and one for dark areas; without a picture the name appears. `content.image` finds both pictures. Imprint, privacy policy and the information for search engines always use the legal name.

A fact in `company.quickFacts` needs only its `icon` and what the application knows, for example the hours of today. Without `title` the website uses its own words from `WebsiteIntl.quickFacts`, so that an organization can change them.

Without `settings.prices` the package also leaves out every sentence of a product description that names an amount in euros. Texts that the organization writes itself stay as they are.

A block with an empty selection shows every record of its kind, including records added later. Selected records appear in the chosen order. Pass the available records to `WebsiteFormat.emptyBlocks` to learn which sections have nothing to show yet.

Load each page once: requests of several blocks for the same data are worth a small cache per request.

The product list shows 24 products per page, and the address names the page (`seite`). `searchProducts` therefore receives `skip` and `take`: return only this part of the found products, but count all of them in `total` and in the filters. The enquiry form offers a selection of up to 100 products. With more products it offers only the product the visitor comes from, and otherwise asks for the name in the field `model`.

Pass lists complete, whatever their length. Long ones start with their first entries, for example 24 manufacturers, 12 categories or 6 sites, and a button shows the rest. Every entry stays in the page, for search engines and for visitors without JavaScript.

A catalog can offer hundreds of choices, for example colors or door frames, and most of them belong to a few products. `choices` therefore stays empty until the visitor searches or filters. Then it holds at most eight choices, each offered by at least every tenth found product and with 2 to 12 values left. What the visitor chose always stays, so it can be taken back. `StaticWebsiteContent` does this already; an application with its own `searchProducts` has to limit `choices` itself, because the list draws every choice it receives.

## Configurable products

A product with a `configuration` lets visitors choose its values. The address carries the choice of the visitor and the server calculates the price, so a choice can be shared, remembered and sent with an enquiry. `ProductConfigurator` uses only the published choices, net list prices and rules. It never offers a combination that cannot be built: it changes the other values and tells the visitor about it.

Technical values that you do not know are `null`. Blocks leave them out.

## Enquiries

Forms send a normal `POST` request to `enquiryUrl`. The fields `kind`, `page` and `record` tell where the enquiry comes from, `choice` describes the configuration of the product in words. Check every value again, limit the number of requests, and lead the visitor back with status 303:

```ts
`${routes.page(page, record, { [visitParameters.form]: kind, [visitParameters.sent]: '1' })}#${visitParameters.form}`;
```

With scripts the form is sent in the background, and only the form changes. The part behind `#` leads visitors without scripts back to the form.

[`enquiry.ts`](../apps/showcase/src/pages/enquiry.ts) of the showcase contains the complete way back.

## Map of the sites

The blocks `siteFinder` and `siteArea` show the Mosaik map as soon as a site has a `latitude` and `longitude`. The map loads with its page and without asking the visitor. It gets its tiles and labels from `https://tiles.openfreemap.org`, so the privacy policy has to name OpenFreeMap. A website with a content security policy needs these sources:

```text
connect-src https://tiles.openfreemap.org;
img-src blob:;
worker-src 'self' blob:;
```

Without a position there is no map and no request.

## Nearest site

The block `siteFinder` compares postcodes. Without further data it estimates the position of a German postcode from its first two digits and names no distance. Hand an `IPostcodeDirectory` to `StaticWebsiteContent` to measure exactly, for example with the postcodes of [GeoNames](https://www.geonames.org) (CC BY 4.0). The block then shows the distance as the crow flies and links to the `source` of the directory, which such a licence asks for.

With `postcodeUrl` the field gets a button that enters the postcode of the place the visitor is at. The browser asks for permission first. The block sends `POST { "latitude": 52.29, "longitude": 8.92 }` to that address and expects `{ "postcode": "32423" }`, or `null` when nothing belongs to the position. Allow the location with the header `Permissions-Policy: geolocation=(self)`, neither store nor log the position, and mention the button in the privacy notice. Without `postcodeUrl` visitors type their postcode.

## Visits and advertising

The website measures nothing on its own. When a user turned measuring on, the consent window asks the visitor and stores the answer in the browser under `website-consent`.
