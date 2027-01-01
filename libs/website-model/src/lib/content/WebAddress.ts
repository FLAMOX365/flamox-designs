const scheme = /^https?:\/\//iu;
const host = /^(?:[^.]+\.)+[a-z][a-z\d-]*[a-z\d]$/u;

/**
 * An address on the web that a person typed.
 *
 * @public
 */
export class WebAddress {
    // #region Methods

    /**
     * Reads an address with or without `https://` in front.
     *
     * @returns The complete address. Nothing for anything else, for example an incomplete address, a script or an address with a password.
     */
    public static parse(value: string): string | undefined {
        const text = value.trim();
        if (/^\/|\s|^$/u.test(text)) return undefined;
        try {
            const { href, hostname, username, password } = new URL(scheme.test(text) ? text : `https://${text}`);
            return host.test(hostname) && !username && !password ? href : undefined;
        } catch {
            return undefined;
        }
    }

    // #endregion
}
