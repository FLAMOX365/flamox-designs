/** The immutable public repository and branch allowed to publish the design packages. */
export const releaseRepository = Object.freeze({
    id: 1515757773,
    fullName: 'FLAMOX365/flamox-designs',
    name: 'flamox-designs',
    defaultBranch: 'main',
});

/** The npm scope of every published package. GitHub Packages requires the lowercase repository owner. */
export const releaseScope = '@flamox365';

/** The fixed package family; every release publishes all of these at one version. */
export const releasePackageRoots = Object.freeze([
    'libs/booking-blocks',
    'libs/booking-model',
    'libs/design-model',
    'libs/document-blocks',
    'libs/document-model',
    'libs/email-blocks',
    'libs/email-model',
    'libs/website-blocks',
    'libs/website-model',
]);

/** The version of the very first release, before any version tag exists. */
export const firstReleaseVersion = '0.1.0';
