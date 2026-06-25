(function () {
    const input = document.getElementById('themeInput');
    if (!input) return;

    const STORAGE_KEY = 'theme';

    function getInitialTheme() {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) return saved;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        input.checked = theme === 'dark';
    }

    input.addEventListener('change', function () {
        const theme = input.checked ? 'dark' : 'light';
        applyTheme(theme);
        localStorage.setItem(STORAGE_KEY, theme);
    });

    applyTheme(getInitialTheme());
})();
