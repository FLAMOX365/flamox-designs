// #region Imports

import type { DesignId, FontId, ShippedFontId } from '@flamox365/design-model';
import archivoUrl from '@fontsource-variable/archivo/index.css?url';
import bricolageGrotesqueUrl from '@fontsource-variable/bricolage-grotesque/index.css?url';
import dmSansUrl from '@fontsource-variable/dm-sans/index.css?url';
import interUrl from '@fontsource-variable/inter/index.css?url';
import manropeUrl from '@fontsource-variable/manrope/index.css?url';
import newsreaderUrl from '@fontsource-variable/newsreader/index.css?url';
import nunitoUrl from '@fontsource-variable/nunito/index.css?url';
import outfitUrl from '@fontsource-variable/outfit/index.css?url';
import plusJakartaSansUrl from '@fontsource-variable/plus-jakarta-sans/index.css?url';
import sourceSerifUrl from '@fontsource-variable/source-serif-4/index.css?url';
import articleUrl from '../styles/article.css?url';
import baseUrl from '../styles/base.css?url';
import classicUrl from '../styles/classic.css?url';
import compactUrl from '../styles/compact.css?url';
import focusUrl from '../styles/focus.css?url';
import magazineUrl from '../styles/magazine.css?url';
import splitUrl from '../styles/split.css?url';
import stageUrl from '../styles/stage.css?url';

// #endregion

const designUrls: Readonly<Record<DesignId, string>> = {
    stage: stageUrl,
    split: splitUrl,
    focus: focusUrl,
    magazine: magazineUrl,
    article: articleUrl,
    compact: compactUrl,
    classic: classicUrl,
};
const fontUrls: Readonly<Record<ShippedFontId, string>> = {
    archivo: archivoUrl,
    'bricolage-grotesque': bricolageGrotesqueUrl,
    'dm-sans': dmSansUrl,
    inter: interUrl,
    manrope: manropeUrl,
    newsreader: newsreaderUrl,
    nunito: nunitoUrl,
    outfit: outfitUrl,
    'plus-jakarta-sans': plusJakartaSansUrl,
    'source-serif-4': sourceSerifUrl,
};

/** Lists the style sheets of a website. Visitors load one design and at most two fonts. */
export function styleSheets(design: DesignId, webFonts: readonly FontId[]): string[] {
    return [...webFonts.flatMap((font) => (font in fontUrls ? fontUrls[font as ShippedFontId] : [])), baseUrl, designUrls[design]];
}
