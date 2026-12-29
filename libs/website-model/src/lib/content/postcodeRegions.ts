import type { IPosition } from './IPostcodeDirectory.js';

/** Latitude and longitude of the main town of every German region, by the first two digits of its postcodes. */
const regions: Readonly<Record<string, readonly [latitude: number, longitude: number]>> = {
    '01': [51.05, 13.74],
    '02': [51.17, 14.63],
    '03': [51.76, 14.33],
    '04': [51.34, 12.37],
    '06': [51.48, 11.97],
    '07': [50.9, 11.8],
    '08': [50.63, 12.4],
    '09': [50.83, 12.92],
    '10': [52.52, 13.4],
    '12': [52.45, 13.45],
    '13': [52.57, 13.35],
    '14': [52.4, 13.06],
    '15': [52.34, 14.1],
    '16': [52.83, 13.4],
    '17': [53.65, 13.3],
    '18': [54.15, 12.5],
    '19': [53.6, 11.3],
    '20': [53.55, 10.0],
    '21': [53.35, 10.0],
    '22': [53.6, 10.0],
    '23': [53.87, 10.8],
    '24': [54.35, 9.95],
    '25': [54.1, 9.2],
    '26': [53.25, 7.95],
    '27': [53.3, 8.8],
    '28': [53.08, 8.8],
    '29': [52.75, 10.4],
    '30': [52.37, 9.73],
    '31': [52.2, 9.7],
    '32': [52.05, 8.75],
    '33': [51.95, 8.55],
    '34': [51.25, 9.4],
    '35': [50.6, 8.7],
    '36': [50.7, 9.7],
    '37': [51.5, 9.95],
    '38': [52.2, 10.6],
    '39': [52.2, 11.6],
    '40': [51.23, 6.78],
    '41': [51.17, 6.45],
    '42': [51.22, 7.15],
    '44': [51.51, 7.4],
    '45': [51.5, 7.05],
    '46': [51.7, 6.7],
    '47': [51.45, 6.6],
    '48': [52.0, 7.5],
    '49': [52.45, 7.9],
    '50': [50.92, 6.85],
    '51': [50.98, 7.2],
    '52': [50.8, 6.3],
    '53': [50.65, 7.05],
    '54': [49.95, 6.65],
    '55': [49.9, 7.9],
    '56': [50.35, 7.5],
    '57': [50.95, 8.0],
    '58': [51.3, 7.55],
    '59': [51.55, 8.1],
    '60': [50.11, 8.68],
    '61': [50.3, 8.7],
    '63': [50.05, 9.1],
    '64': [49.8, 8.7],
    '65': [50.1, 8.25],
    '66': [49.35, 7.05],
    '67': [49.45, 8.0],
    '68': [49.49, 8.47],
    '69': [49.4, 8.75],
    '70': [48.78, 9.18],
    '71': [48.8, 9.15],
    '72': [48.45, 9.0],
    '73': [48.75, 9.8],
    '74': [49.2, 9.4],
    '75': [48.9, 8.7],
    '76': [49.0, 8.3],
    '77': [48.45, 7.95],
    '78': [47.95, 8.6],
    '79': [47.9, 7.8],
    '80': [48.14, 11.55],
    '81': [48.12, 11.6],
    '82': [47.9, 11.3],
    '83': [47.85, 12.2],
    '84': [48.4, 12.4],
    '85': [48.5, 11.6],
    '86': [48.4, 10.8],
    '87': [47.75, 10.3],
    '88': [47.85, 9.7],
    '89': [48.5, 10.0],
    '90': [49.45, 11.08],
    '91': [49.45, 10.9],
    '92': [49.4, 12.1],
    '93': [49.0, 12.3],
    '94': [48.75, 13.0],
    '95': [50.05, 11.8],
    '96': [50.05, 10.95],
    '97': [49.95, 9.95],
    '98': [50.55, 10.7],
    '99': [51.05, 10.9],
};
const kilometersPerDegree = 111.3;

/**
 * Estimates where a postcode lies without asking any service.
 *
 * @remarks The position of a region is that of its main town, so the result is accurate to about 40 kilometers.
 * @returns Nothing when the region does not exist.
 *
 * @internal
 */
export function postcodePosition(postcode: string): IPosition | undefined {
    const region = regions[postcode.slice(0, 2)];
    return region && { latitude: region[0], longitude: region[1] };
}

/**
 * Measures the distance between two positions.
 *
 * @returns Kilometers as the crow flies.
 *
 * @internal
 */
export function distanceBetween(from: IPosition, to: IPosition): number {
    const north = (from.latitude - to.latitude) * kilometersPerDegree;
    const middle = ((from.latitude + to.latitude) / 2) * (Math.PI / 180);
    return Math.hypot(north, (from.longitude - to.longitude) * kilometersPerDegree * Math.cos(middle));
}
