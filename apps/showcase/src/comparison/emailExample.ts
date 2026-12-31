// #region Imports

import type { IEmailRenderInput } from '@flamox365/email-blocks';
import { EmailIntl } from '@flamox365/email-model';

// #endregion

/** An invented email of the invented company of the showcase. */
export const emailExample: Omit<IEmailRenderInput, 'settings' | 'portalUrl'> = {
    brandColor: null,
    senderName: 'Sample Stoves',
    hasLogo: false,
    subject: 'Your appointment in the studio',
    preheader: '',
    blocks: [
        { kind: 'HEADING', text: 'Your appointment in the studio is set' },
        { kind: 'PARAGRAPH', text: 'We look forward to seeing you. Feel free to bring a photo of the place where the stove should stand.' },
        {
            kind: 'FACTS',
            facts: [
                { label: 'Day', value: 'Thursday, 14 January 2027' },
                { label: 'Time', value: '10:30' },
                { label: 'Place', value: '12 Sample Street, 12345 Sampletown' },
            ],
        },
        { kind: 'BUTTON', label: 'Show appointment', url: 'https://www.example.com' },
        { kind: 'SIGNATURE', text: 'See you soon\nSample Stoves', lines: [] },
    ],
    areas: {
        contact: { userId: 1, name: 'Jana Petersen', role: 'Advice and planning', phone: '030 1234567', email: 'info@example.com', hasPortrait: false },
        steps: ['Advice in the studio', 'Measuring at your home', 'Installation in one day'],
        rating: { average: 4.8, answerCount: 128 },
        quote: 'Everything was right, from the advice to the installation.',
        awards: [],
        place: {
            name: 'Sample Stoves',
            addressLines: ['12 Sample Street', '12345 Sampletown'],
            routeUrl: 'https://www.example.com/route',
            openingHours: ['Mon–Fri 9–18'],
        },
        social: [{ label: 'Instagram', url: 'https://www.example.com/instagram' }],
    },
    intl: new EmailIntl(),
};
