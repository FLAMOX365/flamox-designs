# Document fonts, version 2

Static cuts for documents whose design is sealed with the schema version 2:

- `heading` of every shipped typeface: weight 400 for serifs and 600 for all others, like `headingStyle` in
  `@flamox365/design-model`
- `regular` (420) and `strong` (700) of Nunito, which `documents-v1` does not contain

Source: the `@fontsource-variable/*` packages in the versions pinned in `package.json`.
License: SIL Open Font License 1.1; see LICENSE.

Every cut is split into `latin` and `latin-ext`. They were made like the files in `documents-v1`, because the PDF library
cannot embed variations:

```bash
hb-subset --face-loader=ft nunito-latin-wght-normal.woff2 --unicodes='*' --no-hinting \
    --layout-features=ccmp,kern,liga,locl,mark,mkmk,tnum --variations=wght=600 -o nunito-heading-latin.ttf
```

Issued documents are rendered again from their sealed design. Do not replace these files in place: add a new directory
when a typeface changes.
