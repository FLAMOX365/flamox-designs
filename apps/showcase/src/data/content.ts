// #region Imports

import { starterImageUrls } from '@flamox365/website-blocks';
import { websiteReferences, type IImage, type IPost, type IWebsiteData } from '@flamox365/website-model';
import { products, sampleVideoUrl } from './products.js';

// #endregion

function starterImage(name: string, alt?: string): IImage {
    const image = starterImageUrls[`starter:${name}`];
    if (!image) throw new Error(`There is no starter image ${name}.`);
    return alt ? { ...image, alt } : image;
}

const product = (id: string) => products.find((candidate) => candidate.id === id)?.image ?? starterImage('flame');
const portrait = (id: string, name: string): IImage => ({ src: `/people/${id}.svg`, alt: `Gezeichnetes Porträt von ${name}`, width: 700, height: 875 });

const post = (record: Omit<IPost, 'image'>, image: string): IPost => ({ ...record, image: starterImage(image) });

/** Every organization writes its own legal texts. */
export const sampleLegalText = 'Ofenhaus Müller\nMusterstraße 12\n12345 Musterstadt\n\nHier steht der Text, den der Betrieb selbst eingibt.';

/** An invented company. None of these people, places, brands and reviews exist. */
export const sampleData: IWebsiteData = {
    company: {
        name: 'Ofenhaus Müller',
        phone: '030 1234567',
        email: 'info@example.com',
        social: [
            { name: 'Instagram', url: 'https://www.example.com/instagram' },
            { name: 'Facebook', url: 'https://www.example.com/facebook' },
        ],
        quickFacts: [
            { icon: 'clock', title: 'Heute geöffnet bis 18:00', text: 'Musterstadt, Musterstraße 12' },
            { icon: 'call', title: '030 1234567', text: 'Ruf uns einfach an', target: 'phone' },
            { icon: 'calendarDay', title: 'Nächster freier Termin', text: 'Morgen um 10:30 Uhr', target: 'booking' },
        ],
    },
    images: {},
    products,
    categories: [
        {
            id: 'kaminofen',
            name: 'Kaminöfen',
            description: 'Schnell warm, frei aufgestellt',
            image: product('alva'),
            roomImage: starterImage('evening'),
        },
        {
            id: 'speicherofen',
            name: 'Speicheröfen',
            description: 'Wärme bis in die Nacht',
            image: product('kubo'),
            roomImage: starterImage('day'),
        },
        { id: 'pelletofen', name: 'Pelletöfen', description: 'Heizt nach Zeitplan', image: product('pelia') },
        {
            id: 'heizkamin',
            name: 'Heizkamine',
            description: 'Eingebaut nach Maß',
            image: product('casa'),
            roomImage: starterImage('country-house'),
        },
        { id: 'kombiofen', name: 'Kombiöfen', description: 'Scheitholz und Pellets in einem', image: product('duo') },
        { id: 'elektrokamin', name: 'Elektrokamine', description: 'Flammen ohne Schornstein', image: product('lumo') },
    ],
    manufacturers: ['Nordglut', 'Steinherz', 'Lohmark', 'Brandvik', 'Ofenwerk Tal', 'Feuerland Nord'].map((name) => ({ id: name, name })),
    services: [
        {
            id: 'beratung',
            name: 'Beratung',
            description: 'Wir hören zu, rechnen den Wärmebedarf aus und zeigen dir passende Öfen in Betrieb.',
            icon: 'chat',
            image: starterImage('exhibition'),
        },
        {
            id: 'planung',
            name: 'Planung',
            description: 'Grundriss, Aufstellort und Schornstein klären wir, bevor du dich entscheidest.',
            icon: 'rulerPen',
            image: starterImage('plan'),
        },
        {
            id: 'montage',
            name: 'Montage',
            description: 'Unser eigenes Team liefert, schließt an und nimmt den alten Ofen mit.',
            icon: 'wrench',
            image: starterImage('day'),
        },
        {
            id: 'wartung',
            name: 'Wartung',
            description: 'Einmal im Jahr prüfen wir Dichtungen, Zugführung und Scheibe.',
            icon: 'clipboardCheckmark',
            image: starterImage('flame'),
        },
        {
            id: 'schornstein',
            name: 'Schornstein',
            description: 'Neubau, Sanierung und Abstimmung mit dem Schornsteinfeger.',
            icon: 'home',
            image: starterImage('building'),
        },
        {
            id: 'ersatzteile',
            name: 'Ersatzteile',
            description: 'Scheiben, Dichtungen und Schamotte bestellen wir für fast jede Marke.',
            icon: 'box',
            image: starterImage('wood'),
        },
    ],
    sites: [
        {
            id: 'musterstadt',
            name: 'Musterstadt',
            street: 'Musterstraße 12',
            postcode: '12345',
            phone: '030 1234567',
            image: starterImage('exhibition', 'Ausstellung in Musterstadt'),
            openingHours: [
                { days: 'Montag bis Freitag', time: '10:00 – 18:00' },
                { days: 'Samstag', time: '10:00 – 14:00' },
                { days: 'Sonntag', time: 'Geschlossen' },
            ],
            openingHoursShort: 'Mo–Fr 10–18 Uhr · Sa 10–14 Uhr',
            personId: 'jana',
            description: 'Auf zwei Etagen stehen Kaminöfen, Speicheröfen und eine Kochstelle. Vier davon brennen jeden Samstag.',
            images: [
                starterImage('exhibition', 'Ausstellung in Musterstadt'),
                starterImage('building', 'Eingang in Musterstadt'),
                starterImage('loft', 'Beratungsecke'),
                starterImage('country-house', 'Speicheröfen im Obergeschoss'),
            ],
            videoUrl: sampleVideoUrl,
            area: ['Musterstadt', 'Neudorf', 'Altenberg', 'Waldheim'],
            size: '420 m² mit 38 Öfen',
            latitude: 52.52,
            longitude: 13.4,
            closingDays: [
                { name: 'Betriebsausflug', from: '2030-06-14', to: '2030-06-14' },
                { name: 'Weihnachten', from: '2030-12-24', to: '2030-12-31' },
            ],
        },
        {
            id: 'seedorf',
            name: 'Seedorf',
            street: 'Hafenweg 3',
            postcode: '23456',
            phone: '040 1234567',
            image: starterImage('building', 'Geschäft in Seedorf'),
            openingHours: [
                { days: 'Dienstag bis Freitag', time: '11:00 – 18:00' },
                { days: 'Samstag', time: '10:00 – 15:00' },
                { days: 'Sonntag und Montag', time: 'Geschlossen' },
            ],
            openingHoursShort: 'Di–Fr 11–18 Uhr · Sa 10–15 Uhr',
            personId: 'tom',
            area: ['Seedorf', 'Dünen', 'Hafenstadt'],
            size: '260 m² mit 21 Öfen',
            latitude: 53.55,
            longitude: 10,
        },
        {
            id: 'bergheim',
            name: 'Bergheim am Muster',
            street: 'Am Markt 7',
            postcode: '34567',
            phone: '0561 1234567',
            image: starterImage('country-house', 'Ausstellung in Bergheim am Muster'),
            openingHours: [
                { days: 'Mittwoch bis Freitag', time: '12:00 – 18:00' },
                { days: 'Samstag', time: '10:00 – 14:00' },
                { days: 'Sonntag bis Dienstag', time: 'Nach Vereinbarung' },
            ],
            openingHoursShort: 'Mi–Fr 12–18 Uhr · Sa 10–14 Uhr',
            personId: 'mira',
            area: ['Bergheim', 'Tannhof', 'Oberau'],
            size: '180 m² mit 16 Öfen',
            latitude: 51.31,
            longitude: 9.49,
        },
    ],
    people: [
        {
            id: 'jana',
            name: 'Jana Muster',
            role: 'Kaminöfen und Speicheröfen',
            description: 'Findet mit dir den Ofen, der zu deinem Raum und deinem Alltag passt.',
            image: portrait('jana', 'Jana Muster'),
        },
        {
            id: 'tom',
            name: 'Tom Beispiel',
            role: 'Heizkamine und Umbau',
            description: 'Kennt sich mit Altbau, Schornstein und Austausch aus.',
            image: portrait('tom', 'Tom Beispiel'),
        },
        {
            id: 'mira',
            name: 'Mira Probe',
            role: 'Planung und Gestaltung',
            description: 'Zeigt dir am Grundriss, wie dein neuer Kamin wirkt.',
            image: portrait('mira', 'Mira Probe'),
        },
    ],
    projects: [
        {
            id: 'altbau',
            name: 'Speicherofen im Altbau',
            place: 'Musterstadt',
            description: 'Der alte Kachelofen ist raus, der Schornstein konnte bleiben.',
            story: 'Der Ofen wurde an zwei Tagen eingebaut. Vorher haben wir den Schornstein geprüft und den Platz gemeinsam festgelegt.',
            image: starterImage('day'),
            images: [starterImage('evening', 'Das erste Feuer'), starterImage('country-house', 'Blick aus der Küche')],
            productId: 'kubo',
            siteId: 'musterstadt',
        },
        {
            id: 'loft',
            name: 'Panoramafeuer im Loft',
            place: 'Seedorf',
            description: 'Das Feuer trennt Küche und Wohnzimmer, ohne den Blick zu verstellen.',
            story: 'Drei Seiten Glas brauchen Platz. Deshalb haben wir die Maße mit Klebeband auf dem Boden angezeichnet.',
            image: starterImage('loft'),
            productId: 'linea',
        },
        {
            id: 'landhaus',
            name: 'Kamin im Landhaus',
            place: 'Bergheim am Muster',
            description: 'Die Bank aus Naturstein ist heute der Lieblingsplatz.',
            image: starterImage('country-house'),
            productId: 'casa',
        },
        {
            id: 'neubau',
            name: 'Drehbarer Ofen im Neubau',
            place: 'Neudorf',
            description: 'Mit Außenluft angeschlossen und auf die Lüftung im Haus abgestimmt.',
            image: starterImage('new-building'),
            productId: 'tore',
        },
    ],
    posts: [
        post(
            {
                id: 'holz',
                name: 'Welches Holz brennt am besten?',
                topic: 'Heizen',
                date: '12. Dezember 2026',
                minutes: 4,
                description: 'Buche, Eiche oder Birke: was die Unterschiede sind und wie du trockenes Holz erkennst.',
                sections: [
                    {
                        title: 'Trocken schlägt Holzart',
                        text: 'Trockenes Holz ist die halbe Miete. Es sollte lange gelagert haben und beim Aneinanderschlagen hell klingen.',
                    },
                    {
                        title: 'So gehst du vor',
                        text: 'Lege zwei bis drei Scheite locker in den Brennraum, das Anzündholz obenauf. Öffne die Luft ganz, bis das Feuer kräftig brennt, und regle erst dann herunter.',
                        points: ['Nie nasses Holz verwenden', 'Asche nicht ganz ausräumen', 'Tür nach dem Anheizen schließen'],
                    },
                ],
            },
            'wood',
        ),
        post(
            {
                id: 'anzuenden',
                name: 'Feuer machen ohne Rauch',
                topic: 'Heizen',
                date: '28. November 2026',
                minutes: 3,
                description: 'Von oben anzünden klingt ungewohnt, spart aber Rauch und hält die Scheibe sauber.',
                sections: [{ title: 'Von oben nach unten', text: 'Große Scheite liegen unten, kleine darüber und der Anzünder ganz oben.' }],
            },
            'flame',
        ),
        post(
            {
                id: 'austausch',
                name: 'Alten Ofen austauschen',
                topic: 'Vorschriften',
                date: '9. November 2026',
                minutes: 6,
                description: 'Welche Fragen du vor dem Austausch klärst und wer dir dabei hilft.',
                sections: [
                    {
                        title: 'Erst fragen, dann ausbauen',
                        text: 'Sprich früh mit deinem Schornsteinfeger. Er kennt deinen Schornstein und die Regeln vor Ort.',
                    },
                ],
            },
            'evening',
        ),
        post(
            {
                id: 'aufstellen',
                name: 'Der richtige Platz für den Ofen',
                topic: 'Planung',
                date: '21. Oktober 2026',
                minutes: 5,
                description: 'Abstände, Bodenplatte und Blickachsen einfach erklärt.',
                sections: [
                    { title: 'Vom Lieblingsplatz aus denken', text: 'Setz dich dorthin, wo du abends sitzt. Von dort aus sollte das Feuer gut zu sehen sein.' },
                ],
            },
            'plan',
        ),
    ],
    reviews: {
        average: { value: 4.9, count: 128 },
        items: [
            {
                text: 'Wir haben drei Öfen brennen sehen und wussten danach genau, was wir wollen. Der Einbau war an einem Tag erledigt.',
                author: 'Familie aus Musterstadt',
                date: 'November 2026',
                source: 'Beispielportal',
                url: 'https://www.example.com/bewertung',
            },
            {
                text: 'Ehrliche Beratung. Uns wurde sogar ein kleinerer Ofen empfohlen als gedacht.',
                author: 'Kundin aus Seedorf',
                date: 'Oktober 2026',
                source: 'Beispielportal',
            },
            {
                text: 'Sauber gearbeitet, alles erklärt und den alten Ofen gleich mitgenommen.',
                author: 'Kunde aus Neudorf',
                date: 'September 2026',
                source: 'Beispielportal',
            },
            { text: 'Auch nach dem Kauf geht immer jemand ans Telefon.', author: 'Familie aus Bergheim', date: 'August 2026', source: 'Beispielportal' },
        ],
    },
    awards: [
        { name: 'Meisterbetrieb', description: 'Ofen- und Luftheizungsbau', icon: 'awardCertificate' },
        { name: 'Mitglied im Fachverband', description: 'Seit 2004', icon: 'handshake' },
        { name: 'Ausbildungsbetrieb', description: 'Drei Auszubildende', icon: 'graduationCap' },
    ],
};

/** The records a user can choose in the designer. */
export const sampleReferences = websiteReferences(sampleData);
