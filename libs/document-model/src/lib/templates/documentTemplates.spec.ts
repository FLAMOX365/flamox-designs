// #region Imports

import { designTemplates } from '@flamox365/design-model';
import { describe, expect, it } from 'vitest';
import { defaultDocumentDesign } from '../settings/defaultDocumentDesign.js';
import { documentDesignSettingsSchema } from '../settings/DocumentDesignSettings.js';
import { documentTemplateLook } from './documentTemplateLook.js';
import { documentTemplates } from './documentTemplates.js';

// #endregion

describe('documentTemplates', () => {
    it.each(designTemplates)('turns the template $id into settings a document accepts', ({ id, look }) => {
        const settings = { ...defaultDocumentDesign, ...documentTemplates[id], ...documentTemplateLook(look), showImage: false };

        expect(documentDesignSettingsSchema.safeParse(settings).success).toBe(true);
    });
});
