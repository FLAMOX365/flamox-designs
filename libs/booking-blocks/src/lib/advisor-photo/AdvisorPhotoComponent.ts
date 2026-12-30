// #region Imports

import { Component, computed, input } from '@angular/core';
import { ImageComponent } from '@pixel-brewery/mosaik-elements-angular/components/image';

// #endregion

/**
 * Portrait of an advisor. Without a photo, or when it cannot be loaded, the initials take its place.
 *
 * @public
 */
@Component({
    selector: 'flamox-advisor-photo',
    templateUrl: './AdvisorPhotoComponent.html',
    styleUrl: './AdvisorPhotoComponent.scss',
    imports: [ImageComponent],
})
export class AdvisorPhotoComponent {
    // #region Fields

    /**
     * The name of the advisor.
     *
     * @public
     * @readonly
     */
    public readonly name = input.required<string>();

    /**
     * The complete address of the photo.
     *
     * @public
     * @readonly
     */
    public readonly avatarUrl = input<string | null>(null);

    protected readonly initials = computed(() =>
        this.name()
            .split(/\s+/u)
            .filter(Boolean)
            .map((part) => part[0])
            .slice(0, 2)
            .join(''),
    );

    // #endregion
}
