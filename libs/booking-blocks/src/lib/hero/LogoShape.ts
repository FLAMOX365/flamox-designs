/** Largest edge in pixels at which a logo is examined; the outline is all that matters. */
const SAMPLE_SIZE = 96;
const VISIBLE_ALPHA = 128;
/** Above this share the logo is a filled box or badge, of which one color would leave only a blot. */
const MAX_FILLED_SHARE = 0.6;

/**
 * Decides whether a logo can be shown in a single color without losing what it depicts.
 *
 * @private
 */
export class LogoShape {
    // #region Methods

    /**
     * Examines a stored logo. A logo that cannot be read counts as not suitable, so it keeps its own colors.
     *
     * @public
     * @param url - Address of the logo.
     * @returns Whether one color is enough to recognise it.
     */
    public static async canBeTinted(url: string): Promise<boolean> {
        try {
            const image = new Image();
            image.crossOrigin = 'anonymous';
            image.src = url;
            await image.decode();
            const scale = SAMPLE_SIZE / Math.max(image.naturalWidth, image.naturalHeight, 1);
            const width = Math.max(1, Math.round(image.naturalWidth * scale));
            const height = Math.max(1, Math.round(image.naturalHeight * scale));
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const context = canvas.getContext('2d');
            if (!context) {
                return false;
            }
            context.drawImage(image, 0, 0, width, height);
            return LogoShape.isOutline(context.getImageData(0, 0, width, height).data);
        } catch {
            return false;
        }
    }

    /**
     * Checks the visible area of a picture.
     *
     * @public
     * @param pixels - Color values in the order red, green, blue, opacity.
     * @returns Whether enough of the picture is transparent to form an outline.
     */
    public static isOutline(pixels: ArrayLike<number>): boolean {
        let visible = 0;
        for (let index = 3; index < pixels.length; index += 4) {
            visible += (pixels[index] ?? 0) >= VISIBLE_ALPHA ? 1 : 0;
        }
        return visible > 0 && visible / (pixels.length / 4) <= MAX_FILLED_SHARE;
    }

    // #endregion
}
