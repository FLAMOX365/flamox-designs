# Document fonts, version 1

Static cuts of the typefaces an organisation can choose for its documents: Archivo, Bricolage Grotesque, DM Sans, Inter,
Manrope, Newsreader, Outfit, Plus Jakarta Sans and Source Serif 4.
Source: the `@fontsource-variable/*` packages in the versions pinned in `package.json`.
License: SIL Open Font License 1.1; see LICENSE.

Every typeface has the cuts `regular`, `strong` and `display` (Newsreader also `italic`), each split into `latin` and
`latin-ext`. They were cut from the variable fonts with `hb-subset`, because the PDF library cannot embed variations.
Characters outside both sets are printed with the fonts in `noto-v1`.

Issued documents are rendered again from their sealed design. Do not replace these files in place: add a new directory
when a typeface changes.
