/**
 * Images that a new website starts with. They show no real products and are free to use.
 *
 * @public
 */
export const starterImages = Object.freeze([
    { id: 'starter:evening', name: 'Evening by the stove' },
    { id: 'starter:reading', name: 'Reading evening by the stove' },
    { id: 'starter:day', name: 'Bright living room' },
    { id: 'starter:loft', name: 'Loft with panoramic fire' },
    { id: 'starter:dark-stone', name: 'Fireplace in dark stone' },
    { id: 'starter:country-house', name: 'Fireplace in a country house' },
    { id: 'starter:new-building', name: 'New build by day' },
    { id: 'starter:exhibition', name: 'Showroom with stoves' },
    { id: 'starter:flame', name: 'Fire up close' },
    { id: 'starter:wood', name: 'Stacked wood' },
    { id: 'starter:plan', name: 'Floor plan' },
    { id: 'starter:building', name: 'Shop in the evening' },
] as const);

/**
 * The identifier of a starter image.
 *
 * @public
 */
export type StarterImageId = (typeof starterImages)[number]['id'];
