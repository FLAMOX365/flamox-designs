// #region Imports

import '@angular/compiler';
import { getTestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';

// #endregion

// jsdom has none of them; the elements read them while they load or appear.
const ignore = (): void => undefined;
class SilentObserver {
    public readonly observe = ignore;
    public readonly unobserve = ignore;
    public readonly disconnect = ignore;
}
globalThis.ClipboardEvent ??= Event as unknown as typeof ClipboardEvent;
globalThis.ResizeObserver ??= SilentObserver;
globalThis.IntersectionObserver ??= SilentObserver as unknown as typeof IntersectionObserver;

// jsdom knows ElementInternals without the form methods; form controls report their value through them while they appear.
const internals: Partial<ElementInternals> = ElementInternals.prototype;
internals.setFormValue ??= ignore;
internals.setValidity ??= ignore;

getTestBed().initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
