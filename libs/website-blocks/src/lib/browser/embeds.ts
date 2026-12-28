/** Loads videos and maps of other providers only after a click on their button. */
document.addEventListener('click', ({ target }) => {
    const embed = target instanceof Element && target.closest('mosaik-button') ? target.closest<HTMLElement>('[data-embed]') : null;
    if (!embed?.dataset['embed']?.startsWith('https://')) return;
    const frame = document.createElement('iframe');
    frame.src = embed.dataset['embed'];
    frame.title = embed.dataset['name'] ?? '';
    frame.allow = 'autoplay; fullscreen; picture-in-picture';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    embed.replaceChildren(frame);
    frame.focus();
});
