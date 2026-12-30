/**
 * Horizontal and vertical radius of one corner.
 *
 * @public
 */
export type DocumentCorner = readonly [number, number];
/**
 * Radii clockwise from the top left corner.
 *
 * @public
 */
export type DocumentCornerSet = readonly [DocumentCorner, DocumentCorner, DocumentCorner, DocumentCorner];

/**
 * A rectangle on the page.
 *
 * @public
 */
export interface IDocumentBox {
    /**
     * The left edge.
     *
     * @public
     * @readonly
     */
    readonly x: number;

    /**
     * The upper edge.
     *
     * @public
     * @readonly
     */
    readonly y: number;

    /**
     * The width in pixels.
     *
     * @public
     * @readonly
     */
    readonly width: number;

    /**
     * The height in pixels.
     *
     * @public
     * @readonly
     */
    readonly height: number;
}

type PathStep = readonly ['M' | 'L', number, number] | readonly ['C', number, number, number, number, number, number] | readonly ['Z'];

/**
 * Closed outline in CSS pixels from the top left corner of the page.
 *
 * @public
 */
export interface IDocumentShape {
    /**
     * The smallest rectangle around the shape.
     *
     * @public
     * @readonly
     */
    readonly box: IDocumentBox;

    /**
     * The steps of the outline.
     *
     * @public
     * @readonly
     */
    readonly steps: ReadonlyArray<PathStep>;
}

/** Distance of the control points that turns a Bézier curve into a quarter circle. */
const KAPPA = 0.5523;

/**
 * The same radius on every corner.
 *
 * @public
 * @param radius - The radius in pixels.
 * @returns The radius of every corner.
 */
export function corners(radius: number): DocumentCornerSet {
    return [
        [radius, radius],
        [radius, radius],
        [radius, radius],
        [radius, radius],
    ];
}

/**
 * One radius per corner, clockwise from the top left.
 *
 * @public
 * @param topLeft - The radius at the top left.
 * @param topRight - The radius at the top right.
 * @param bottomRight - The radius at the bottom right.
 * @param bottomLeft - The radius at the bottom left.
 * @returns The radius of every corner.
 */
export function cornersOf(topLeft: number, topRight: number, bottomRight: number, bottomLeft: number): DocumentCornerSet {
    return [
        [topLeft, topLeft],
        [topRight, topRight],
        [bottomRight, bottomRight],
        [bottomLeft, bottomLeft],
    ];
}

/**
 * Rectangle with elliptical corners. Radii that do not fit shrink together like in CSS.
 *
 * @public
 * @param x - The left edge.
 * @param y - The upper edge.
 * @param width - The width in pixels.
 * @param height - The height in pixels.
 * @param radii - The radius of every corner.
 * @returns The shape.
 */
export function boxShape(x: number, y: number, width: number, height: number, radii: DocumentCornerSet = corners(0)): IDocumentShape {
    const box = { x, y, width, height };
    const [tl, tr, br, bl] = radii;
    const share = Math.min(1, width / Math.max(tl[0] + tr[0], bl[0] + br[0], 0.001), height / Math.max(tl[1] + bl[1], tr[1] + br[1], 0.001));
    const [a, b, c, d] = radii.map(([rx, ry]) => [rx * share, ry * share] as const) as unknown as DocumentCornerSet;
    const right = x + width;
    const bottom = y + height;
    const k = 1 - KAPPA;
    return {
        box,
        steps: [
            ['M', x + a[0], y],
            ['L', right - b[0], y],
            ['C', right - b[0] * k, y, right, y + b[1] * k, right, y + b[1]],
            ['L', right, bottom - c[1]],
            ['C', right, bottom - c[1] * k, right - c[0] * k, bottom, right - c[0], bottom],
            ['L', x + d[0], bottom],
            ['C', x + d[0] * k, bottom, x, bottom - d[1] * k, x, bottom - d[1]],
            ['L', x, y + a[1]],
            ['C', x, y + a[1] * k, x + a[0] * k, y, x + a[0], y],
            ['Z'],
        ],
    };
}

/**
 * Creates a circle.
 *
 * @public
 * @param x - The left edge.
 * @param y - The upper edge.
 * @param size - The size in pixels.
 * @returns The shape.
 */
export function circleShape(x: number, y: number, size: number): IDocumentShape {
    return boxShape(x, y, size, size, corners(size / 2));
}

/**
 * Creates a shape with straight edges.
 *
 * @public
 * @param points - The corners in order.
 * @returns The shape.
 */
export function polygonShape(points: ReadonlyArray<readonly [number, number]>): IDocumentShape {
    const xs = points.map(([x]) => x);
    const ys = points.map(([, y]) => y);
    const x = Math.min(...xs);
    const y = Math.min(...ys);
    return {
        box: { x, y, width: Math.max(...xs) - x, height: Math.max(...ys) - y },
        steps: [...points.map(([px, py], index): PathStep => [index === 0 ? 'M' : 'L', px, py]), ['Z']],
    };
}
