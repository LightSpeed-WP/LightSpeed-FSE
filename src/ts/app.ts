document.addEventListener('DOMContentLoaded', () => {
    const toggles = document.querySelectorAll('[data-nav-toggle]');

    toggles.forEach((toggle) => {
        const button = toggle as HTMLElement;
        const targetSelector = button.getAttribute('data-target');

        if (!targetSelector) {
            return;
        }

        const target = document.querySelector(targetSelector);

        if (!target) {
            return;
        }

        button.addEventListener('click', () => {
            const isExpanded = button.getAttribute('aria-expanded') === 'true';

            button.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');

            if (isExpanded) {
                target.classList.remove('is-open');
            } else {
                target.classList.add('is-open');
            }
        });
    });
});
