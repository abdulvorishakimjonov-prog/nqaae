/* Home news list: only the arrows move the list (the wheel scrolls the page), one card
   at a time (card + 14px gap); the arrow that can't go further turns slate and is disabled. */
(() => {
    const root = document.querySelector('[data-news]');
    if (!root) return;

    const scroll = root.querySelector('[data-news-scroll]');
    const prev = root.querySelector('[data-news-prev]');
    const next = root.querySelector('[data-news-next]');
    if (!scroll || !prev || !next) return;

    const step = () => {
        const item = scroll.querySelector('.news-item');
        return item ? item.offsetHeight + parseFloat(getComputedStyle(scroll).rowGap || 0) : scroll.clientHeight;
    };

    const update = () => {
        const max = scroll.scrollHeight - scroll.clientHeight;
        prev.disabled = scroll.scrollTop <= 1;
        next.disabled = scroll.scrollTop >= max - 1;
    };

    prev.addEventListener('click', () => scroll.scrollBy({ top: -step(), behavior: 'smooth' }));
    next.addEventListener('click', () => scroll.scrollBy({ top: step(), behavior: 'smooth' }));
    scroll.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
})();
