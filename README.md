# FLAMOX365 website blocks

**Websites for stove and fireplace builders, made of finished blocks.**

A user picks a template and a design, arranges blocks and chooses colors, fonts, corners and spacing. The result is a fast website that an Astro server renders. The same blocks appear in the designer and on the published website, so nothing is maintained twice.

[![Release](https://github.com/FLAMOX365/flamox-website-blocks/actions/workflows/release.yml/badge.svg)](https://github.com/FLAMOX365/flamox-website-blocks/actions/workflows/release.yml)
![Node.js 22.23+](https://img.shields.io/badge/Node.js-22.23%2B-417E38?style=flat-square)
![Astro 7](https://img.shields.io/badge/Astro-7-BC52EE?style=flat-square)
[![MIT license](https://img.shields.io/badge/license-MIT-E87939?style=flat-square)](LICENSE)

## Packages

| Package                                                      | Purpose                                                                                                                            | Used by                   |
| ------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| [`@flamox365/website-model`](libs/website-model/README.md)   | What a website consists of: blocks with their settings, pages, templates, designs, addresses, validation. Pure TypeScript.         | API, designer and website |
| [`@flamox365/website-blocks`](libs/website-blocks/README.md) | How a website looks: one Astro component per block, seven designs, built with [Mosaik](https://github.com/pixel-brewery) elements. | Only the Astro website    |

Both packages always share one version. The packages know neither an API nor an organization. The website that uses them provides the content through one interface.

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

[Set up a website](docs/website.md) shows the complete integration, [the designer](docs/designer.md) explains the preview.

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

Every merge into `main` publishes a patch release of both packages after the checks pass on Linux, macOS and Windows. Versions come from Git tags; the version in the source manifests is only a placeholder. Run the _Release website packages_ workflow by hand for a minor or major release.

## License

[MIT](LICENSE)
