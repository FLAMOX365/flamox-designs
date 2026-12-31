# FLAMOX365 designs

**One look for websites, booking pages, emails and PDFs of stove and fireplace builders.**

A user picks a design and chooses colors, fonts, ground, corners and spacing. The same choice gives the same look in every medium, and every medium can still be designed on its own. Designs, options, fonts and color rules exist once, in `design-model`; every medium draws them with its own technology.

[![Release](https://github.com/FLAMOX365/flamox-designs/actions/workflows/release.yml/badge.svg)](https://github.com/FLAMOX365/flamox-designs/actions/workflows/release.yml)
![Node.js 22.23+](https://img.shields.io/badge/Node.js-22.23%2B-417E38?style=flat-square)
![Astro 7](https://img.shields.io/badge/Astro-7-BC52EE?style=flat-square)
[![MIT license](https://img.shields.io/badge/license-MIT-E87939?style=flat-square)](LICENSE)

## Packages

Every medium has two packages. The model describes what can be chosen and checks it; it is pure TypeScript for servers and browsers. The blocks draw the result.

| Package                                                        | Purpose                                                                                          | Used by                      |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------- |
| [`@flamox365/design-model`](libs/design-model/README.md)       | Designs with sketches, options, fonts and color rules of every medium. Pure TypeScript.          | All other packages, all apps |
| [`@flamox365/website-model`](libs/website-model/README.md)     | What a website consists of: blocks with their settings, pages, templates, addresses, validation. | API, designer and website    |
| [`@flamox365/website-blocks`](libs/website-blocks/README.md)   | How a website looks: one Astro component per block, built with Mosaik elements.                  | Only the Astro website       |
| [`@flamox365/booking-model`](libs/booking-model/README.md)     | Settings and contract of the booking pages.                                                      | API and portal               |
| [`@flamox365/booking-blocks`](libs/booking-blocks/README.md)   | The booking pages as Angular components, built with Mosaik.                                      | Only the portal              |
| [`@flamox365/email-model`](libs/email-model/README.md)         | Settings and areas of an email.                                                                  | API                          |
| [`@flamox365/email-blocks`](libs/email-blocks/README.md)       | Renders an email as HTML for email programs.                                                     | Only the API                 |
| [`@flamox365/document-model`](libs/document-model/README.md)   | Settings and content of a business document.                                                     | API                          |
| [`@flamox365/document-blocks`](libs/document-blocks/README.md) | Draws a document as PDF/A.                                                                       | Only the API                 |

All packages share one version. They know neither an API nor an organization: the application that uses them provides the content. Every text is English; an application assigns its translations. [Texts and translations](docs/translations.md) shows how.

[Add a design](docs/designs.md) shows how a new design reaches every medium, and [Build and check a new design](docs/design-checklist.md) is the checklist for people and AI assistants.

## Install

The packages are published to **GitHub Packages**. GitHub requires a token even for public npm packages. For Yarn 4, add both scopes to `.yarnrc.yml`:

```yaml
npmScopes:
    flamox365:
        npmRegistryServer: 'https://npm.pkg.github.com'
        npmAlwaysAuth: true
        npmAuthToken: '${NODE_AUTH_TOKEN}'
    pixel-brewery:
        npmRegistryServer: 'https://npm.pkg.github.com'
        npmAlwaysAuth: true
        npmAuthToken: '${NODE_AUTH_TOKEN}'
```

Set `NODE_AUTH_TOKEN` to a GitHub personal access token (classic) with `read:packages`, then install what you need:

```sh
yarn add @flamox365/website-blocks @flamox365/website-model @pixel-brewery/mosaik-elements-astro astro
```

[Set up a website](docs/website.md) shows the complete integration, [the designer](docs/designer.md) explains the preview. The readme of every other package shows its use.

## Try it

Use Node.js 22.23 or newer and the token from above.

```sh
corepack enable
yarn install
yarn showcase
```

The showcase at `http://localhost:4700` combines every template with every design and contains a small designer. Company, people, products and reviews are invented.

`yarn verify` formats the code and runs every check that CI runs.

## Releases

Every merge into `main` publishes a patch release of all packages after the checks pass. A merge that only changes `docs`, `.github` or a Markdown file in the root publishes nothing. Versions come from Git tags; the version in the source manifests is only a placeholder. Run the _Release website packages_ workflow by hand for a minor or major release.

## License

[MIT](LICENSE)
