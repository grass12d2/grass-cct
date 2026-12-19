// ==================== LAYOUT: NAVBAR + DRAWER + SEARCH + FOOTER ====================
// Dựng khung chung cho mọi trang (không cần fetch component → chạy được cả với file://).
// Yêu cầu nạp trước: katex, i18n.js, main.js, math.js, ciphers.js
(function () {
    'use strict';

    const { t, pick } = I18N;
    const { CIPHERS, CATEGORIES, urlOf, basePrefix } = GrassCiphers;
    const esc = GrassCCT.escapeHtml;

    const DESKTOP = window.matchMedia('(min-width: 1024px)');

    // ==================== OS DETECTION (cho phím tắt ⌘K / Ctrl+K) ====================
    (function detectOS() {
        const isIPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
        const isMac = /Mac|iPhone|iPod/.test(navigator.platform) || isIPadOS;
        document.documentElement.classList.add(isMac ? 'os-mac' : 'os-other');
    })();

    // ==================== THEME ====================
    function isDark() {
        return document.documentElement.classList.contains('dark');
    }

    function updateThemeIcon() {
        const icon = document.getElementById('theme-icon');
        if (icon) icon.className = 'fas ' + (isDark() ? 'fa-sun' : 'fa-moon') + ' text-lg';
    }

    function toggleTheme() {
        document.documentElement.classList.toggle('dark');
        try { localStorage.setItem('theme', isDark() ? 'dark' : 'light'); } catch (e) { }
        updateThemeIcon();
    }

    // ==================== TEMPLATES ====================
    function brandHTML() {
        const home = basePrefix() + 'index.html';
        return `
        <a href="${home}" class="group flex items-center gap-2.5 min-w-0">
            <span class="flex flex-col leading-none min-w-0">
                <span class="text-lg font-black tracking-tight text-fg group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors">Grass <span class="text-green-700 dark:text-green-400">CCT</span></span>
                <span class="hidden sm:block mt-0.5 text-2xs font-bold tracking-wide text-muted truncate" data-i18n="brand.full"></span>
            </span>
        </a>`;
    }

    function navbarHTML() {
        const langOpts = I18N.LANGS.map(l => `
            <button type="button" data-lang="${l}" role="menuitemradio"
                class="lang-opt w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg text-left text-fg-2 hover:bg-hover">
                <span class="w-7 text-2xs font-extrabold tracking-wider text-muted">${I18N.LANG_META[l].short}</span>
                <span class="flex-1">${I18N.LANG_META[l].label}</span>
                <i class="lang-check fas fa-check text-brand text-xs"></i>
            </button>`).join('');
        const kbd = 'h-5.5 items-center gap-0.5 text-2xs font-semibold text-muted bg-surface border border-line rounded-md px-1.5 leading-none';
        // Phím Command dạng SVG, cỡ theo em để cao bằng chữ in hoa K bên cạnh
        const cmdIcon = '<svg class="size-[0.72em]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3"/></svg>';

        return `
<nav id="site-nav" class="relative z-40 flex-shrink-0 bg-surface/90 backdrop-blur border-b border-line">
    <div class="h-14 sm:h-16 px-2 sm:px-4 flex items-center gap-1 sm:gap-3">
        <button id="tools-toggle" type="button" class="nav-btn" data-i18n-attr="aria-label:nav.menu;title:nav.collapse" aria-controls="sidebar" aria-expanded="false">
            <i class="fas fa-bars text-lg"></i>
        </button>
        <div class="min-w-0 mr-2">${brandHTML()}</div>

        <button id="search-trigger" type="button"
            class="hidden md:flex flex-1 max-w-md mx-auto items-center gap-3 px-4 py-2 rounded-xl bg-subtle border border-line text-left text-[13px] text-muted hover:border-line-strong transition-colors">
            <i class="fas fa-search text-xs"></i>
            <span class="flex-1 truncate" data-i18n="nav.searchHint"></span>
            <kbd class="kbd-ctrl ${kbd}">Ctrl<span>K</span></kbd>
            <kbd class="kbd-mac ${kbd}" aria-label="Command K">${cmdIcon}<span>K</span></kbd>
        </button>

        <div class="ml-auto md:ml-0 flex items-center gap-0.5 sm:gap-1">
            <button id="search-mobile-trigger" type="button" class="nav-btn md:hidden" data-i18n-attr="aria-label:nav.search">
                <i class="fas fa-search text-base"></i>
            </button>

            <div class="relative" id="lang-menu">
                <button id="lang-toggle" type="button" aria-haspopup="menu" aria-expanded="false" data-i18n-attr="aria-label:nav.language;title:nav.language"
                    class="h-10 inline-flex items-center gap-1.5 px-2.5 rounded-xl text-sm font-bold text-fg-2 hover:bg-hover transition-colors">
                    <i class="fas fa-globe text-base text-muted"></i>
                    <span id="lang-current">${I18N.LANG_META[I18N.lang].short}</span>
                    <i class="fas fa-chevron-down text-2xs text-muted"></i>
                </button>
                <div id="lang-list" role="menu"
                    class="hidden absolute right-0 mt-2 w-48 p-1.5 rounded-xl bg-surface border border-line shadow-xl z-50">
                    ${langOpts}
                </div>
            </div>

            <button id="theme-toggle" type="button" class="nav-btn" data-i18n-attr="aria-label:nav.theme;title:nav.theme">
                <i id="theme-icon" class="fas fa-moon text-lg"></i>
            </button>
        </div>
    </div>
</nav>`;
    }

    // Thanh bên: cột cố định trên desktop (≥1024px), ngăn kéo trượt trên mobile/tablet
    function sidebarHTML() {
        return `
<div id="sidebar-backdrop" class="fixed inset-0 z-40 bg-gray-950/50 opacity-0 pointer-events-none transition-opacity duration-300"></div>
<aside id="sidebar" tabindex="-1"
    class="flex flex-col min-h-0 bg-surface border-r border-line outline-none">
    <div class="sidebar-mobile-only flex-shrink-0 flex items-center justify-between gap-2 h-14 px-3 border-b border-line">
        ${brandHTML()}
        <button id="sidebar-close" type="button" class="nav-btn" data-i18n-attr="aria-label:nav.close;title:nav.close"><i class="fas fa-xmark text-lg"></i></button>
    </div>
    <nav id="sidebar-body" class="flex-1 min-h-0 overflow-y-auto px-3 pt-2 pb-4"></nav>
    <div class="flex-shrink-0 border-t border-line px-4 py-3 text-center">
        <p class="text-xs font-semibold text-muted">© <span class="current-year"></span> Grass CCT</p>
    </div>
</aside>`;
    }

    function sidebarBodyHTML() {
        const p = basePrefix();
        const link = (href, icon, color, label) => `
            <a href="${href}" class="side-link">
                <span class="side-icon accent-${color}"><i class="fas ${icon}" aria-hidden="true"></i></span>
                <span class="flex-1 min-w-0 leading-snug line-clamp-2">${esc(label)}</span>
            </a>`;

        const groups = CATEGORIES.map(cat => {
            const list = CIPHERS.filter(c => c.cat === cat);
            const items = list.map(c => link(urlOf(c), c.icon, c.color, pick(c.name))).join('');
            return `
                <div class="side-section"><span>${esc(t('cat.' + cat))}</span><span class="font-bold tabular-nums">${list.length}</span></div>
                <div class="space-y-0.5">${items}</div>`;
        }).join('');

        const conv = [
            ['fa-right-left', 'conv.yo'],
            ['fa-grip', 'conv.groups'],
            ['fa-font', 'conv.letters'],
            ['fa-keyboard', 'conv.spaces'],
        ].map(([icon, key]) => `
            <li class="flex items-start gap-2.5"><i class="fas ${icon} w-4 mt-0.5 text-center text-brand"></i><span>${esc(t(key))}</span></li>`).join('');

        return `
            <div class="side-section"><span>${esc(t('nav.general'))}</span></div>
            <div class="space-y-0.5">
                ${link(p + 'index.html', 'fa-house', 'green', t('nav.home'))}
                ${link(p + 'pages/try.html', 'fa-flask', 'sky', t('nav.try'))}
                ${link(p + 'about.html', 'fa-circle-info', 'slate', t('nav.about'))}
            </div>
            ${groups}
            <div class="mt-5 rounded-xl border border-line bg-subtle p-3.5">
                <p class="mb-2 text-xs font-semibold text-fg-2">${esc(t('nav.conventions'))}</p>
                <ul class="space-y-1.5 text-xs text-fg-2">${conv}</ul>
            </div>`;
    }

    // Hộp tìm kiếm: <dialog> gốc + showModal() (bẫy focus, Esc, top layer do trình duyệt lo),
    // combobox/listbox theo ARIA; hiệu ứng mở/đóng bằng open:, starting:, transition-discrete.
    function searchHTML() {
        const kbd = 'inline-flex min-w-6 h-6 items-center justify-center rounded-md border border-line bg-surface px-1.5 font-mono text-2xs font-semibold text-fg-2';
        return `
<dialog id="search-dialog" closedby="any" aria-labelledby="search-title"
    class="group fixed inset-0 z-[200] m-0 size-full max-h-none max-w-none overflow-y-auto bg-transparent p-3 pt-[8vh] sm:p-6 sm:pt-[12vh]
           transition-[display,overlay] duration-150 transition-discrete
           backdrop:bg-gray-950/50 backdrop:backdrop-blur-sm backdrop:opacity-0 backdrop:transition-[opacity,display,overlay] backdrop:duration-150 backdrop:transition-discrete
           open:backdrop:opacity-100 starting:open:backdrop:opacity-0">
    <div id="search-panel" tabindex="-1" class="mx-auto flex max-h-[80vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl outline-none bg-surface shadow-2xl ring-1 ring-gray-950/5 dark:ring-white/10
                scale-95 opacity-0 transition duration-150 ease-out group-open:scale-100 group-open:opacity-100 starting:group-open:scale-95 starting:group-open:opacity-0">
        <h2 id="search-title" class="sr-only" data-i18n="nav.search"></h2>

        <div class="grid shrink-0 grid-cols-1 border-b border-line">
            <input id="search-input" type="text" role="combobox" aria-expanded="true" aria-controls="search-options" aria-autocomplete="list"
                autocomplete="off" spellcheck="false" data-i18n-attr="placeholder:nav.searchPlaceholder"
                class="col-start-1 row-start-1 h-14 w-full bg-transparent pr-20 pl-12 text-base text-fg outline-none placeholder:text-muted" />
            <i class="fas fa-magnifying-glass pointer-events-none col-start-1 row-start-1 ml-4.5 self-center text-brand" aria-hidden="true"></i>
            <div class="col-start-1 row-start-1 mr-3 flex items-center gap-1.5 self-center justify-self-end">
                <button id="search-clear" type="button" hidden data-i18n-attr="aria-label:search.clear"
                    class="inline-flex size-7 items-center justify-center rounded-lg text-muted hover:bg-hover hover:text-fg">
                    <i class="fas fa-circle-xmark" aria-hidden="true"></i>
                </button>
                <button type="button" data-search-close data-i18n-attr="aria-label:nav.close"
                    class="${kbd} cursor-pointer hover:text-fg">ESC</button>
            </div>
        </div>

        <ul id="search-options" role="listbox" data-i18n-attr="aria-label:nav.search"
            class="min-h-0 flex-1 scroll-py-10 overflow-y-auto overscroll-contain p-2 empty:hidden"></ul>

        <div id="search-empty" hidden class="px-6 py-12 text-center">
            <i class="fas fa-magnifying-glass-minus text-3xl text-line-strong" aria-hidden="true"></i>
            <p id="search-empty-text" class="mt-4 text-sm font-semibold text-fg"></p>
            <p class="mt-1 text-xs text-muted" data-i18n="search.try"></p>
        </div>

        <div class="flex shrink-0 items-center justify-between gap-3 border-t border-line bg-subtle px-4 py-2.5 text-xs text-muted">
            <div class="hidden items-center gap-4 sm:flex">
                <span class="flex items-center gap-1"><kbd class="${kbd}">↑</kbd><kbd class="${kbd}">↓</kbd><span class="ml-1" data-i18n="search.move"></span></span>
                <span class="flex items-center gap-1"><kbd class="${kbd}">↵</kbd><span class="ml-1" data-i18n="search.open"></span></span>
            </div>
            <span id="search-count" class="ml-auto tabular-nums" aria-live="polite"></span>
        </div>
    </div>
</dialog>`;
    }

    function footerHTML() {
        return `
<footer id="site-footer" class="mt-auto border-t border-line text-center text-muted py-6 px-4">
    <p class="text-sm"><span data-i18n="footer.made"></span> <i class="fas fa-heart text-red-500"></i> <span data-i18n="footer.by"></span></p>
    <p class="text-xs mt-1">© <span class="current-year"></span> Grass CCT. <span data-i18n="footer.rights"></span></p>
</footer>`;
    }

    // ==================== SIDEBAR ====================
    // Mobile/tablet: ngăn kéo (mở/đóng). Desktop: cột cố định, nút menu thu gọn/mở rộng (ghi nhớ).
    function drawerOpen() {
        const d = document.getElementById('sidebar');
        return !!d && !DESKTOP.matches && d.classList.contains('is-open');
    }

    function setDrawer(open) {
        const sidebar = document.getElementById('sidebar');
        const backdrop = document.getElementById('sidebar-backdrop');
        if (!sidebar || !backdrop) return;
        if (DESKTOP.matches) open = false;
        sidebar.classList.toggle('is-open', open);
        backdrop.classList.toggle('opacity-0', !open);
        backdrop.classList.toggle('pointer-events-none', !open);
        syncToggle();
        if (open) sidebar.focus({ preventScroll: true });
    }

    function setCollapsed(collapsed) {
        document.documentElement.classList.toggle('sidebar-collapsed', collapsed);
        try { localStorage.setItem('sidebar', collapsed ? 'collapsed' : 'open'); } catch (e) { }
        syncToggle();
    }

    function syncToggle() {
        const toggle = document.getElementById('tools-toggle');
        if (!toggle) return;
        const expanded = DESKTOP.matches
            ? !document.documentElement.classList.contains('sidebar-collapsed')
            : drawerOpen();
        toggle.setAttribute('aria-expanded', String(expanded));
    }

    function onMenuToggle() {
        if (DESKTOP.matches) setCollapsed(!document.documentElement.classList.contains('sidebar-collapsed'));
        else setDrawer(!drawerOpen());
    }

    function renderSidebar() {
        const body = document.getElementById('sidebar-body');
        if (!body) return;
        body.innerHTML = sidebarBodyHTML();
        highlightActive();
    }

    function highlightActive() {
        const current = (window.location.pathname.split('/').pop() || 'index.html');
        let activeEl = null;
        document.querySelectorAll('#sidebar-body a[href]').forEach(a => {
            const page = (a.getAttribute('href') || '').split('/').pop();
            const active = page === current || (current === '' && page === 'index.html');
            if (active) { a.setAttribute('aria-current', 'page'); activeEl = a; } else a.removeAttribute('aria-current');
        });
        return activeEl;
    }

    // ==================== SEARCH ====================
    const search = { matches: [], index: -1 };
    const dialog = () => document.getElementById('search-dialog');
    const searchInput = () => document.getElementById('search-input');

    function fold(s) {
        return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    }

    function haystack(c) {
        const texts = [...Object.values(c.name), ...Object.values(c.desc), ...Object.values(c.tag)].map(GrassMath.plain);
        return fold([c.id, c.keywords, ...texts].join(' '));
    }

    function isSearchOpen() {
        const d = dialog();
        return !!(d && d.open);
    }

    function openSearch() {
        const d = dialog();
        if (!d || d.open) return;
        setDrawer(false);
        setLangMenu(false);
        const input = searchInput();
        input.value = '';
        document.getElementById('search-clear').hidden = true;
        renderResults('');
        d.showModal();
        // Trên thiết bị cảm ứng: chưa focus ô nhập để bàn phím ảo không bật lên ngay,
        // chỉ hiện khi người dùng chạm vào ô nhập. Máy tính vẫn focus ô nhập để gõ luôn.
        if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
            const panel = document.getElementById('search-panel');
            panel.focus({ preventScroll: true });
        } else {
            input.focus();
        }
    }

    function closeSearch() {
        const d = dialog();
        if (d && d.open) d.close();
    }

    function optionHTML(c, i) {
        return `
                <li role="presentation">
                    <a id="search-opt-${i}" href="${urlOf(c)}" role="option" aria-selected="false" data-index="${i}" tabindex="-1"
                        class="group/opt flex items-center gap-3 rounded-xl px-3 py-2.5 outline-none select-none aria-selected:bg-brand-soft">
                        <span class="icon-badge accent-${c.color}"><i class="fas ${c.icon}" aria-hidden="true"></i></span>
                        <span class="min-w-0 flex-1">
                            <span class="block truncate text-sm font-bold text-fg group-aria-selected/opt:text-brand-ink">${esc(pick(c.name))}</span>
                            <span class="block truncate text-xs text-muted">${GrassMath.text(pick(c.desc))}</span>
                        </span>
                        <i class="fas fa-arrow-right text-xs text-brand-ink opacity-0 group-aria-selected/opt:opacity-100" aria-hidden="true"></i>
                    </a>
                </li>`;
    }

    function renderResults(query) {
        const list = document.getElementById('search-options');
        if (!list) return;
        const q = fold(query).trim();
        search.matches = [];

        // Gom theo nhóm (thứ tự nhóm như trong thanh bên)
        let html = '';
        CATEGORIES.forEach(cat => {
            const items = CIPHERS.filter(c => c.cat === cat && (!q || haystack(c).includes(q)));
            if (!items.length) return;
            html += `
            <li role="presentation">
                <h3 class="px-3 pt-3 pb-1.5 text-xs font-semibold text-muted">${esc(t('cat.' + cat))}</h3>
                <ul role="group" aria-label="${esc(t('cat.' + cat))}">${items.map(c => optionHTML(c, search.matches.push(c) - 1)).join('')}
                </ul>
            </li>`;
        });
        list.innerHTML = html;

        const none = !search.matches.length;
        document.getElementById('search-empty').hidden = !none;
        document.getElementById('search-empty-text').textContent = none ? t('search.none', { q: query }) : '';
        document.getElementById('search-count').textContent = none ? '' : t('search.count', { n: search.matches.length });
        select(none ? -1 : 0, false);
    }

    function select(i, scroll) {
        search.index = i;
        const input = searchInput();
        document.querySelectorAll('#search-options [role="option"]').forEach(el => {
            const on = Number(el.dataset.index) === i;
            el.setAttribute('aria-selected', String(on));
            if (on && scroll) el.scrollIntoView({ block: 'nearest' });
        });
        if (i >= 0) input.setAttribute('aria-activedescendant', 'search-opt-' + i);
        else input.removeAttribute('aria-activedescendant');
    }

    function bindSearch() {
        const d = dialog();
        const input = searchInput();
        const clear = document.getElementById('search-clear');

        input.addEventListener('input', () => {
            clear.hidden = !input.value;
            renderResults(input.value);
        });
        input.addEventListener('keydown', e => {
            const n = search.matches.length;
            if (!n) return;
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                select((search.index + (e.key === 'ArrowDown' ? 1 : -1) + n) % n, true);
            } else if (e.key === 'Home' || e.key === 'End') {
                if (input.value) return; // để Home/End di chuyển con trỏ trong ô nhập
                e.preventDefault();
                select(e.key === 'Home' ? 0 : n - 1, true);
            } else if (e.key === 'Enter' && search.index >= 0) {
                e.preventDefault();
                window.location.href = urlOf(search.matches[search.index]);
            }
        });
        clear.addEventListener('click', () => {
            input.value = '';
            clear.hidden = true;
            renderResults('');
            input.focus();
        });

        // Rê chuột chọn mục (pointermove để không nhảy khi danh sách tự cuộn bằng bàn phím)
        document.getElementById('search-options').addEventListener('pointermove', e => {
            const opt = e.target.closest('[role="option"]');
            if (opt && Number(opt.dataset.index) !== search.index) select(Number(opt.dataset.index), false);
        });

        // Bấm ra ngoài khung (vào nền của <dialog>) → đóng; dự phòng cho trình duyệt chưa hỗ trợ closedby
        d.addEventListener('click', e => {
            if (e.target === d || e.target.closest('[data-search-close]')) closeSearch();
        });
    }

    // ==================== LANGUAGE MENU ====================
    function setLangMenu(open) {
        const list = document.getElementById('lang-list');
        const btn = document.getElementById('lang-toggle');
        if (!list) return;
        list.classList.toggle('hidden', !open);
        btn.setAttribute('aria-expanded', String(open));
    }

    function refreshLangMenu() {
        const cur = document.getElementById('lang-current');
        if (cur) cur.textContent = I18N.LANG_META[I18N.lang].short;
        document.querySelectorAll('.lang-opt').forEach(b => {
            const on = b.dataset.lang === I18N.lang;
            b.setAttribute('aria-checked', String(on));
            b.querySelector('.lang-check').classList.toggle('invisible', !on);
            b.classList.toggle('font-semibold', on);
        });
    }

    // ==================== PAGE HEADER (trang riêng: Playfair, Cardano…) ====================
    // <header data-page-header="playfair"></header> → tiêu đề, icon, nhóm lấy từ danh mục
    function renderPageHeaders() {
        document.querySelectorAll('[data-page-header]').forEach(el => {
            const c = GrassCiphers.byId(el.dataset.pageHeader);
            if (!c) return;
            el.className = 'page-header';
            el.innerHTML = `
                <span class="page-header-icon accent-${c.color}"><i class="fas ${c.icon}"></i></span>
                <div class="min-w-0 flex-1">
                    <div class="flex flex-wrap items-center gap-2">
                        <h1 class="page-title">${esc(pick(c.name))}</h1>
                        <span class="chip">${esc(t('cat.' + c.cat))}</span>
                    </div>
                    <p class="page-subtitle">${GrassMath.text(pick(c.desc))}</p>
                </div>`;
            document.title = pick(c.name) + ' – Grass CCT';
        });
    }

    // ==================== HELPERS ====================
    function updateNavbarHeight() {
        const nav = document.getElementById('site-nav');
        if (nav) document.documentElement.style.setProperty('--navbar-height', Math.round(nav.getBoundingClientRect().height) + 'px');
    }

    function setVH() {
        document.documentElement.style.setProperty('--vh', (window.innerHeight * 0.01) + 'px');
    }

    // ==================== EVENTS ====================
    function bindEvents() {
        document.addEventListener('click', e => {
            const tgt = e.target;
            if (tgt.closest('#tools-toggle')) { onMenuToggle(); return; }
            if (tgt.closest('#sidebar-backdrop') || tgt.closest('#sidebar-close')) { setDrawer(false); return; }

            if (tgt.closest('#theme-toggle')) { toggleTheme(); return; }

            if (tgt.closest('#lang-toggle')) {
                setLangMenu(document.getElementById('lang-list').classList.contains('hidden'));
                return;
            }
            const opt = tgt.closest('.lang-opt');
            if (opt) { setLangMenu(false); I18N.setLang(opt.dataset.lang); return; }
            if (!tgt.closest('#lang-menu')) setLangMenu(false);

            if (tgt.closest('#search-trigger') || tgt.closest('#search-mobile-trigger')) openSearch();
        });

        document.addEventListener('keydown', e => {
            // Esc trong hộp tìm kiếm do <dialog> tự xử lý
            if (e.key === 'Escape' && !isSearchOpen()) {
                if (drawerOpen()) setDrawer(false);
                setLangMenu(false);
            }
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                isSearchOpen() ? closeSearch() : openSearch();
            }
        });

        window.addEventListener('resize', () => { setVH(); updateNavbarHeight(); });
        DESKTOP.addEventListener('change', () => { setDrawer(false); syncToggle(); });
        window.addEventListener('orientationchange', setVH);

        document.addEventListener('langchange', () => {
            refreshLangMenu();
            renderPageHeaders();
            const body = document.getElementById('sidebar-body');
            const top = body ? body.scrollTop : 0;
            renderSidebar();
            if (body) body.scrollTop = top;
            if (isSearchOpen()) renderResults(searchInput().value);
            document.querySelectorAll('.current-year').forEach(el => { el.textContent = new Date().getFullYear(); });
        });
    }

    // ==================== MOUNT ====================
    function mount() {
        const body = document.body;
        body.classList.add('flex', 'flex-col');
        const main = document.querySelector('body > main');

        // navbar ở trên; #app-shell = [sidebar | #scroll-container(main + footer)]
        body.insertAdjacentHTML('afterbegin', navbarHTML() + '<div id="app-shell">' + sidebarHTML() + '<div id="scroll-container"></div></div>');
        body.insertAdjacentHTML('beforeend', searchHTML());

        const scroller = document.getElementById('scroll-container');
        if (main) scroller.appendChild(main);
        scroller.insertAdjacentHTML('beforeend', footerHTML());

        document.querySelectorAll('.current-year').forEach(el => { el.textContent = new Date().getFullYear(); });

        renderSidebar();
        renderPageHeaders();
        refreshLangMenu();
        updateThemeIcon();
        syncToggle();

        // Đưa mục đang mở vào tầm nhìn trong thanh bên
        const active = document.querySelector('#sidebar-body [aria-current="page"]');
        if (active) active.scrollIntoView({ block: 'center' });

        I18N.apply(document);
        setVH();
        updateNavbarHeight();
        setTimeout(setVH, 200);
        bindEvents();
        bindSearch();
        initModeSwitch();
    }

    // ==================== MODE SWITCH (Mã hoá ↔ Giải mã) ====================
    // Một "thanh trượt" màu nằm sau 2 nút chế độ, trượt mượt sang nút đang chọn.
    // Tự theo dõi aria-pressed nên dùng chung cho mọi trang (kit, Playfair, Cardano…)
    // mà không phải sửa logic riêng của từng trang.
    const MODE_BTN = '[data-mode="encrypt"], [data-mode="decrypt"], #mode-encrypt, #mode-decrypt';
    const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function modeOf(btn) {
        return btn.dataset.mode || btn.id.replace('mode-', '');
    }

    function syncModeSeg(seg) {
        let thumb = seg.querySelector(':scope > .seg-thumb');
        if (!thumb) {
            thumb = document.createElement('span');
            thumb.className = 'seg-thumb';
            thumb.setAttribute('aria-hidden', 'true');
            seg.prepend(thumb);
            seg.classList.add('has-thumb');
            seg._ro = new ResizeObserver(() => syncModeSeg(seg));
            seg._ro.observe(seg);
        }
        const btn = seg.querySelector(':scope > [aria-pressed="true"]');
        if (!btn) { thumb.style.opacity = '0'; return; }
        const mode = modeOf(btn);
        const changed = seg._mode && seg._mode !== mode;
        thumb.dataset.mode = mode;
        thumb.style.opacity = '1';
        // Đo bằng getBoundingClientRect để giữ phần lẻ của pixel (offsetWidth bị làm tròn)
        const sr = seg.getBoundingClientRect(), br = btn.getBoundingClientRect();
        thumb.style.width = br.width + 'px';
        thumb.style.transform = `translateX(${br.left - sr.left - seg.clientLeft}px)`;
        // Lần đầu đặt vị trí thì không chạy hiệu ứng, chỉ bật transition sau đó
        if (!seg._mode) requestAnimationFrame(() => requestAnimationFrame(() => thumb.classList.add('is-ready')));
        seg._mode = mode;
        if (changed) animateModeContent(seg);
    }

    // Khung nhập/xuất hiện dần nhẹ khi đổi chế độ
    function animateModeContent(seg) {
        if (reduceMotion()) return;
        const root = seg.closest('#app, main, .page') || document;
        root.querySelectorAll('.io-grid').forEach(el => {
            el.animate(
                [{ opacity: 0.35, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }],
                { duration: 320, easing: 'cubic-bezier(.2,.7,.2,1)' }
            );
        });
    }

    function syncAllModeSegs() {
        const segs = new Set();
        document.querySelectorAll(MODE_BTN).forEach(b => { if (b.parentElement?.classList.contains('seg')) segs.add(b.parentElement); });
        segs.forEach(syncModeSeg);
    }

    function initModeSwitch() {
        let queued = false;
        const schedule = () => {
            if (queued) return;
            queued = true;
            requestAnimationFrame(() => { queued = false; syncAllModeSegs(); });
        };
        // Trang kit vẽ lại cả khung khi đổi ngôn ngữ → theo dõi cả thêm/bớt phần tử
        new MutationObserver(schedule).observe(document.body, {
            subtree: true, childList: true, attributes: true, attributeFilter: ['aria-pressed'],
        });
        if (document.fonts?.ready) document.fonts.ready.then(schedule);
        schedule();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mount);
    } else {
        mount();
    }
})();
