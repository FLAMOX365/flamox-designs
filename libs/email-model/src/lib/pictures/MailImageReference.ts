/**
 * A picture that an email shows. It travels as an inline attachment, so recipients load nothing from the sender. A `PICTURE` is cut to the size that
 * the design shows.
 *
 * @public
 */
export type MailImageReference =
    | { readonly kind: 'TENANT_LOGO' }
    | { readonly kind: 'PICTURE'; readonly id: string; readonly width: number; readonly height: number }
    | { readonly kind: 'LIGHT_LOGO'; readonly id: string }
    | { readonly kind: 'AWARD'; readonly id: string }
    | { readonly kind: 'PORTRAIT'; readonly userId: number };
