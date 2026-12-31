/** Whether an address leads to a file, such as an operating manual, and not to a page of another website. */
export function leadsToFile(address: string): boolean {
    const path = address.replace(/[?#].*$/u, '').replace(/^[a-z]+:\/\/[^/]*/iu, '');
    return /\.(?!html?$|php$|aspx?$)[a-z0-9]{2,5}$/iu.test(path);
}
