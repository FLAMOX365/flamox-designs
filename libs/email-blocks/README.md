# @flamox365/email-blocks

How the emails of [FLAMOX365 designs](https://github.com/FLAMOX365/flamox-designs#readme) look: one email per design, drawn as HTML that works in every mail program, and the text part beside it.

The package runs on a server. It sends nothing, loads nothing and knows no organization. Settings, content elements and areas come from [`@flamox365/email-model`](https://github.com/FLAMOX365/flamox-designs/tree/main/libs/email-model#readme).

```ts
import { type IEmailAreaLabels, renderBlockText, renderEmail } from '@flamox365/email-blocks';
import { defaultEmailDesign, findMailImageCids, NO_MAIL_AREAS, type MailBlock } from '@flamox365/email-model';

declare const labels: IEmailAreaLabels;
const blocks: MailBlock[] = [
    { kind: 'HEADING', text: 'Your appointment' },
    { kind: 'FACTS', facts: [{ label: 'Date', value: '12 March, 10:00' }] },
];
const html = renderEmail({
    settings: defaultEmailDesign,
    brandColor: '#8a3b12',
    senderName: 'Ofenhaus Müller',
    hasLogo: true,
    locale: 'en',
    subject: 'Your appointment',
    preheader: 'We look forward to seeing you',
    blocks,
    areas: NO_MAIL_AREAS,
    labels,
    portalUrl: 'https://portal.example.org',
});
const text = blocks.map(renderBlockText).join('\n\n');
const attachments = findMailImageCids(html);
```

- `renderEmail` draws one email. An unknown choice never breaks it; the default one appears instead.
- `renderBlockText` and `renderLineText` write the text part. The design makes no difference there.
- `IEmailAreaLabels` is the wording of the areas. The caller passes it in the language of the email; this package contains no text a recipient reads.
- `hashEmailDesign` identifies a look together with the version of the renderer.

## Rules every design keeps

- The order of the texts never changes, and no text stands on a photo.
- Colors, fonts, corners and spacing come only from the shared look, so an email matches the website with the same choices.
- The second color marks the labels of facts and the end of a gradient. Split and classic also use it where their website does.
- Every text stays readable with every color, in light and dark.
- Pictures travel as attachments with content identifiers. Fonts load from the portal, and an installed font replaces them where a mail program loads none.
- On phones columns stand below each other. The style element stays below the limit of Gmail.

## Add a design

Add it to [`@flamox365/design-model`](https://github.com/FLAMOX365/flamox-designs/tree/main/libs/design-model#readme). The compiler then asks for a file in `src/lib/layouts` and its line in `emailLayouts.ts`. The tests run over all designs.
