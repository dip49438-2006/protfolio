const THEME_KEY = 'portfolioAdminTheme';
        const AUTH_KEY = 'portfolioAdminAuth';
        const form = document.getElementById('admin-login-form');
        const usernameInput = document.getElementById('admin-username');
        const passwordInput = document.getElementById('admin-password');
        const statusText = document.getElementById('login-status');
        const themeToggle = document.getElementById('theme-toggle');
        const loader = document.getElementById('loader');
        const loaderText = document.getElementById('loader-text');

        function setTheme(mode) {
            document.body.setAttribute('data-theme', mode);
            localStorage.setItem(THEME_KEY, mode);
            themeToggle.setAttribute('aria-label', mode === 'light' ? 'Use dark mode' : 'Use light mode');
        }

        function getTheme() {
            const stored = localStorage.getItem(THEME_KEY);
            if (stored === 'light' || stored === 'dark') return stored;
            return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        }

        function showLoader(message) {
            if (message) loaderText.textContent = message;
            loader.hidden = false;
        }

        function hideLoader() {
            loader.hidden = true;
        }

        setTheme(getTheme());

        themeToggle.addEventListener('click', () => {
            const nextTheme = document.body.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            setTheme(nextTheme);
        });

        window.addEventListener('load', () => {
            setTimeout(hideLoader, 380);
        });

        if (sessionStorage.getItem(AUTH_KEY) === 'true') {
            showLoader('Session found. Opening dashboard...');
            setTimeout(() => {
                window.location.href = 'adminpanel.html';
            }, 500);
        }

        form.addEventListener('submit', (event) => {
            event.preventDefault();
            const username = usernameInput.value.trim();
            const password = passwordInput.value;

            if (!username || !password) {
                statusText.textContent = 'Please enter both username and password.';
                statusText.className = 'status error';
                return;
            }

            showLoader('Verifying credentials...');

            setTimeout(() => {
                if (username === 'dippal364' && password === '36442723023dip') {
                    sessionStorage.setItem(AUTH_KEY, 'true');
                    statusText.textContent = 'Login successful. Redirecting...';
                    statusText.className = 'status success';
                    loaderText.textContent = 'Authentication complete. Opening dashboard...';
                    setTimeout(() => {
                        window.location.href = 'adminpanel.html';
                    }, 500);
                    return;
                }

                hideLoader();
                statusText.textContent = 'Invalid username or password.';
                statusText.className = 'status error';
            }, 550);
        });
