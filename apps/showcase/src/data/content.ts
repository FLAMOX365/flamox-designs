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
const portrait = (id: string, name: string): IImage => ({ src: `/people/${id}.svg`, alt: `Drawn portrait of ${name}`, width: 700, height: 875 });

const post = (record: Omit<IPost, 'image'>, image: string): IPost => ({ ...record, image: starterImage(image) });

/** An invented logo: three logs beside the name. */
const logo = (text: string, accent: string): IImage => ({
    src: `data:image/svg+xml,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="80" viewBox="0 0 300 80"><g fill="none" stroke="${accent}" stroke-width="6"><circle cx="22" cy="56" r="17"/><circle cx="60" cy="56" r="17"/><circle cx="41" cy="23" r="17"/></g><text x="92" y="52" fill="${text}" font-family="Georgia,serif" font-size="30" font-style="italic" textLength="196">Sample Stoves</text></svg>`,
    )}`,
    alt: 'Sample Stoves',
    width: 300,
    height: 80,
});

/** Every organization writes its own legal texts. */
export const sampleLegalText = 'Sample Stoves\n12 Sample Street\n12345 Sampletown\n\nThis is where the text goes that the company enters itself.';

/** An invented company. None of these people, places, brands and reviews exist. */
export const sampleData: IWebsiteData = {
    company: {
        name: 'Sample Stoves',
        phone: '030 1234567',
        email: 'info@example.com',
        social: [
            { name: 'Instagram', url: 'https://www.example.com/instagram' },
            { name: 'Facebook', url: 'https://www.example.com/facebook' },
        ],
        quickFacts: [
            { icon: 'clock', text: 'Today until 18:00' },
            { icon: 'call', text: '030 1234567', target: 'phone' },
            { icon: 'calendarDay', target: 'booking' },
        ],
    },
    images: { logo: logo('#1f1e1d', '#b4532a'), 'logo-dark': logo('#ffffff', '#f0a06a') },
    products,
    categories: [
        {
            id: 'wood-stove',
            name: 'Wood stoves',
            description: 'Warm in no time, freestanding',
            image: product('alva'),
            roomImage: starterImage('evening'),
        },
        {
            id: 'storage-stove',
            name: 'Storage stoves',
            description: 'Warmth into the night',
            image: product('kubo'),
            roomImage: starterImage('day'),
        },
        { id: 'pellet-stove', name: 'Pellet stoves', description: 'Heats on a schedule', image: product('pelia') },
        {
            id: 'fireplace',
            name: 'Fireplaces',
            description: 'Built in to measure',
            image: product('casa'),
            roomImage: starterImage('country-house'),
        },
        { id: 'combined-stove', name: 'Combined stoves', description: 'Logs and pellets in one', image: product('duo') },
        { id: 'electric-fireplace', name: 'Electric fireplaces', description: 'Flames without a chimney', image: product('lumo') },
    ],
    manufacturers: ['Northember', 'Stoneheart', 'Lohmark', 'Brandvik', 'Valley Stoveworks', 'Fireland North'].map((name) => ({ id: name, name })),
    services: [
        {
            id: 'advice',
            name: 'Advice',
            description: 'We listen, work out how much heat you need and show you suitable stoves while they burn.',
            icon: 'chat',
            image: starterImage('exhibition'),
        },
        {
            id: 'planning',
            name: 'Planning',
            description: 'We settle floor plan, place and chimney before you decide.',
            icon: 'rulerPen',
            image: starterImage('plan'),
        },
        {
            id: 'installation',
            name: 'Installation',
            description: 'Our own team delivers, connects and takes the old stove away.',
            icon: 'wrench',
            image: starterImage('day'),
        },
        {
            id: 'maintenance',
            name: 'Maintenance',
            description: 'Once a year we check seals, draught and glass.',
            icon: 'clipboardCheckmark',
            image: starterImage('flame'),
        },
        {
            id: 'chimney',
            name: 'Chimney',
            description: 'New chimneys, repairs and everything the chimney sweep needs to know.',
            icon: 'home',
            image: starterImage('building'),
        },
        {
            id: 'spare-parts',
            name: 'Spare parts',
            description: 'We order glass, seals and firebricks for almost every brand.',
            icon: 'box',
            image: starterImage('wood'),
        },
    ],
    sites: [
        {
            id: 'sampletown',
            name: 'Sampletown',
            street: '12 Sample Street',
            postcode: '12345',
            phone: '030 1234567',
            image: starterImage('exhibition', 'Exhibition in Sampletown'),
            openingHours: [
                { days: 'Monday to Friday', time: '10:00 – 18:00' },
                { days: 'Saturday', time: '10:00 – 14:00' },
                { days: 'Sunday', time: 'Closed' },
            ],
            openingHoursShort: 'Mon–Fri 10–18 · Sat 10–14',
            openingTimes: [1, 2, 3, 4, 5].map((weekday) => ({ weekday, from: '10:00', to: '18:00' })).concat({ weekday: 6, from: '10:00', to: '14:00' }),
            country: 'DE',
            personId: 'jana',
            description: 'Wood stoves, storage stoves and a cooking place stand on two floors. Four of them burn every Saturday.',
            images: [
                starterImage('exhibition', 'Exhibition in Sampletown'),
                starterImage('building', 'Entrance in Sampletown'),
                starterImage('loft', 'Where we give advice'),
                starterImage('country-house', 'Storage stoves on the upper floor'),
            ],
            videoUrl: sampleVideoUrl,
            area: ['Sampletown', 'Newham', 'Oldhill', 'Woodhome'],
            size: '420 m² with 38 stoves',
            latitude: 52.52,
            longitude: 13.4,
            closingDays: [
                { name: 'Company outing', from: '2030-06-14', to: '2030-06-14' },
                { name: 'Christmas', from: '2030-12-24', to: '2030-12-31' },
            ],
        },
        {
            id: 'lakeside',
            name: 'Lakeside',
            street: '3 Harbour Way',
            postcode: '23456',
            phone: '040 1234567',
            image: starterImage('building', 'Shop in Lakeside'),
            openingHours: [
                { days: 'Tuesday to Friday', time: '11:00 – 18:00' },
                { days: 'Saturday', time: '10:00 – 15:00' },
                { days: 'Sunday and Monday', time: 'Closed' },
            ],
            openingHoursShort: 'Tue–Fri 11–18 · Sat 10–15',
            personId: 'tom',
            area: ['Lakeside', 'Dunes', 'Harbour City'],
            size: '260 m² with 21 stoves',
            latitude: 53.55,
            longitude: 10,
        },
        {
            id: 'hillhome',
            name: 'Hillhome by the Sample',
            street: '7 Market Place',
            postcode: '34567',
            phone: '0561 1234567',
            image: starterImage('country-house', 'Exhibition in Hillhome by the Sample'),
            openingHours: [
                { days: 'Wednesday to Friday', time: '12:00 – 18:00' },
                { days: 'Saturday', time: '10:00 – 14:00' },
                { days: 'Sunday to Tuesday', time: 'By appointment' },
            ],
            openingHoursShort: 'Wed–Fri 12–18 · Sat 10–14',
            personId: 'mira',
            area: ['Hillhome', 'Fir Farm', 'Upper Meadow'],
            size: '180 m² with 16 stoves',
            latitude: 51.31,
            longitude: 9.49,
        },
    ],
    people: [
        {
            id: 'jana',
            name: 'Jana Sample',
            role: 'Wood stoves and storage stoves',
            description: 'Finds the stove with you that suits your room and your everyday life.',
            image: portrait('jana', 'Jana Sample'),
        },
        {
            id: 'tom',
            name: 'Tom Example',
            role: 'Fireplaces and conversions',
            description: 'Knows about old buildings, chimneys and replacements.',
            image: portrait('tom', 'Tom Example'),
        },
        {
            id: 'mira',
            name: 'Mira Trial',
            role: 'Planning and design',
            description: 'Shows you on the floor plan how your new fireplace will look.',
            image: portrait('mira', 'Mira Trial'),
        },
    ],
    projects: [
        {
            id: 'old-building',
            name: 'Storage stove in an old building',
            place: 'Sampletown',
            description: 'The old tiled stove is gone, the chimney could stay.',
            story: 'The stove was installed in two days. Before that we checked the chimney and chose the place together.',
            image: starterImage('day'),
            images: [starterImage('evening', 'The first fire'), starterImage('country-house', 'View from the kitchen')],
            productId: 'kubo',
            siteId: 'sampletown',
        },
        {
            id: 'loft',
            name: 'Panoramic fire in a loft',
            place: 'Lakeside',
            description: 'The fire separates kitchen and living room without blocking the view.',
            story: 'Three sides of glass need room. So we marked the dimensions on the floor with tape.',
            image: starterImage('loft'),
            productId: 'linea',
        },
        {
            id: 'country-house',
            name: 'Fireplace in a country house',
            place: 'Hillhome by the Sample',
            description: 'The bench of natural stone is the favourite place today.',
            image: starterImage('country-house'),
            productId: 'casa',
        },
        {
            id: 'new-building',
            name: 'Rotating stove in a new building',
            place: 'Newham',
            description: 'Connected to outside air and matched to the ventilation of the house.',
            image: starterImage('new-building'),
            productId: 'tore',
        },
    ],
    posts: [
        post(
            {
                id: 'firewood',
                name: 'Which wood burns best?',
                topic: 'Heating',
                date: '12 December 2026',
                minutes: 4,
                description: 'Beech, oak or birch: what the differences are and how you recognise dry wood.',
                sections: [
                    {
                        title: 'Dry beats species',
                        text: 'Dry wood is half the battle. It should have been stored for a long time and ring clearly when you knock two logs together.',
                    },
                    {
                        title: 'How to do it',
                        text: 'Put two or three logs loosely into the firebox with the kindling on top. Open the air fully until the fire burns strongly, and only then turn it down.',
                        points: ['Never use wet wood', 'Leave some of the ash', 'Close the door once the fire burns'],
                    },
                ],
            },
            'wood',
        ),
        post(
            {
                id: 'lighting',
                name: 'Lighting a fire without smoke',
                topic: 'Heating',
                date: '28 November 2026',
                minutes: 3,
                description: 'Lighting from the top sounds unusual, but it saves smoke and keeps the glass clean.',
                sections: [{ title: 'From top to bottom', text: 'Large logs lie at the bottom, small ones above them and the firelighter on top.' }],
            },
            'flame',
        ),
        post(
            {
                id: 'replacement',
                name: 'Replacing an old stove',
                topic: 'Regulations',
                date: '9 November 2026',
                minutes: 6,
                description: 'Which questions you settle before the replacement and who helps you with them.',
                sections: [
                    {
                        title: 'Ask first, then remove',
                        text: 'Talk to your chimney sweep early. They know your chimney and the local rules.',
                    },
                ],
            },
            'evening',
        ),
        post(
            {
                id: 'placement',
                name: 'The right place for the stove',
                topic: 'Planning',
                date: '21 October 2026',
                minutes: 5,
                description: 'Distances, floor plate and lines of sight simply explained.',
                sections: [{ title: 'Start from your favourite seat', text: 'Sit where you sit in the evening. You should see the fire well from there.' }],
            },
            'plan',
        ),
    ],
    reviews: {
        average: { value: 4.9, count: 128 },
        items: [
            {
                text: 'We saw three stoves burning and knew exactly what we wanted. The installation was done in one day.',
                author: 'Family from Sampletown',
                date: 'November 2026',
                source: 'Example portal',
                url: 'https://www.example.com/review',
            },
            {
                text: 'Honest advice. They even recommended a smaller stove than we had in mind.',
                author: 'Customer from Lakeside',
                date: 'October 2026',
                source: 'Example portal',
            },
            {
                text: 'Clean work, everything explained and the old stove taken away at once.',
                author: 'Customer from Newham',
                date: 'September 2026',
                source: 'Example portal',
            },
            {
                text: 'Someone always answers the phone, even after the purchase.',
                author: 'Family from Hillhome',
                date: 'August 2026',
                source: 'Example portal',
            },
        ],
    },
    awards: [
        { name: "Master craftsman's business", description: 'Stoves and warm-air heating', icon: 'awardCertificate' },
        { name: 'Member of the trade association', description: 'Since 2004', icon: 'handshake' },
        { name: 'Training company', description: 'Three apprentices', icon: 'graduationCap' },
    ],
};

/** The records a user can choose in the designer. */
export const sampleReferences = websiteReferences(sampleData);
