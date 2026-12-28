// #region Imports

import { describe, expect, it } from 'vitest';
import { VideoLink } from './VideoLink.js';

// #endregion

describe('VideoLink', () => {
    it.each([
        ['https://www.youtube.com/watch?v=aqz-KE-bpKQ', 'https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ'],
        ['https://www.youtube.com/watch?list=abc&v=aqz-KE-bpKQ&t=3', 'https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ'],
        ['youtu.be/aqz-KE-bpKQ?t=3', 'https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ'],
        ['https://youtube.com/shorts/aqz-KE-bpKQ', 'https://www.youtube-nocookie.com/embed/aqz-KE-bpKQ'],
        ['https://vimeo.com/123456789', 'https://player.vimeo.com/video/123456789'],
    ])('reads %s', (value, embedUrl) => {
        expect(VideoLink.parse(value)?.embedUrl).toBe(embedUrl);
    });

    it.each([
        '',
        'https://example.com/watch?v=aqz-KE-bpKQ',
        'https://youtube.com.example.com/watch?v=aqz-KE-bpKQ',
        'https://example.com/?https://youtu.be/aqz-KE-bpKQ',
        'javascript:alert(1)//youtu.be/aqz-KE-bpKQ',
        'https://youtu.be/aqz-KE-bpKQ"onload="alert(1)',
    ])('ignores "%s"', (value) => {
        expect(VideoLink.parse(value)).toBeUndefined();
    });
});
