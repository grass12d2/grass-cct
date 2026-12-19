// ==================== CIPHER KIT — khung trang mã hoá dùng chung ====================
// Mỗi trang thuật toán chỉ khai báo cấu hình; khung lo phần giao diện, i18n, nhập/xuất,
// bảng chi tiết (ngang/dọc), bảng tham chiếu và responsive.
//
// CipherKit.mount({
//   id: 'caesar',                          // khớp với GrassCiphers
//   i18n: { vi: {...}, en: {...}, ru: {...} },
//   rules: 'caesar.rules',                 // key i18n (HTML, cho phép $…$ / $$…$$ TeX)
//   math: { enc, dec, vars, extra, encCap, decCap, alphabet }  // công thức hiển thị bằng KaTeX (tuỳ chọn)
//   example: 'caesar.ex',                  // key i18n ví dụ tính từng bước (tuỳ chọn)
//   params: [ { id, type: 'int'|'select'|'letters'|'digits'|'matrix', ... } ],
//   encrypt(clean, p), decrypt(clean, p),  // clean = chuỗi chữ cái А–Я đã chuẩn hoá
//   steps(ctx) → { rows, items, note }     // bảng chi tiết (tuỳ chọn)
//   panels: [ { id, icon, title(ctx), toggle, render(ctx) } ]   // bảng phụ (tuỳ chọn)
//   info(ctx) → html                       // dòng thông tin dưới tham số (tuỳ chọn)
//   validate(p) → null | message           // kiểm tra tham số (tuỳ chọn)
//   input: { decrypt: 'polybius'|'numbers' } // kiểu ô nhập đặc biệt (tuỳ chọn)
//   countOut(result, mode) → số | null     // bộ đếm ô kết quả (null = ẩn) (tuỳ chọn)
// })
(function () {
    'use strict';

    const { t, pick } = I18N;
    const esc = GrassCCT.escapeHtml;
    const A = GrassCCT.RUSSIAN_ALPHABET; // 32 chữ, không có Ё
    const N = A.length;
    const MAX_STEPS = 300;

    const mod = (a, n = N) => ((a % n) + n) % n;

    // Nghịch đảo modulo (null nếu không tồn tại)
    function modInverse(a, n = N) {
        a = mod(a, n);
        for (let x = 1; x < n; x++) if ((a * x) % n === 1) return x;
        return null;
    }

    // Ё→Е, viết hoa, chỉ giữ А–Я
    function letters(text) {
        const s = GrassCCT.normalizeRussianText(String(text || '')).toUpperCase();
        let out = '';
        for (const ch of s) if (A.includes(ch)) out += ch;
        return out;
    }

    // Lọc giá trị ô nhập + giữ vị trí con trỏ
    function sanitizeField(el, filterFn) {
        const v = el.value;
        const pos = el.selectionStart == null ? v.length : el.selectionStart;
        const nv = filterFn(v);
        if (nv !== v) {
            const np = Math.min(filterFn(v.slice(0, pos)).length, nv.length);
            el.value = nv;
            try { el.setSelectionRange(np, np); } catch (e) { }
        }
        return nv;
    }

    function invalidChars(raw, isValid) {
        const bad = [];
        for (const ch of raw) {
            if (/\s/.test(ch)) continue;
            if (!isValid(ch)) bad.push(ch);
        }
        return [...new Set(bad)];
    }

    // Công thức: dùng module chung js/math.js
    const { tex, texify, rulesHTML } = GrassMath;
    const txt = GrassMath.text; // escape + dựng $…$

    // ==================== HELPERS DỰNG BẢNG ====================
    function cellHTML(c) {
        if (c == null) return '<td></td>';
        if (typeof c !== 'object') return `<td><span class="ch">${esc(c)}</span></td>`;
        if (c.raw !== undefined) return `<td class="${c.cls || ''}">${c.raw}</td>`; // HTML do caller tự escape
        const tone = c.tone ? ' tone-' + c.tone : '';
        const sub = c.sub !== undefined && c.sub !== '' ? `<span class="sub">${esc(c.sub)}</span>` : '';
        return `<td class="${c.cls || ''}"><span class="ch${tone}">${esc(c.ch)}</span>${sub}</td>`;
    }

    // Bảng chi tiết: rows = [{key, label}], items = [{[key]: cell}]
    function stepsTable(rows, items, vertical) {
        if (vertical) {
            let h = `<div class="table-wrap max-h-[480px]"><div class="table-frame"><table class="table-encrypt"><thead><tr>
                <th class="sticky top-0 z-10">${esc(t('detail.pos'))}</th>`;
            rows.forEach(r => { h += `<th class="sticky top-0 z-10">${txt(r.label)}</th>`; });
            h += '</tr></thead><tbody>';
            items.forEach((it, i) => {
                h += `<tr><td class="text-xs font-bold text-muted">${i + 1}</td>`;
                rows.forEach(r => { h += cellHTML(it[r.key]); });
                h += '</tr>';
            });
            return h + '</tbody></table></div></div>';
        }
        let h = `<div class="table-wrap"><div class="table-frame"><table class="table-encrypt"><thead><tr>
            <th class="row-label">${esc(t('detail.pos'))}</th>`;
        items.forEach((_, i) => { h += `<th>${i + 1}</th>`; });
        h += '</tr></thead><tbody>';
        rows.forEach(r => {
            h += `<tr><td class="row-label">${txt(r.label)}</td>`;
            items.forEach(it => { h += cellHTML(it[r.key]); });
            h += '</tr>';
        });
        return h + '</tbody></table></div></div>';
    }

    // Bảng ánh xạ 2 hàng (Caesar, Atbash, Affine…): from[i] → to[i]
    function mapTable(fromRow, toRow, labels, vertical, opts = {}) {
        const rows = [{ key: 'a', label: labels[0] }, { key: 'b', label: labels[1] }];
        const used = opts.used || new Set();
        const items = fromRow.map((ch, i) => ({
            a: { ch, sub: opts.subA ? opts.subA(i) : '', tone: 'plain', cls: used.has(ch) ? 'hi' : '' },
            b: { ch: toRow[i], sub: opts.subB ? opts.subB(i) : '', tone: 'cipher', cls: used.has(ch) ? 'hi' : '' },
        }));
        if (vertical) {
            let h = `<div class="table-wrap max-h-[480px]"><div class="table-frame"><table class="table-encrypt"><thead><tr>`;
            rows.forEach(r => { h += `<th class="sticky top-0 z-10">${txt(r.label)}</th>`; });
            h += '</tr></thead><tbody>';
            items.forEach(it => { h += '<tr>' + cellHTML(it.a) + cellHTML(it.b) + '</tr>'; });
            return h + '</tbody></table></div></div>';
        }
        let h = '<div class="table-wrap"><div class="table-frame"><table class="table-encrypt"><tbody>';
        rows.forEach(r => {
            h += `<tr><td class="row-label">${txt(r.label)}</td>`;
            items.forEach(it => { h += cellHTML(it[r.key]); });
            h += '</tr>';
        });
        return h + '</tbody></table></div></div>';
    }

    // Bảng dịch chuyển (tabula): header = bảng chữ cái, mỗi hàng 32 ô, ô hi được tô
    function tabula(rowsData, opts = {}) {
        const header = opts.header || A.split('');
        let h = `<div class="table-wrap max-h-[520px]"><div class="table-frame"><table class="table-encrypt text-xs"><thead><tr>
            <th class="row-label sticky top-0">${esc(opts.corner || '#')}</th>`;
        header.forEach(ch => { h += `<th class="sticky top-0 z-10 font-mono">${esc(ch)}</th>`; });
        h += '</tr></thead><tbody>';
        rowsData.forEach(r => {
            h += `<tr><td class="row-label font-mono">${esc(r.label)}</td>`;
            r.cells.forEach((ch, i) => {
                const cls = i === r.hi ? 'hi' : (r.hiCol === i ? 'col-hi' : '');
                h += `<td class="font-mono !px-1.5 ${cls}">${esc(ch)}</td>`;
            });
            h += '</tr>';
        });
        return h + '</tbody></table></div></div>';
    }

    // Lưới ô (hoán vị, ma trận…): grid = [[cell]], cell = string | {ch, cls}
    function cellGrid(grid, opts = {}) {
        const cols = Math.max(...grid.map(r => r.length), 1);
        let h = `<div class="scroll-x"><div class="cell-grid ${opts.compact ? 'cell-grid-compact' : ''}" style="grid-template-columns: repeat(${cols}, max-content);">`;
        grid.forEach(row => {
            for (let c = 0; c < cols; c++) {
                const cell = row[c];
                if (cell == null || cell === '') {
                    h += `<div class="cell cell-empty">${opts.emptyMark || ''}</div>`;
                } else if (typeof cell === 'object') {
                    const sub = cell.sub != null ? `<span class="absolute top-0 right-0.5 text-[9px] leading-tight font-semibold text-muted">${esc(String(cell.sub))}</span>` : '';
                    h += `<div class="cell ${sub ? 'relative' : ''} ${cell.cls || ''}" ${cell.title ? `title="${esc(cell.title)}"` : ''}>${esc(cell.ch)}${sub}</div>`;
                } else {
                    h += `<div class="cell">${esc(cell)}</div>`;
                }
            }
        });
        return h + '</div></div>';
    }

    function emptyState(msg) {
        return `<div class="py-8 text-center text-muted">
            <i class="fas fa-keyboard text-2xl mb-2 block text-line-strong"></i>
            <p class="text-sm">${txt(msg || t('detail.empty'))}</p></div>`;
    }

    // Nhãn hàng vào/ra theo chế độ
    function ioRows(mode) {
        return mode === 'encrypt'
            ? { in: t('row.plain'), out: t('row.cipher') }
            : { in: t('row.cipher'), out: t('row.plain') };
    }

    // ==================== MOUNT ====================
    function mount(cfg) {
        if (cfg.i18n) I18N.add(cfg.i18n);
        const meta = GrassCiphers.byId(cfg.id);
        const app = document.getElementById('app');

        const state = {
            mode: 'encrypt',
            text: '',
            vertical: false,
            p: {},
            rulesOpen: false,
        };
        (cfg.params || []).forEach(def => { state.p[def.id] = clone(def.def); });

        function clone(v) { return Array.isArray(v) ? JSON.parse(JSON.stringify(v)) : v; }

        // Giá trị hiệu lực (khoá rỗng → khoá mặc định)
        function params() {
            const out = {};
            (cfg.params || []).forEach(def => {
                let v = state.p[def.id];
                if ((def.type === 'letters' || def.type === 'digits') && !v) v = def.fallback ?? def.def;
                out[def.id] = v;
            });
            return out;
        }

        function inputKind() {
            return (cfg.input && cfg.input[state.mode]) || 'letters';
        }

        function prepare(text) {
            return cfg.prepare ? cfg.prepare(text, state.mode) : letters(text);
        }

        // ---------- Tham số ----------
        function paramHTML(def) {
            const label = `<label class="field-label" for="p-${def.id}">${txt(t(def.label))}</label>`;
            const v = state.p[def.id];
            switch (def.type) {
                case 'int': {
                    const slider = def.slider ? `
                        <div class="flex-1 min-w-[140px] sm:min-w-[200px] basis-full sm:basis-auto">
                            <input type="range" data-param="${def.id}" min="${def.min}" max="${def.max}" value="${v}" aria-label="${esc(GrassMath.plain(t(def.label)))}">
                            <div class="flex justify-between text-2xs text-muted mt-0.5 font-mono"><span>${def.min}</span>${def.min < 0 ? '<span>0</span>' : ''}<span>${def.max}</span></div>
                        </div>` : '';
                    return `<div class="field flex-wrap ${def.slider ? 'flex-1 min-w-[260px]' : ''}">
                        ${label}
                        <div class="stepper">
                            <button type="button" class="btn btn-soft btn-icon" data-step="-1" data-param="${def.id}" aria-label="−"><i class="fas fa-minus text-xs"></i></button>
                            <input id="p-${def.id}" type="number" inputmode="numeric" class="input input-num" data-param="${def.id}" value="${v}" min="${def.min}" max="${def.max}">
                            <button type="button" class="btn btn-soft btn-icon" data-step="1" data-param="${def.id}" aria-label="+"><i class="fas fa-plus text-xs"></i></button>
                        </div>
                        ${slider}
                    </div>`;
                }
                case 'select': {
                    const opts = def.options().map(o => `<option value="${o.value}" ${String(o.value) === String(v) ? 'selected' : ''}>${esc(o.label)}</option>`).join('');
                    return `<div class="field">${label}<select id="p-${def.id}" class="input !w-auto" data-param="${def.id}">${opts}</select></div>`;
                }
                case 'letters':
                case 'digits':
                    return `<div class="field flex-1 min-w-[220px]">${label}
                        <input id="p-${def.id}" type="text" class="input input-key" data-param="${def.id}" value="${esc(v)}"
                            placeholder="${esc(def.placeholder || def.fallback || '')}" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="characters"
                            ${def.type === 'digits' ? 'inputmode="numeric"' : ''}>
                    </div>`;
                case 'matrix': {
                    const n = def.size;
                    let cells = '';
                    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
                        cells += `<input type="number" inputmode="numeric" class="input input-num !w-14" data-param="${def.id}" data-r="${r}" data-c="${c}" value="${v[r][c]}" min="${def.min}" max="${def.max}" aria-label="${def.id}[${r + 1},${c + 1}]">`;
                    }
                    return `<div class="field">${label}
                        <div class="relative inline-grid gap-1.5 px-2 py-1 border-x-2 border-line-strong rounded-md" style="grid-template-columns: repeat(${n}, auto);">${cells}</div>
                    </div>`;
                }
            }
            return '';
        }

        // ---------- Khung trang ----------
        function renderShell() {
            const name = pick(meta.name);
            document.title = name + ' – Grass CCT';
            const panels = allPanels();

            app.innerHTML = `
                <header class="page-header">
                    <span class="page-header-icon accent-${meta.color}"><i class="fas ${meta.icon}"></i></span>
                    <div class="min-w-0 flex-1">
                        <div class="flex flex-wrap items-center gap-2">
                            <h1 class="page-title">${esc(name)}</h1>
                            <span class="chip">${esc(t('cat.' + meta.cat))}</span>
                        </div>
                        <p class="page-subtitle">${txt(pick(meta.desc))}</p>
                    </div>
                </header>

                <details class="rules" id="kit-rules" ${state.rulesOpen ? 'open' : ''}>
                    <summary><i class="fas fa-circle-info"></i><span>${esc(t('rules.title'))}</span><i class="fas fa-chevron-down rules-chevron"></i></summary>
                    <div class="rules-body">${rulesHTML(cfg)}</div>
                </details>

                <section class="panel panel-body space-y-4 sm:space-y-5">
                    <div class="toolbar">
                        <div class="seg self-start" role="group" aria-label="${esc(t('mode.label'))}">
                            <button type="button" data-mode="encrypt" aria-pressed="${state.mode === 'encrypt'}"><i class="fas fa-lock text-xs"></i>${esc(t('mode.encrypt'))}</button>
                            <button type="button" data-mode="decrypt" aria-pressed="${state.mode === 'decrypt'}"><i class="fas fa-lock-open text-xs"></i>${esc(t('mode.decrypt'))}</button>
                        </div>
                        ${(cfg.params || []).length ? `<div class="params">${cfg.params.map(paramHTML).join('')}</div>` : ''}
                    </div>
                    <div id="kit-info" class="empty:hidden"></div>

                    <div class="io-grid">
                        <div>
                            <div class="io-head">
                                <label for="kit-input" class="io-label" id="kit-in-label"></label>
                                <div class="io-actions">
                                    <button type="button" class="btn btn-ghost btn-sm" data-act="paste" title="${esc(t('io.paste'))}"><i class="fas fa-paste"></i><span class="btn-label">${esc(t('io.paste'))}</span></button>
                                    <button type="button" class="btn btn-ghost btn-sm" data-act="copy-in" title="${esc(t('io.copy'))}"><i class="fas fa-copy"></i><span class="btn-label">${esc(t('io.copy'))}</span></button>
                                    <button type="button" class="btn btn-danger btn-sm" data-act="clear" title="${esc(t('io.clear'))}"><i class="fas fa-trash-can"></i><span class="btn-label">${esc(t('io.clear'))}</span></button>
                                </div>
                            </div>
                            <textarea id="kit-input" class="input-area" spellcheck="false" autocorrect="off" autocapitalize="characters" autocomplete="off"></textarea>
                            <div class="io-foot"><span id="kit-in-count"></span></div>
                        </div>
                        <div>
                            <div class="io-head">
                                <label for="kit-output" class="io-label" id="kit-out-label"></label>
                                <div class="io-actions">
                                    <button type="button" class="btn btn-ghost btn-sm" data-act="swap" title="${esc(t('io.swapTitle'))}"><i class="fas fa-right-left"></i><span class="btn-label">${esc(t('io.swap'))}</span></button>
                                    <button type="button" class="btn btn-primary btn-sm" data-act="copy-out" title="${esc(t('io.copy'))}"><i class="fas fa-copy"></i><span class="btn-label">${esc(t('io.copy'))}</span></button>
                                </div>
                            </div>
                            <textarea id="kit-output" class="input-area" readonly spellcheck="false" placeholder="${esc(t('io.phResult'))}"></textarea>
                            <div class="io-foot"><span id="kit-out-count"></span></div>
                        </div>
                    </div>
                </section>

                ${panels.map(pn => `
                <section class="panel" id="panel-${pn.id}">
                    <div class="panel-head">
                        <h2 class="panel-title"><i class="fas ${pn.icon || 'fa-table'}"></i><span data-panel-title="${pn.id}"></span></h2>
                        ${pn.toggle ? `<button type="button" class="btn btn-soft btn-sm" data-act="view" title="${esc(t(state.vertical ? 'detail.toH' : 'detail.toV'))}">
                            <i class="fas ${state.vertical ? 'fa-grip-lines' : 'fa-grip-lines-vertical'}"></i><span class="btn-label">${esc(t(state.vertical ? 'detail.toH' : 'detail.toV'))}</span></button>` : ''}
                    </div>
                    <div class="panel-body" data-panel-body="${pn.id}"></div>
                </section>`).join('')}
            `;

            const input = document.getElementById('kit-input');
            input.value = state.text;
            update();
        }

        function allPanels() {
            const list = [];
            if (cfg.steps) {
                list.push({
                    id: 'detail', icon: 'fa-list-ol', toggle: true,
                    title: () => t('detail.title'),
                    render: ctx => {
                        if (!ctx.clean) return emptyState();
                        const res = cfg.steps(ctx);
                        if (!res || !res.items.length) return emptyState();
                        const items = res.items.slice(0, MAX_STEPS);
                        let h = stepsTable(res.rows, items, ctx.vertical);
                        const notes = [];
                        if (res.note) notes.push(t(res.note));
                        if (res.items.length > MAX_STEPS) notes.push(t('detail.truncated', { n: MAX_STEPS }));
                        if (notes.length) h += `<p class="note mt-2"><i class="fas fa-circle-info mr-1"></i>${notes.map(txt).join(' · ')}</p>`;
                        return h;
                    },
                });
            }
            return list.concat(cfg.panels || []);
        }

        // ---------- Cập nhật kết quả ----------
        function ctxOf() {
            const p = params();
            const clean = prepare(state.text);
            return { mode: state.mode, p, text: state.text, clean, vertical: state.vertical, isEnc: state.mode === 'encrypt' };
        }

        function update() {
            const input = document.getElementById('kit-input');
            const output = document.getElementById('kit-output');
            if (!input) return;
            const ctx = ctxOf();
            const isEnc = ctx.isEnc;

            document.getElementById('kit-in-label').textContent = t(isEnc ? 'io.plain' : 'io.cipher');
            document.getElementById('kit-out-label').textContent = t(isEnc ? 'io.cipher' : 'io.plain');
            input.placeholder = isEnc ? t(cfg.phPlain || 'io.phPlain') : t(cfg.phCipher || 'io.phCipher');

            const err = cfg.validate ? cfg.validate(ctx.p, ctx) : null;
            let result = '';
            if (!err && ctx.clean) {
                const raw = isEnc ? cfg.encrypt(ctx.clean, ctx.p, ctx) : cfg.decrypt(ctx.clean, ctx.p, ctx);
                result = cfg.format ? cfg.format(raw, state.mode) : (isEnc ? GrassCCT.formatResult(raw) : raw);
            }
            ctx.output = result;
            ctx.error = err;
            output.value = result;

            const countIn = cfg.count ? cfg.count(ctx.clean, state.mode) : letters(state.text).length;
            document.getElementById('kit-in-count').textContent = ctx.clean ? t('io.count', { n: countIn }) : '';
            const outLetters = cfg.countOut ? cfg.countOut(result, state.mode) : result.replace(/\s/g, '').length;
            document.getElementById('kit-out-count').textContent = result && outLetters != null ? t('io.count', { n: outLetters }) : '';

            const info = document.getElementById('kit-info');
            let infoHTML = '';
            if (err) infoHTML += `<div class="alert alert-error"><i class="fas fa-triangle-exclamation mt-0.5"></i><span>${txt(err)}</span></div>`;
            if (cfg.info) infoHTML += cfg.info(ctx) || '';
            info.innerHTML = infoHTML;

            allPanels().forEach(pn => {
                const titleEl = app.querySelector(`[data-panel-title="${pn.id}"]`);
                if (titleEl) titleEl.innerHTML = texify(pn.title(ctx));
                const body = app.querySelector(`[data-panel-body="${pn.id}"]`);
                if (body) body.innerHTML = err && !pn.showOnError ? emptyState(err) : pn.render(ctx);
            });
        }

        // ---------- Xử lý ô nhập chính ----------
        function sanitizeMain(showAlert) {
            const el = document.getElementById('kit-input');
            if (inputKind() === 'polybius') {
                sanitizePolybius(el, showAlert);
            } else if (inputKind() === 'numbers') {
                sanitizeNumbers(el, showAlert);
            } else {
                GrassCCT.handleTextInputWithCursor(el, showAlert);
            }
            state.text = el.value;
        }

        // Dãy số nguyên (Mã ma trận): giữ chữ số, dấu trừ, dấu cách, dấu phẩy
        function sanitizeNumbers(el, showAlert) {
            const raw = el.value;
            const ok = ch => /[\d\s,;\-−]/.test(ch);
            if (showAlert) {
                const bad = invalidChars(raw, ok);
                if (bad.length) {
                    const list = bad.slice(0, 5).join(', ') + (bad.length > 5 ? '…' : '');
                    GrassCCT.showMessage(t(cfg.numbersInvalidKey || 'msg.invalidChar', { c: list }), 'error');
                }
            }
            const pos = el.selectionStart == null ? raw.length : el.selectionStart;
            const nv = [...raw].filter(ok).join('');
            if (nv !== raw) {
                const np = [...raw.slice(0, pos)].filter(ok).length;
                el.value = nv;
                try { el.setSelectionRange(np, np); } catch (e) { }
            }
        }

        // Giải mã Polybius: chỉ nhận chữ số 1–6, tự chia cặp
        function sanitizePolybius(el, showAlert) {
            const raw = el.value;
            const filt = s => {
                const d = s.replace(/[^1-6]/g, '');
                return d.replace(/(\d\d)(?=\d)/g, '$1 ');
            };
            if (showAlert) {
                const bad = invalidChars(raw, ch => ch >= '1' && ch <= '6');
                if (bad.length) {
                    const list = bad.slice(0, 5).join(', ') + (bad.length > 5 ? '…' : '');
                    GrassCCT.showMessage(t(cfg.polybiusInvalidKey || 'msg.invalidChar', { c: list }), 'error');
                }
            }
            const pos = el.selectionStart == null ? raw.length : el.selectionStart;
            const digitsBefore = raw.slice(0, pos).replace(/[^1-6]/g, '').length;
            const nv = filt(raw);
            if (nv !== raw) {
                el.value = nv;
                // đặt con trỏ sau đúng số chữ số đã có trước nó
                let seen = 0, np = nv.length;
                if (digitsBefore === 0) np = 0;
                else for (let i = 0; i < nv.length; i++) {
                    if (/\d/.test(nv[i])) seen++;
                    if (seen === digitsBefore) { np = i + 1; break; }
                }
                try { el.setSelectionRange(np, np); } catch (e) { }
            }
        }

        // ---------- Xử lý ô tham số ----------
        function setIntParam(def, raw, fromChange) {
            let v = parseInt(raw, 10);
            if (isNaN(v)) { if (!fromChange) return; v = def.def; }
            let nv = def.normalize ? def.normalize(v) : Math.max(def.min, Math.min(def.max, v));
            if (fromChange && nv !== v) GrassCCT.showMessage(t('msg.normalized', { v: nv }), 'info');
            if (!fromChange && (v < def.min || v > def.max)) return; // đang gõ dở
            state.p[def.id] = nv;
            app.querySelectorAll(`[data-param="${def.id}"]`).forEach(el => {
                if (el.type === 'number' || el.type === 'range') {
                    if (el !== document.activeElement || fromChange || el.type === 'range') el.value = nv;
                }
            });
            update();
        }

        function onParamInput(el, isChange) {
            const def = cfg.params.find(d => d.id === el.dataset.param);
            if (!def) return;
            if (def.type === 'int') return setIntParam(def, el.value, isChange || el.type === 'range');
            if (def.type === 'select') { state.p[def.id] = def.parse ? def.parse(el.value) : el.value; return update(); }
            if (def.type === 'letters' || def.type === 'digits') {
                const isLetters = def.type === 'letters';
                const filter = isLetters ? letters : s => s.replace(/[^0-9]/g, '');
                if (!isChange) {
                    const raw = GrassCCT.normalizeRussianText(el.value).toUpperCase();
                    const bad = invalidChars(raw, ch => (isLetters ? A.includes(ch) : /[0-9]/.test(ch)));
                    if (bad.length) GrassCCT.showMessage(t(isLetters ? 'msg.invalidKey' : 'msg.invalidKeyDigits', { c: bad.join(', ') }), 'error');
                }
                state.p[def.id] = sanitizeField(el, filter);
                return update();
            }
            if (def.type === 'matrix') {
                const r = +el.dataset.r, c = +el.dataset.c;
                let v = parseInt(el.value, 10);
                if (isNaN(v)) { if (!isChange) return; v = 0; }
                const nv = def.mod === false ? Math.max(def.min, Math.min(def.max, v)) : mod(v, def.mod || N);
                if (isChange && nv !== v) { el.value = nv; }
                state.p[def.id][r][c] = nv;
                return update();
            }
        }

        // ---------- Sự kiện ----------
        app.addEventListener('input', e => {
            const el = e.target;
            if (el.id === 'kit-input') { sanitizeMain(true); update(); return; }
            if (el.dataset.param) onParamInput(el, false);
        });

        app.addEventListener('change', e => {
            const el = e.target;
            if (el.dataset.param && (el.type === 'number' || el.tagName === 'SELECT')) onParamInput(el, true);
        });

        app.addEventListener('toggle', e => {
            if (e.target.id === 'kit-rules') state.rulesOpen = e.target.open;
        }, true);

        app.addEventListener('click', e => {
            const modeBtn = e.target.closest('[data-mode]');
            if (modeBtn) {
                if (state.mode !== modeBtn.dataset.mode) setMode(modeBtn.dataset.mode);
                return;
            }
            const stepBtn = e.target.closest('[data-step]');
            if (stepBtn) {
                const def = cfg.params.find(d => d.id === stepBtn.dataset.param);
                let v = state.p[def.id] + parseInt(stepBtn.dataset.step, 10);
                if (def.wrapStep) v = def.wrapStep(v);
                setIntParam(def, Math.max(def.min, Math.min(def.max, v)), true);
                return;
            }
            const act = e.target.closest('[data-act]');
            if (!act) return;
            const input = document.getElementById('kit-input');
            const output = document.getElementById('kit-output');
            switch (act.dataset.act) {
                case 'paste': GrassCCT.pasteText(input); break;
                case 'copy-in': GrassCCT.copyText(input.value); break;
                case 'copy-out': GrassCCT.copyText(output.value); break;
                case 'clear':
                    input.value = '';
                    state.text = '';
                    update();
                    GrassCCT.showMessage(t('msg.cleared'), 'info');
                    break;
                case 'swap': {
                    const out = output.value;
                    setMode(state.mode === 'encrypt' ? 'decrypt' : 'encrypt', out);
                    break;
                }
                case 'view':
                    state.vertical = !state.vertical;
                    renderShell();
                    break;
            }
        });

        function setMode(mode, newText) {
            state.mode = mode;
            app.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
            const input = document.getElementById('kit-input');
            if (newText !== undefined) input.value = newText;
            sanitizeMain(false);
            update();
        }

        document.addEventListener('langchange', renderShell);

        // Văn bản mang sang từ trang chủ (?text=…): mở công cụ với đúng câu người dùng vừa gõ
        const carried = GrassCCT.urlParam('text');
        if (carried) state.text = carried;

        renderShell();
        if (state.text) { sanitizeMain(false); update(); }

        return { state, update, render: renderShell };
    }

    window.CipherKit = {
        A, N, mod, modInverse, letters, mount, tex, texify,
        stepsTable, mapTable, tabula, cellGrid, emptyState, ioRows,
    };
})();
