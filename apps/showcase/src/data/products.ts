// #region Imports

import type { IProduct, IProductConfiguration } from '@flamox365/website-model';

// #endregion

interface IProductSource extends Omit<IProduct, 'image' | 'configuration' | 'advice' | 'questions' | 'similarIds' | 'documents' | 'isNew' | 'exhibitedUntil'> {
    readonly colors: readonly (readonly [name: string, value: string])[];
    readonly isNew?: boolean;
}

/** "Big Buck Bunny" by the Blender Foundation, published under Creative Commons Attribution 3.0. */
export const sampleVideoUrl = 'https://www.youtube.com/watch?v=aqz-KE-bpKQ';

/** Every product image is a drawing of 900 by 1000 pixels. */
function productImage(product: string, name: string, color = '') {
    const file = [product, color.toLowerCase().replaceAll(' ', '-')].filter(Boolean).join('-');
    return { src: `/products/${file}.svg`, alt: color ? `${name} in ${color}` : name, width: 900, height: 1000 };
}

const sources: readonly IProductSource[] = [
    {
        id: 'alva',
        name: 'Alva 5',
        manufacturer: 'Northember',
        categoryId: 'wood-stove',
        categoryName: 'Wood stove',
        description: 'Slim round stove that fits into small living rooms too.',
        powerKw: 5,
        width: 49,
        height: 112,
        depth: 45,
        flue: '150 mm',
        efficiency: 82,
        energyLabel: 'A+',
        glass: 'One side',
        series: 'Alva',
        brand: 'Northfire Group',
        minimumPowerKw: 2.5,
        maximumPowerKw: 6.5,
        weightKg: 118,
        firebox: 'Firebrick',
        features: ['Log compartment', 'Independent of room air'],
        usesExteriorAir: true,
        price: 3290,
        priceNote: 'Price of December 2026, including delivery to the kerb',
        siteIds: ['sampletown', 'lakeside'],
        exhibits: [
            { siteId: 'sampletown', version: 'Black', checkedOn: '3 December 2026' },
            { siteId: 'lakeside', version: 'Sand' },
        ],
        colors: [
            ['Black', '#2f2d2c'],
            ['Grey', '#7d7a76'],
            ['Sand', '#d8d3cb'],
        ],
    },
    {
        id: 'kubo',
        name: 'Kubo Stone',
        manufacturer: 'Stoneheart',
        categoryId: 'storage-stove',
        categoryName: 'Storage stove',
        description: 'Stores the heat in stone and gives it off into the night.',
        powerKw: 7,
        width: 58,
        height: 148,
        depth: 52,
        flue: '150 mm',
        efficiency: 85,
        energyLabel: 'A+',
        glass: 'One side',
        features: ['Heat storage', 'Log compartment', 'Independent of room air'],
        storesHeat: true,
        usesExteriorAir: true,
        price: 6840,
        siteIds: ['sampletown'],
        colors: [
            ['Soapstone', '#8b857d'],
            ['Limestone', '#c9bda9'],
            ['Basalt', '#4b4947'],
        ],
    },
    {
        id: 'linea',
        name: 'Linea Panorama',
        manufacturer: 'Lohmark',
        categoryId: 'wood-stove',
        categoryName: 'Wood stove',
        description: 'A wide fire that shapes the whole room.',
        powerKw: 8,
        width: 120,
        height: 86,
        depth: 48,
        flue: '180 mm',
        efficiency: 80,
        energyLabel: 'A',
        glass: 'Three sides',
        showsLargeFire: true,
        features: ['Log compartment'],
        price: 7450,
        siteIds: ['sampletown', 'hillhome'],
        colors: [
            ['Black', '#2f2d2c'],
            ['Bronze', '#6b4a34'],
        ],
    },
    {
        id: 'tore',
        name: 'Tore Tall',
        manufacturer: 'Northember',
        categoryId: 'wood-stove',
        categoryName: 'Wood stove',
        description: 'Turns with you when you move from the sofa to the table.',
        powerKw: 6,
        width: 47,
        height: 162,
        depth: 47,
        flue: '150 mm',
        efficiency: 83,
        energyLabel: 'A+',
        glass: 'One side',
        features: ['Rotating', 'Heat storage', 'Independent of room air'],
        storesHeat: true,
        usesExteriorAir: true,
        price: 4980,
        siteIds: ['hillhome'],
        colors: [
            ['Grey', '#7d7a76'],
            ['Black', '#2f2d2c'],
        ],
        isNew: true,
    },
    {
        id: 'pelia',
        name: 'Pelia Comfort',
        manufacturer: 'Brandvik',
        categoryId: 'pellet-stove',
        categoryName: 'Pellet stove',
        heatsWithPellets: true,
        description: 'Heats on a schedule and starts from your phone.',
        powerKw: 8,
        width: 54,
        height: 108,
        depth: 56,
        flue: '80 mm',
        efficiency: 91,
        energyLabel: 'A++',
        glass: 'One side',
        features: ['App control', 'Independent of room air'],
        usesExteriorAir: true,
        price: 5120,
        siteIds: ['sampletown', 'lakeside'],
        colors: [
            ['White', '#d9d6d1'],
            ['Black', '#2f2d2c'],
            ['Red', '#8d1f1c'],
        ],
        isNew: true,
    },
    {
        id: 'casa',
        name: 'Casa 68',
        manufacturer: 'Lohmark',
        categoryId: 'fireplace',
        categoryName: 'Fireplace',
        description: 'Built-in fireplace, planned on your floor plan.',
        powerKw: 9,
        width: 138,
        height: 120,
        depth: 60,
        flue: '200 mm',
        efficiency: 81,
        energyLabel: 'A',
        glass: 'Two sides',
        showsLargeFire: true,
        features: ['Heat storage'],
        storesHeat: true,
        price: null,
        siteIds: ['sampletown'],
        colors: [
            ['Light plaster', '#cfc7bb'],
            ['Natural stone', '#8b857d'],
        ],
    },
    {
        id: 'enna',
        name: 'Enna 4',
        manufacturer: 'Brandvik',
        categoryId: 'wood-stove',
        categoryName: 'Wood stove',
        description: 'Small stove on feet, strong enough for well-insulated rooms.',
        powerKw: 4,
        width: 46,
        height: 96,
        depth: 40,
        flue: '150 mm',
        efficiency: 81,
        energyLabel: 'A',
        glass: 'One side',
        features: ['Independent of room air'],
        usesExteriorAir: true,
        price: 2190,
        siteIds: ['lakeside'],
        colors: [
            ['Green', '#3e4d41'],
            ['Black', '#2f2d2c'],
        ],
    },
    {
        id: 'mora',
        name: 'Mora Log',
        manufacturer: 'Stoneheart',
        categoryId: 'wood-stove',
        categoryName: 'Wood stove',
        description: 'Solid shape with a stone top and plenty of room for logs.',
        powerKw: 6,
        width: 55,
        height: 124,
        depth: 46,
        flue: '150 mm',
        efficiency: 80,
        energyLabel: 'A',
        glass: 'One side',
        features: ['Log compartment', 'Heat storage'],
        storesHeat: true,
        price: 3870,
        siteIds: ['hillhome', 'lakeside'],
        colors: [
            ['Rust', '#7a4327'],
            ['Black', '#2f2d2c'],
        ],
    },
    {
        id: 'duo',
        name: 'Duo 8',
        manufacturer: 'Valley Stoveworks',
        categoryId: 'combined-stove',
        categoryName: 'Combined stove',
        description: 'Heats with logs or pellets, whichever suits you.',
        powerKw: 8,
        width: 60,
        height: 118,
        depth: 58,
        flue: '130 mm',
        efficiency: 90,
        energyLabel: 'A+',
        glass: 'One side',
        features: ['Independent of room air', 'Heat storage'],
        storesHeat: true,
        usesExteriorAir: true,
        price: 7980,
        siteIds: ['sampletown'],
        colors: [
            ['White', '#d8d3cb'],
            ['Black', '#2f2d2c'],
        ],
    },
    {
        id: 'lumo',
        name: 'Lumo E',
        manufacturer: 'Brandvik',
        categoryId: 'electric-fireplace',
        categoryName: 'Electric fireplace',
        description: 'Flames at the push of a button, without any chimney.',
        powerKw: 2,
        width: 52,
        height: 102,
        depth: 36,
        flue: 'Not needed',
        efficiency: 99,
        energyLabel: 'B',
        glass: 'One side',
        features: ['No chimney'],
        price: 1890,
        siteIds: ['lakeside', 'hillhome'],
        colors: [
            ['Black', '#2f2d2c'],
            ['Grey', '#7d7a76'],
        ],
    },
];

/** Net prices, so that every sum including tax is a whole amount. */
const net = (amount: number) => Math.round((amount / 1.19) * 100) / 100;

function configuration({ id, name, price, colors }: IProductSource): IProductConfiguration {
    const keys = colors.map(([color]) => color.toLowerCase());
    return {
        vatRatePercent: 19,
        base: [{ key: 'color', label: 'Colour', values: colors.map(([label, color], index) => ({ key: keys[index] ?? label, label, color, surcharge: 0 })) }],
        options: [
            {
                key: 'equipment',
                label: 'Equipment',
                values: [
                    { key: 'none', label: 'None', surcharge: 0 },
                    { key: 'turntable', label: 'Turntable', surcharge: net(390) },
                    { key: 'floor-plate', label: 'Glass floor plate', surcharge: net(240) },
                    { key: 'outside-air', label: 'Connection for outside air', surcharge: net(160) },
                ],
            },
        ],
        basePrices: [{ matches: {}, price: net(price ?? 0) }],
        // The last color shows how a combination that does not exist is adapted.
        rules: [
            {
                base: { color: keys.slice(-1) },
                options: {},
                all: [{ choice: 'equipment', values: ['none', 'turntable', 'outside-air'] }],
                any: [],
                surcharge: null,
            },
        ],
        combinations: null,
        images: colors.map(([color], index) => ({ matches: { color: keys[index] ?? color }, image: productImage(id, name, color) })),
    };
}

/** The three products of the same category whose power is closest. */
function similarTo({ id, categoryId, powerKw }: IProductSource): string[] {
    const distance = (product: IProductSource): number => Math.abs((product.powerKw ?? 0) - (powerKw ?? 0));
    return sources
        .filter((product) => product.id !== id && product.categoryId === categoryId)
        .sort((left, right) => distance(left) - distance(right))
        .slice(0, 3)
        .map((product) => product.id);
}

/** Invented products of invented manufacturers. */
export const products: readonly IProduct[] = sources.map(({ colors, ...product }) => ({
    ...product,
    isNew: product.isNew ?? false,
    ...(product.id === 'alva' && { videoUrl: sampleVideoUrl }),
    image: productImage(product.id, product.name),
    advice: '',
    questions: [],
    similarIds: similarTo({ ...product, colors }),
    configuration: configuration({ ...product, colors }),
    documents: [
        { name: 'Operating instructions', url: '#operating-instructions', size: 'PDF, 2.4 MB', type: 'Operating instructions' },
        { name: 'Dimensional drawing', url: '#dimensional-drawing', size: 'PDF, 0.8 MB' },
        { name: 'Declaration of performance', url: '#declaration-of-performance', size: 'PDF, 0.3 MB' },
    ],
    dataSheetUrl: '#data-sheet',
    exhibitedUntil: '30 April 2027',
}));
