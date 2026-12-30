/**
 * The kinds of documents as far as their design is concerned.
 *
 * @public
 */
export const documentDesignKinds = Object.freeze([
    'OFFER',
    'ORDER_CONFIRMATION',
    'INVOICE',
    'CREDIT_NOTE',
    'REMINDER',
    'REPORT',
    'COMMISSION_STATEMENT',
    'TERMS',
] as const);

/**
 * A kind of document as far as its design is concerned.
 *
 * @public
 */
export type DocumentDesignKind = (typeof documentDesignKinds)[number];
