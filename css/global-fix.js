(function () {
    function fixHeight() {
        const el = document.querySelector('.fff_game_section');
        if (!el) return;

        el.style.setProperty('min-height', '100vh', 'important');
    }

    window.addEventListener('load', fixHeight);

    const observer = new MutationObserver(fixHeight);

    window.addEventListener('DOMContentLoaded', () => {
        const el = document.querySelector('.fff_game_section');
        if (el) {
            observer.observe(el, {
                attributes: true,
                attributeFilter: ['style']
            });
        }
    });
})();