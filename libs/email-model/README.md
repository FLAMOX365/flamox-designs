# @flamox365/email-model

What the emails of [FLAMOX365 designs](https://github.com/FLAMOX365/flamox-designs#readme) consist of: settings, content elements, areas and pictures.

The package is plain TypeScript with [Zod](https://zod.dev). It knows no framework, loads nothing and draws nothing, so an editor in the browser and an API follow the same rules. [`@flamox365/email-blocks`](https://github.com/FLAMOX365/flamox-designs/tree/main/libs/email-blocks#readme) turns the parts into a finished email.

```ts
import { defaultEmailDesign, emailDesignSettingsSchema, normalizeEmailDesign } from '@flamox365/email-model';

const settings = emailDesignSettingsSchema.parse({ ...defaultEmailDesign, appearance: 'system' });
const stored = normalizeEmailDesign(settings);
```

- `emailDesignSettingsSchema` checks the look of all emails of a sender. It is a complete Zod schema for a request body. Design, colors, fonts, corners, spacing, appearance, ground and heading color are the look every medium shares; they come from [`@flamox365/design-model`](https://github.com/FLAMOX365/flamox-designs/tree/main/libs/design-model#readme) with all their choices.
- `defaultEmailDesign` applies where nothing was chosen.
- `readEmailDesign` reads stored settings of another version of the package. A setting it cannot read gets its default, and the result names it.
- `normalizeEmailDesign` brings settings into the form in which they are stored.
- `emailSurfaces` are the looks of surfaces in the main color, which only an email offers.
- `MailBlock` is one finished element of a message, `IMailAreas` contains the areas below it, `NO_MAIL_AREAS` is an email without any.
- `toMailImageCid`, `parseMailImageCid` and `findMailImageCids` translate between a picture and its content identifier in an email.
