// ==================== THỬ TẤT CẢ: một câu với mọi thuật toán (pages/try.html) ====================
// Nạp cấu hình CipherKit của từng thuật toán (không dựng giao diện công cụ), chạy mã hoá với khoá mặc định
// và liệt kê kết quả theo nhóm. Bấm một dòng → mở công cụ với đúng câu vừa gõ (?text=…).
// Playfair và hai lưới Cardano có trang riêng (không qua CipherKit): mã nguồn của chúng được nạp trong
// một phạm vi riêng (xem loadIsolated) để dùng đúng hàm mã hoá của trang công cụ.
(function () {
    'use strict';
    const { t, pick } = I18N;
    const { CIPHERS, CATEGORIES, urlOf } = GrassCiphers;
    const esc = GrassCCT.escapeHtml;

    const cfgs = {};
    let ready = false;
    const BESPOKE_IDS = ['playfair', 'cardano', 'cardano-rect'];
    const KIT = CIPHERS.filter(c => !BESPOKE_IDS.includes(c.id)).map(c => c.id);
    const bespoke = {}; // id → { encrypt(text), keyHTML(), query() } sau khi nạp xong

    // Hình lưới thu nhỏ: ô đục lỗ tô màu chủ đạo của thuật toán
    function grilleHTML(template) {
        const cols = template[0].length;
        const cells = template.flat().map(h => `<span class="size-1.5 rounded-[1px] ${h ? 'bg-brand' : 'bg-line'}"></span>`).join('');
        return `<span class="inline-grid gap-px align-middle" style="grid-template-columns:repeat(${cols},minmax(0,1fr))" aria-hidden="true">${cells}</span>`;
    }

    function keyItem(label, valueHTML) {
        return `<span class="inline-flex items-center gap-1.5"><span>${esc(label)}:</span>${valueHTML}</span>`;
    }

    const DOT = '<span class="text-line-strong" aria-hidden="true">·</span>';
    const mono = v => `<span class="font-mono text-fg-2">${esc(v)}</span>`;

    const BESPOKE = {
        playfair: {
            names: 'buildPlayfairGrid, splitEncryptDigraphs, encryptPair, playfairState',
            setup(api) {
                const key = api.playfairState.key;
                const grid = api.buildPlayfairGrid(key);
                return {
                    encrypt: text => api.splitEncryptDigraphs(text)
                        .map(([a, b]) => api.encryptPair(grid, a, b).result.join('')).join(''),
                    keyHTML: () => keyItem(t('param.key'), mono(key)),
                    query: () => '',
                };
            },
        },
        cardano: {
            names: 'generateRandomTemplate, cardanoEncrypt, cardanoGridSize',
            setup(api) {
                const n = api.cardanoGridSize;
                // Lưới ngẫu nhiên như trang công cụ; truyền kèm khi mở trang để ra cùng kết quả
                const template = api.generateRandomTemplate(n);
                const holes = template.flat().map(h => (h ? 1 : 0)).join('');
                return {
                    encrypt: text => api.cardanoEncrypt(text, template).ciphertext,
                    keyHTML: () => keyItem(t('try.grille'), grilleHTML(template)) + DOT + `<span>${n}×${n}, ${esc(t('try.random'))}</span>`
                        + DOT + `<span>${esc(t('try.capacity', { n: n * n }))}</span>`,
                    query: () => '&holes=' + holes,
                };
            },
        },
        'cardano-rect': {
            names: 'generateRandomTemplate, cardanoEncrypt, cardanoGridRows, cardanoGridCols, loadOrderIndex',
            setup(api) {
                api.loadOrderIndex(); // cùng thứ tự vị trí đã lưu như trang công cụ
                const R = api.cardanoGridRows, C = api.cardanoGridCols;
                const template = api.generateRandomTemplate(R, C); // 6×10: lưới cố định mặc định
                return {
                    encrypt: text => api.cardanoEncrypt(text, template).ciphertext,
                    keyHTML: () => keyItem(t('try.grille'), grilleHTML(template)) + DOT + `<span>${R}×${C}</span>`
                        + DOT + `<span>${esc(t('try.capacity', { n: R * C }))}</span>`,
                    query: () => '',
                };
            },
        },
    };

    // Chạy mã nguồn của một trang riêng bên trong hàm: biến cấp cao nhất thành biến cục bộ (cardano.js và
    // cardano-rect.js trùng tên nhiều biến), còn `document` là bản giả để các trình nghe DOMContentLoaded /
    // langchange của trang công cụ không gắn vào trang này.
    async function loadIsolated(id, version) {
        const res = await fetch(`../js/${id}.js${version}`);
        if (!res.ok) throw new Error(res.status);
        const src = await res.text();
        const fakeDocument = {
            addEventListener() { }, removeEventListener() { },
            getElementById: () => null, querySelector: () => null, querySelectorAll: () => [],
        };
        const api = new Function('document', `${src}\n;return { ${BESPOKE[id].names} };`)(fakeDocument);
        bespoke[id] = BESPOKE[id].setup(api);
    }

    // Thu cấu hình thay vì dựng trang công cụ
    CipherKit.mount = cfg => {
        if (cfg.i18n) I18N.add(cfg.i18n);
        cfgs[cfg.id] = cfg;
    };

    const input = () => document.getElementById('try-input');
    let typed = null; // null = đang dùng câu mẫu (đổi theo ngôn ngữ)

    function defaults(cfg) {
        const p = {};
        (cfg.params || []).forEach(d => {
            let v = d.def;
            if ((d.type === 'letters' || d.type === 'digits') && !v) v = d.fallback ?? d.def;
            p[d.id] = Array.isArray(v) ? JSON.parse(JSON.stringify(v)) : v;
        });
        return p;
    }

    function encrypt(cfg, text) {
        const clean = cfg.prepare ? cfg.prepare(text, 'encrypt') : CipherKit.letters(text);
        if (!clean) return '';
        const raw = cfg.encrypt(clean, defaults(cfg), {});
        return cfg.format ? cfg.format(raw, 'encrypt') : GrassCCT.formatResult(raw);
    }

    // Khoá mặc định, ví dụ "Độ dịch k: 3", "Khoá: ТРАВА", ma trận K
    function keyHTML(cfg) {
        const p = defaults(cfg);
        return (cfg.params || []).map(d => {
            const v = p[d.id];
            const val = Array.isArray(v)
                ? GrassMath.tex(String.raw`\begin{pmatrix}` + v.map(r => r.join(' & ')).join(String.raw` \\ `) + String.raw`\end{pmatrix}`)
                : `<span class="font-mono text-fg-2">${esc(String(v))}</span>`;
            return `<span class="inline-flex items-center gap-1.5"><span>${GrassMath.text(t(d.label))}:</span>${val}</span>`;
        }).join('<span class="text-line-strong" aria-hidden="true">·</span>');
    }

    function rowHTML(c, text) {
        const cfg = cfgs[c.id];
        const bes = bespoke[c.id];
        let out;
        if (!ready) {
            out = '<span class="block h-5 w-40 max-w-full rounded bg-subtle animate-pulse"></span>';
        } else if (!cfg && !bes) {
            out = '<span class="text-sm text-muted">—</span>'; // không nạp được thuật toán
        } else {
            let res = '';
            try {
                res = bes ? GrassCCT.formatResult(bes.encrypt(text)) : encrypt(cfg, text);
            } catch (e) { res = ''; }
            out = res
                ? `<span class="block font-mono text-base sm:text-lg tracking-wider text-fg break-all line-clamp-2">${esc(res)}</span>`
                : `<span class="text-sm text-muted">${esc(t('try.empty'))}</span>`;
            const key = bes ? bes.keyHTML() : keyHTML(cfg);
            if (key) out += `<span class="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted">${key}</span>`;
        }
        const q = text.trim() ? '?text=' + encodeURIComponent(text.trim()) + (bes ? bes.query() : '') : '';
        const href = urlOf(c) + q;
        return `
            <li data-accent="${c.color}">
                <a href="${href}" class="group grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[17rem_minmax(0,1fr)_auto] items-center gap-x-5 gap-y-2 px-4 sm:px-5 py-4 hover:bg-hover focus-visible:bg-hover focus-visible:outline-none transition-colors">
                    <span class="flex items-start gap-3 min-w-0">
                        <span class="icon-badge !w-9 !h-9 !rounded-lg text-sm accent-${c.color}"><i class="fas ${c.icon}" aria-hidden="true"></i></span>
                        <span class="min-w-0">
                            <span class="block font-bold text-fg group-hover:text-brand-ink transition-colors">${esc(pick(c.name))}</span>
                            <span class="block text-xs text-muted leading-snug">${GrassMath.text(pick(c.desc))}</span>
                        </span>
                    </span>
                    <span class="col-span-2 row-start-2 md:col-span-1 md:row-start-auto min-w-0 pl-12 md:pl-0">${out}</span>
                    <i class="fas fa-arrow-right col-start-2 row-start-1 md:col-start-auto md:row-start-auto text-sm text-muted group-hover:text-brand-ink transition-colors" aria-hidden="true"></i>
                </a>
            </li>`;
    }

    function renderList() {
        const text = input().value;
        document.getElementById('try-list').innerHTML = CATEGORIES.map(cat => {
            const list = CIPHERS.filter(c => c.cat === cat);
            return `
                <section aria-labelledby="cat-${cat}">
                    <h2 id="cat-${cat}" class="mb-2 px-1 flex items-baseline gap-2 text-sm font-bold text-fg-2">
                        ${esc(t('cat.' + cat))}<span class="font-semibold text-muted tabular-nums">${list.length}</span>
                    </h2>
                    <ul class="panel divide-y divide-line overflow-hidden">${list.map(c => rowHTML(c, text)).join('')}</ul>
                </section>`;
        }).join('');
    }

    function render() {
        document.title = t('try.title') + ' – Grass CCT';
        document.getElementById('try-subtitle').textContent = t('try.subtitle', { n: CIPHERS.length });
        if (typed === null) input().value = t('try.sample');
        renderList();
    }

    let frame = 0;
    function onInput() {
        const el = input();
        GrassCCT.handleTextInputWithCursor(el, false);
        typed = el.value;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(renderList);
    }

    // Nạp các thuật toán sau khi trang đã hiện (cùng phiên bản ?v= với try.js)
    function loadCiphers() {
        const self = document.querySelector('script[src*="js/try.js"]');
        const v = self && self.src.includes('?') ? self.src.slice(self.src.indexOf('?')) : '';
        let left = KIT.length + BESPOKE_IDS.length;
        const done = () => { if (--left === 0) { ready = true; renderList(); } };
        BESPOKE_IDS.forEach(id => {
            loadIsolated(id, v).catch(e => console.error('[try] ' + id, e)).finally(done);
        });
        KIT.forEach(id => {
            const s = document.createElement('script');
            s.src = `../js/${id}.js${v}`;
            s.onload = done;
            s.onerror = done;
            document.body.appendChild(s);
        });
    }

    function init() {
        render();
        input().addEventListener('input', onInput);
        document.getElementById('try-reset').addEventListener('click', () => {
            typed = null;
            render();
            input().focus();
        });
        document.addEventListener('langchange', render);
        loadCiphers();
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
