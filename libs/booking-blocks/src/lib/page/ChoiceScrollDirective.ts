// #region Imports

import { DestroyRef, Directive, ElementRef, inject, signal, type Signal } from '@angular/core';

// #endregion

/**
 * Position of the choices in view; the numbers count from one.
 *
 * @private
 */
export interface IChoiceScrollRange {
    readonly first: number;
    readonly last: number;
    readonly count: number;
}

/** The part of a `mosaik-scroll` the directive needs: the element that actually scrolls. */
interface IScrollHost extends HTMLElement {
    getScrollableElement?(): HTMLElement;
}

const EMPTY_RANGE: IChoiceScrollRange = { first: 0, last: 0, count: 0 };

/**
 * Turns a `mosaik-scroll` that holds one row of choices into a carousel: it reports which choices are in view and pages
 * to the next or previous ones. The scroll keeps its native scrolling and its fading edges, so swiping, the keyboard
 * and focus work as usual.
 *
 * @private
 */
@Directive({ selector: '[flamoxChoiceScroll]', exportAs: 'choiceScroll' })
export class ChoiceScrollDirective {
    // #region Fields

    private readonly _host = inject<ElementRef<IScrollHost>>(ElementRef).nativeElement;
    private readonly _range = signal<IChoiceScrollRange>(EMPTY_RANGE);
    private _frame = 0;

    // #endregion

    // #region Ctor

    public constructor() {
        const measure = (): void => this.schedule();
        const resize = new ResizeObserver(measure);
        const mutation = new MutationObserver(measure);
        resize.observe(this._host);
        mutation.observe(this._host, { childList: true, subtree: true });
        this._host.addEventListener('scroll', measure, { passive: true });
        this.schedule();

        inject(DestroyRef).onDestroy(() => {
            resize.disconnect();
            mutation.disconnect();
            this._host.removeEventListener('scroll', measure);
            cancelAnimationFrame(this._frame);
        });
    }

    // #endregion

    // #region Properties

    /** Which choices are in view, and where the visible part sits in the whole row. */
    public get range(): Signal<IChoiceScrollRange> {
        return this._range.asReadonly();
    }

    /** Whether choices are hidden at the start of the row. */
    public get hasPrevious(): boolean {
        return this._range().first > 1;
    }

    /** Whether choices are hidden at the end of the row. */
    public get hasNext(): boolean {
        const range = this._range();
        return range.last < range.count;
    }

    // #endregion

    // #region Methods

    /** Shows the choices before the ones in view. */
    public previous(): void {
        this.page(-1);
    }

    /** Shows the choices after the ones in view. */
    public next(): void {
        this.page(1);
    }

    private page(direction: 1 | -1): void {
        const [first, second] = this.items();
        if (!first || !second) {
            return;
        }
        const pitch = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
        const range = this._range();
        const inView = Math.max(1, range.last - range.first + 1);
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.scroller().scrollBy({ left: direction * inView * pitch, behavior: reduced ? 'auto' : 'smooth' });
    }

    private schedule(): void {
        cancelAnimationFrame(this._frame);
        this._frame = requestAnimationFrame(() => this._range.set(this.measure()));
    }

    private measure(): IChoiceScrollRange {
        const items = this.items();
        if (items.length === 0) {
            return EMPTY_RANGE;
        }
        const view = this.scroller().getBoundingClientRect();
        const visible = items
            .map((item, index) => ({ index, box: item.getBoundingClientRect() }))
            .filter(({ box }) => box.left >= view.left - 1 && box.right <= view.right + 1);
        const first = (visible[0]?.index ?? 0) + 1;
        const last = (visible.at(-1)?.index ?? 0) + 1;
        return { first, last, count: items.length };
    }

    /** The scrolling area inside the `mosaik-scroll`, or the host itself before the element is ready. */
    private scroller(): HTMLElement {
        return this._host.getScrollableElement?.() ?? this._host;
    }

    /** The choices of the row: the children of the choice group inside the scroll. */
    private items(): ReadonlyArray<HTMLElement> {
        const row = this._host.firstElementChild ?? this._host;
        return Array.from(row.children).filter((child): child is HTMLElement => child instanceof HTMLElement && child.offsetWidth > 0);
    }

    // #endregion
}
