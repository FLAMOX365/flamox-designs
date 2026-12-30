// #region Imports

import { Component, computed, input, resource } from '@angular/core';
import type { BookingBackground } from '@flamox365/booking-model';
import { Color, defaultDesign, findDesign } from '@flamox365/design-model';
import { TypographyDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/directives';
import { AvatarComponent } from '@pixel-brewery/mosaik-elements-angular/components/avatar';
import { IconComponent } from '@pixel-brewery/mosaik-elements-angular/components/icon';
import { IllustrationComponent } from '@pixel-brewery/mosaik-elements-angular/components/illustration';
import { ImageComponent } from '@pixel-brewery/mosaik-elements-angular/components/image';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { bookingDesigns } from '../designs/bookingDesigns.js';
import { LogoShape } from './LogoShape.js';

// #endregion

/**
 * Head of the pages: a moving gradient, a plain color or a picture, tinted with the color of the organization and arranged by the design.
 *
 * @private
 */
@Component({
    selector: 'flamox-booking-hero',
    templateUrl: './BookingHeroComponent.html',
    styleUrl: './BookingHeroComponent.scss',
    host: { '[attr.data-design]': 'design()' },
    imports: [AvatarComponent, IconComponent, IllustrationComponent, ImageComponent, TextComponent, TypographyDirective],
})
export class BookingHeroComponent {
    // #region Fields

    /** The name of the organization; empty while it is unknown. */
    public readonly organization = input('');
    public readonly headline = input('');
    public readonly text = input('');
    /** The address the booking is for; without one the head shows no address line. */
    public readonly place = input('');
    public readonly design = input<string>(defaultDesign.id);
    public readonly background = input<BookingBackground>('GRADIENT');
    /** The picture behind the head; without one a picture background falls back to the gradient. */
    public readonly imageUrl = input<string | null>(null);
    public readonly showLogo = input(true);
    public readonly logoUrl = input<string | null>(null);
    public readonly color = input<string | null>(null);

    protected readonly pictureUrl = computed(() => (this.background() === 'IMAGE' ? this.imageUrl() : null));
    protected readonly surface = computed(() => (this.pictureUrl() ? 'picture' : this.background() === 'SOLID' ? 'solid' : 'gradient'));
    protected readonly layout = computed(() => bookingDesigns[findDesign(this.design()).id]);
    protected readonly alignment = computed(() => (this.layout().hasCenteredHead ? 'center' : 'start'));
    /** Whether the color asks for white or for dark text; without a color the theme decides. */
    protected readonly tone = computed(() => {
        const color = Color.read(this.color());
        // Only the split head keeps its text on the main color beside the picture.
        if (this.surface() === 'picture' && !this.layout().hasTextOnMain) return 'dark';
        return color === null ? null : color.textColor() === Color.white ? 'dark' : 'bright';
    });
    /** Until the organization is known the gradient stays grey, so that no foreign color flashes up. */
    protected readonly isUnknown = computed(() => this.tone() === null && this.organization() === '');
    /** On the color a logo appears in black or white where its shape allows it. */
    protected readonly logoLook = computed(() => {
        if (this.canBeTinted.isLoading()) return 'pending';
        if (this.tone() === null || !this.canBeTinted.value()) return 'original';
        return this.tone() === 'dark' ? 'white' : 'black';
    });

    private readonly canBeTinted = resource({
        params: () => this.logoUrl() ?? undefined,
        loader: ({ params }) => LogoShape.canBeTinted(params),
    });

    // #endregion
}
