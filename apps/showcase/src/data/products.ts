// #region Imports

import type { IProduct, IProductConfiguration } from '@flamox365/website-model';

// #endregion

interface IProductSource extends Omit<IProduct, 'image' | 'configuration' | 'advice' | 'questions' | 'similarIds' | 'documents' | 'isNew' | 'exhibitedUntil'> {
    readonly colors: readonly (readonly [name: string, value: string])[];
    readonly isNew?: boolean;
}

const fileNames: Readonly<Record<string, string>> = { ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss', ' ': '-' };

/** "Big Buck Bunny" by the Blender Foundation, published under Creative Commons Attribution 3.0. */
export const sampleVideoUrl = 'https://www.youtube.com/watch?v=aqz-KE-bpKQ';

/** Every product image is a drawing of 900 by 1000 pixels. */
function productImage(product: string, name: string, color = '') {
    const file = [product, color.toLocaleLowerCase('de').replaceAll(/[äöüß ]/gu, (letter) => fileNames[letter] ?? letter)].filter(Boolean).join('-');
    return { src: `/products/${file}.svg`, alt: color ? `${name} in ${color}` : name, width: 900, height: 1000 };
}

const sources: readonly IProductSource[] = [
    {
        id: 'alva',
        name: 'Alva 5',
        manufacturer: 'Nordglut',
        categoryId: 'kaminofen',
        categoryName: 'Kaminofen',
        description: 'Schmaler Rundofen, der auch in kleine Wohnzimmer passt.',
        powerKw: 5,
        width: 49,
        height: 112,
        depth: 45,
        flue: '150 mm',
        efficiency: 82,
        energyLabel: 'A+',
        glass: 'Eine Seite',
        series: 'Alva',
        brand: 'Nordfeuer-Gruppe',
        minimumPowerKw: 2.5,
        maximumPowerKw: 6.5,
        weightKg: 118,
        firebox: 'Schamotte',
        features: ['Holzfach', 'Raumluftunabhängig'],
        usesExteriorAir: true,
        price: 3290,
        priceNote: 'Preis vom Dezember 2026, mit Lieferung bis an die Bordsteinkante',
        siteIds: ['musterstadt', 'seedorf'],
        exhibits: [
            { siteId: 'musterstadt', version: 'Schwarz', checkedOn: '3. Dezember 2026' },
            { siteId: 'seedorf', version: 'Sand' },
        ],
        colors: [
            ['Schwarz', '#2f2d2c'],
            ['Grau', '#7d7a76'],
            ['Sand', '#d8d3cb'],
        ],
    },
    {
        id: 'kubo',
        name: 'Kubo Stein',
        manufacturer: 'Steinherz',
        categoryId: 'speicherofen',
        categoryName: 'Speicherofen',
        description: 'Speichert die Wärme im Stein und gibt sie bis in die Nacht ab.',
        powerKw: 7,
        width: 58,
        height: 148,
        depth: 52,
        flue: '150 mm',
        efficiency: 85,
        energyLabel: 'A+',
        glass: 'Eine Seite',
        features: ['Wärmespeicher', 'Holzfach', 'Raumluftunabhängig'],
        usesExteriorAir: true,
        price: 6840,
        siteIds: ['musterstadt'],
        colors: [
            ['Speckstein', '#8b857d'],
            ['Kalkstein', '#c9bda9'],
            ['Basalt', '#4b4947'],
        ],
    },
    {
        id: 'linea',
        name: 'Linea Panorama',
        manufacturer: 'Lohmark',
        categoryId: 'kaminofen',
        categoryName: 'Kaminofen',
        description: 'Breites Feuer, das den ganzen Raum bestimmt.',
        powerKw: 8,
        width: 120,
        height: 86,
        depth: 48,
        flue: '180 mm',
        efficiency: 80,
        energyLabel: 'A',
        glass: 'Drei Seiten',
        features: ['Holzfach'],
        price: 7450,
        siteIds: ['musterstadt', 'bergheim'],
        colors: [
            ['Schwarz', '#2f2d2c'],
            ['Bronze', '#6b4a34'],
        ],
    },
    {
        id: 'tore',
        name: 'Tore Hoch',
        manufacturer: 'Nordglut',
        categoryId: 'kaminofen',
        categoryName: 'Kaminofen',
        description: 'Dreht sich mit, wenn du vom Sofa an den Esstisch wechselst.',
        powerKw: 6,
        width: 47,
        height: 162,
        depth: 47,
        flue: '150 mm',
        efficiency: 83,
        energyLabel: 'A+',
        glass: 'Eine Seite',
        features: ['Drehbar', 'Wärmespeicher', 'Raumluftunabhängig'],
        usesExteriorAir: true,
        price: 4980,
        siteIds: ['bergheim'],
        colors: [
            ['Grau', '#7d7a76'],
            ['Schwarz', '#2f2d2c'],
        ],
        isNew: true,
    },
    {
        id: 'pelia',
        name: 'Pelia Komfort',
        manufacturer: 'Brandvik',
        categoryId: 'pelletofen',
        categoryName: 'Pelletofen',
        heatsWithPellets: true,
        description: 'Heizt nach Zeitplan und lässt sich mit dem Handy starten.',
        powerKw: 8,
        width: 54,
        height: 108,
        depth: 56,
        flue: '80 mm',
        efficiency: 91,
        energyLabel: 'A++',
        glass: 'Eine Seite',
        features: ['App-Steuerung', 'Raumluftunabhängig'],
        usesExteriorAir: true,
        price: 5120,
        siteIds: ['musterstadt', 'seedorf'],
        colors: [
            ['Weiß', '#d9d6d1'],
            ['Schwarz', '#2f2d2c'],
            ['Rot', '#8d1f1c'],
        ],
        isNew: true,
    },
    {
        id: 'casa',
        name: 'Casa 68',
        manufacturer: 'Lohmark',
        categoryId: 'heizkamin',
        categoryName: 'Heizkamin',
        description: 'Eingebauter Kamin, geplant nach deinem Grundriss.',
        powerKw: 9,
        width: 138,
        height: 120,
        depth: 60,
        flue: '200 mm',
        efficiency: 81,
        energyLabel: 'A',
        glass: 'Zwei Seiten',
        features: ['Wärmespeicher'],
        price: null,
        siteIds: ['musterstadt'],
        colors: [
            ['Putz hell', '#cfc7bb'],
            ['Naturstein', '#8b857d'],
        ],
    },
    {
        id: 'enna',
        name: 'Enna 4',
        manufacturer: 'Brandvik',
        categoryId: 'kaminofen',
        categoryName: 'Kaminofen',
        description: 'Kleiner Ofen auf Füßen, stark genug für gut gedämmte Räume.',
        powerKw: 4,
        width: 46,
        height: 96,
        depth: 40,
        flue: '150 mm',
        efficiency: 81,
        energyLabel: 'A',
        glass: 'Eine Seite',
        features: ['Raumluftunabhängig'],
        usesExteriorAir: true,
        price: 2190,
        siteIds: ['seedorf'],
        colors: [
            ['Grün', '#3e4d41'],
            ['Schwarz', '#2f2d2c'],
        ],
    },
    {
        id: 'mora',
        name: 'Mora Holzfach',
        manufacturer: 'Steinherz',
        categoryId: 'kaminofen',
        categoryName: 'Kaminofen',
        description: 'Kräftige Form mit Steinplatte und viel Platz für Scheite.',
        powerKw: 6,
        width: 55,
        height: 124,
        depth: 46,
        flue: '150 mm',
        efficiency: 80,
        energyLabel: 'A',
        glass: 'Eine Seite',
        features: ['Holzfach', 'Wärmespeicher'],
        price: 3870,
        siteIds: ['bergheim', 'seedorf'],
        colors: [
            ['Rost', '#7a4327'],
            ['Schwarz', '#2f2d2c'],
        ],
    },
    {
        id: 'duo',
        name: 'Duo 8',
        manufacturer: 'Ofenwerk Tal',
        categoryId: 'kombiofen',
        categoryName: 'Kombiofen',
        description: 'Heizt mit Scheitholz oder Pellets, je nachdem was gerade passt.',
        powerKw: 8,
        width: 60,
        height: 118,
        depth: 58,
        flue: '130 mm',
        efficiency: 90,
        energyLabel: 'A+',
        glass: 'Eine Seite',
        features: ['Raumluftunabhängig', 'Wärmespeicher'],
        usesExteriorAir: true,
        price: 7980,
        siteIds: ['musterstadt'],
        colors: [
            ['Weiß', '#d8d3cb'],
            ['Schwarz', '#2f2d2c'],
        ],
    },
    {
        id: 'lumo',
        name: 'Lumo E',
        manufacturer: 'Brandvik',
        categoryId: 'elektrokamin',
        categoryName: 'Elektrokamin',
        description: 'Flammenbild auf Knopfdruck, ganz ohne Schornstein.',
        powerKw: 2,
        width: 52,
        height: 102,
        depth: 36,
        flue: 'Nicht nötig',
        efficiency: 99,
        energyLabel: 'B',
        glass: 'Eine Seite',
        features: ['Ohne Schornstein'],
        price: 1890,
        siteIds: ['seedorf', 'bergheim'],
        colors: [
            ['Schwarz', '#2f2d2c'],
            ['Grau', '#7d7a76'],
        ],
    },
];

/** Net prices, so that every sum including tax is a whole amount. */
const net = (amount: number) => Math.round((amount / 1.19) * 100) / 100;

function configuration({ id, name, price, colors }: IProductSource): IProductConfiguration {
    const keys = colors.map(([color]) => color.toLocaleLowerCase('de'));
    return {
        vatRatePercent: 19,
        base: [{ key: 'farbe', label: 'Farbe', values: colors.map(([label, color], index) => ({ key: keys[index] ?? label, label, color, surcharge: 0 })) }],
        options: [
            {
                key: 'zubehoer',
                label: 'Ausstattung',
                values: [
                    { key: 'ohne', label: 'Ohne', surcharge: 0 },
                    { key: 'drehkonsole', label: 'Drehkonsole', surcharge: net(390) },
                    { key: 'bodenplatte', label: 'Bodenplatte aus Glas', surcharge: net(240) },
                    { key: 'aussenluft', label: 'Anschluss für Außenluft', surcharge: net(160) },
                ],
            },
        ],
        basePrices: [{ matches: {}, price: net(price ?? 0) }],
        // The last color shows how a combination that does not exist is adapted.
        rules: [
            {
                base: { farbe: keys.slice(-1) },
                options: {},
                all: [{ choice: 'zubehoer', values: ['ohne', 'drehkonsole', 'aussenluft'] }],
                any: [],
                surcharge: null,
            },
        ],
        combinations: null,
        images: colors.map(([color], index) => ({ matches: { farbe: keys[index] ?? color }, image: productImage(id, name, color) })),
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
        { name: 'Bedienungsanleitung', url: '#bedienungsanleitung', size: 'PDF, 2,4 MB', type: 'Bedienungsanleitung' },
        { name: 'Maßzeichnung', url: '#masszeichnung', size: 'PDF, 0,8 MB' },
        { name: 'Leistungserklärung', url: '#leistungserklaerung', size: 'PDF, 0,3 MB' },
    ],
    dataSheetUrl: '#produktdatenblatt',
    exhibitedUntil: '30. April 2027',
}));
