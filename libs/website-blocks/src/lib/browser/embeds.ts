/** Loads videos and maps of other providers only after a click on their button. */
document.addEventListener('click', ({ target }) => {
    const button = target instanceof Element ? target.closest('mosaik-button') : null;
    const embed = button?.closest<HTMLElement>('[data-embed]');
    if (!embed?.dataset['embed']?.startsWith('https://')) return;
    const frame = document.createElement('iframe');
    frame.src = embed.dataset['embed'];
    frame.title = embed.dataset['name'] ?? '';
    frame.allow = 'autoplay; fullscreen; picture-in-picture';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    // The picture stays below, so the block keeps its height.
    button?.replaceWith(frame);
    frame.focus({ preventScroll: true });
});
