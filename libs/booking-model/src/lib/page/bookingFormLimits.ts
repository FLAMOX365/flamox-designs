/**
 * The longest inputs of the form.
 *
 * @public
 */
export const bookingFormLimits = Object.freeze({
    name: 120,
    email: 255,
    phone: 64,
    street: 255,
    streetNumber: 50,
    postalCode: 20,
    city: 255,
    product: 200,
    message: 2_000,
} as const);
