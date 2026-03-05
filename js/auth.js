'use strict';
// ── Auth module ──
// Mock authentication using localStorage. Replace with real API calls in production.

const Auth = (() => {
    const KEY_USER = 'ob_user';

    function getUser() {
        try { return JSON.parse(localStorage.getItem(KEY_USER)); } catch { return null; }
    }

    function saveUser(user) { localStorage.setItem(KEY_USER, JSON.stringify(user)); }

    function clearUser() { localStorage.removeItem(KEY_USER); }

    // --- Modal control ---
    function showModal(mode = 'login') {
        const modal = document.getElementById('auth-modal');
        if (!modal) return;
        modal.classList.remove('hidden');
        showForm(mode);
    }

    function hideModal() {
        const modal = document.getElementById('auth-modal');
        modal?.classList.add('hidden');
        clearErrors();
    }

    function showForm(mode) {
        const loginForm = document.getElementById('auth-login-form');
        const regForm = document.getElementById('auth-register-form');
        const title = document.getElementById('auth-modal-title');
        if (mode === 'login') {
            loginForm?.classList.remove('hidden');
            regForm?.classList.add('hidden');
            if (title) title.setAttribute('data-i18n', 'auth.title.login'), title.textContent = t('auth.title.login');
        } else {
            loginForm?.classList.add('hidden');
            regForm?.classList.remove('hidden');
            if (title) title.setAttribute('data-i18n', 'auth.title.register'), title.textContent = t('auth.title.register');
        }
    }

    function clearErrors() {
        document.querySelectorAll('.auth-error').forEach(e => { e.textContent = ''; });
    }

    // --- Login ---
    function login(username, password) {
        if (!username || !password) { setError('auth-login-error', '请填写所有字段'); return false; }
        // Mock: any credentials accepted; in production, call API
        const user = { username, avatar: username[0].toUpperCase(), loginAt: Date.now() };
        saveUser(user);
        hideModal();
        updateTopBar();
        if (typeof showToast === 'function') showToast(t('toast.login-ok'));
        return true;
    }

    // --- Register ---
    function register(username, email, password) {
        if (!username || !email || !password) { setError('auth-register-error', '请填写所有字段'); return false; }
        if (password.length < 6) { setError('auth-register-error', '密码至少6位'); return false; }
        const user = { username, email, avatar: username[0].toUpperCase(), loginAt: Date.now() };
        saveUser(user);
        hideModal();
        updateTopBar();
        if (typeof showToast === 'function') showToast(t('toast.register-ok'));
        return true;
    }

    // --- Logout ---
    function logout() {
        clearUser();
        updateTopBar();
        if (typeof showToast === 'function') showToast(t('toast.logout-ok'));
    }

    // --- Update topbar UI ---
    function updateTopBar() {
        const user = getUser();
        const loginBtn = document.getElementById('auth-login-btn');
        const userArea = document.getElementById('auth-user-area');
        const avatar = document.getElementById('auth-avatar');
        const uname = document.getElementById('auth-username-display');
        if (!loginBtn || !userArea) return;
        if (user) {
            loginBtn.classList.add('hidden');
            userArea.classList.remove('hidden');
            if (avatar) avatar.textContent = user.avatar || '?';
            if (uname) uname.textContent = user.username;
        } else {
            loginBtn.classList.remove('hidden');
            userArea.classList.add('hidden');
        }
    }

    function setError(id, msg) {
        const el = document.getElementById(id);
        if (el) el.textContent = msg;
    }

    // --- Init (wire up HTML events) ---
    function init() {
        // Login button in topbar
        document.getElementById('auth-login-btn')?.addEventListener('click', () => showModal('login'));

        // Backdrop click closes modal
        document.getElementById('auth-modal-backdrop')?.addEventListener('click', hideModal);

        // Close button
        document.getElementById('auth-modal-close')?.addEventListener('click', hideModal);

        // Login form submit
        document.getElementById('auth-login-submit')?.addEventListener('click', () => {
            const u = document.getElementById('auth-login-user')?.value.trim();
            const p = document.getElementById('auth-login-pass')?.value;
            login(u, p);
        });

        // Register form submit
        document.getElementById('auth-register-submit')?.addEventListener('click', () => {
            const u = document.getElementById('auth-reg-user')?.value.trim();
            const e = document.getElementById('auth-reg-email')?.value.trim();
            const p = document.getElementById('auth-reg-pass')?.value;
            register(u, e, p);
        });

        // Switch forms
        document.getElementById('auth-goto-register')?.addEventListener('click', () => showForm('register'));
        document.getElementById('auth-goto-login')?.addEventListener('click', () => showForm('login'));

        // Logout
        document.getElementById('auth-logout-btn')?.addEventListener('click', logout);

        // User area click (show dropdown menu) — optional
        document.getElementById('auth-user-area')?.addEventListener('click', () => {
            logout(); // simple: click avatar = logout
        });

        // Enter key in password fields
        document.getElementById('auth-login-pass')?.addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('auth-login-submit')?.click(); });
        document.getElementById('auth-reg-pass')?.addEventListener('keydown', e => { if (e.key === 'Enter') document.getElementById('auth-register-submit')?.click(); });

        // Restore session
        updateTopBar();
    }

    return { init, showModal, hideModal, login, register, logout, getUser, updateTopBar };
})();
