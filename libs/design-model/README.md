# @flamox365/design-model

The designs that everything shares which customers of an organization see: [website, booking page, emails and PDFs](https://github.com/FLAMOX365/flamox-designs#readme).

The package is plain TypeScript. It knows no framework, loads nothing and contains only English texts.

```ts
import { findDesign, selectableDesigns } from '@flamox365/design-model';

const choices = selectableDesigns().map((design) => ({
    value: design.id,
    name: design.name,
    sketch: design.sketch,
}));
const format = findDesign('split').media.email.picture;
```

- `designs` is the only list of designs. Each entry brings an English name and description, a sketch, a description per medium for assistants and the picture format.
- `fonts` lists the fonts. The folder `fonts` contains their files, `fonts/fonts.css` declares all of them. `fontFaces` writes the rules of a single font.
- `designLookShape` holds the ten properties every medium shares: design, both colors, both fonts, corners, spacing, light or dark, ground and heading color. `cornerOptions`, `spacingOptions`, `appearanceOptions`, `groundOptions` and `headingColorOptions` list the choices with their values.
- `createDesignColors` turns a look into readable colors for light and dark. Every medium uses it, so the same choices look the same everywhere.
- `defaultDesign`, `defaultFont` and `defaultDesignLook` apply where nothing was chosen.

An application translates names by identifier, for example under `loc.design.designs.<id>.name`, and shows the English text of the package until it has a translation.

`IntlCollection` is the base of the labels of every medium, `formatLabel` fills values into a label. [Texts and translations](https://github.com/FLAMOX365/flamox-designs/blob/main/docs/translations.md) shows their use.

Use identifiers from this directory instead of writing them into an application. A new design then arrives with an update of the packages.
