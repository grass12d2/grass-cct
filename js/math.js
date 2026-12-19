// ==================== MATH — hiển thị công thức (KaTeX) dùng chung cho mọi trang ====================
// Quy ước: trong chuỗi i18n, công thức viết trong $…$ (trong dòng) hoặc $$…$$ (khối).
//   GrassMath.tex(src, display)   → HTML của một công thức
//   GrassMath.texify(html)        → thay $…$ trong chuỗi HTML tin cậy (từ điển) bằng công thức
//   GrassMath.text(str)           → escape chuỗi thường rồi dựng công thức trong $…$
//   GrassMath.rulesHTML(cfg)      → phần "Quy tắc": ý tưởng → công thức → ký hiệu → ví dụ
//   GrassMath.mountRules(el, cfg) → dựng phần quy tắc vào el và tự dựng lại khi đổi ngôn ngữ
// Yêu cầu nạp trước: katex.min.js (CDN), i18n.js, main.js
(function () {
    'use strict';

    const { t } = I18N;
    const esc = GrassCCT.escapeHtml;
    const A = GrassCCT.RUSSIAN_ALPHABET;

    // Nếu KaTeX không tải được (offline) → hiện mã TeX gốc, trang vẫn dùng được
    function tex(src, display = false) {
        if (window.katex) {
            try {
                return katex.renderToString(String(src), { displayMode: display, throwOnError: false, strict: 'ignore', output: 'htmlAndMathml' });
            } catch (e) { /* rơi xuống phương án dự phòng */ }
        }
        return `<code class="font-mono">${esc(src)}</code>`;
    }

    const TEX_RE = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;

    function texify(html) {
        return String(html).replace(TEX_RE, (_, block, inline) =>
            (block !== undefined ? `<div class="math-display">${tex(block.trim(), true)}</div>` : tex(inline.trim())));
    }

    // Chuỗi thường (không phải HTML) có thể chứa $…$
    function text(str) {
        return texify(esc(str));
    }

    // Bỏ cú pháp TeX để tìm kiếm / đặt title
    function plain(str) {
        return String(str).replace(/\\[a-zA-Z]+/g, ' ').replace(/[$\\{}^_]/g, '').replace(/\s+/g, ' ').trim();
    }

    // ---------- Phần "Quy tắc" có cấu trúc ----------
    const SYM = {
        P: ['P_i', 'sym.P'],
        C: ['C_i', 'sym.C'],
        i: ['i', 'sym.i'],
        K: ['K_j', 'sym.K'],
        m: ['m', 'sym.m'],
        x: ['x', 'sym.x'],
        L: ['L', 'sym.L'],
        G: ['G_i', 'sym.G'],
        mod: [String.raw`a \bmod 32`, 'sym.mod'],
    };

    function card(c, wide) {
        return `<div class="math-card${wide ? ' md:col-span-2' : ''}">
            <div class="math-card-label"><i class="fas ${c.icon || 'fa-equals'}"></i>${text(c.label)}</div>
            <div class="math-display">${tex(c.tex, true)}</div>
            ${c.cap ? `<p class="note">${text(t(c.cap))}</p>` : ''}
        </div>`;
    }

    function alphabetStrip() {
        let h = '<div class="table-wrap"><div class="table-frame"><table class="table-encrypt"><tbody><tr>';
        A.split('').forEach(ch => { h += `<td class="!px-1.5"><span class="ch tone-plain">${ch}</span></td>`; });
        h += '</tr><tr>';
        A.split('').forEach((_, i) => { h += `<td class="!px-1.5 !py-1"><span class="sub !text-xs">${i}</span></td>`; });
        return h + '</tr></tbody></table></div></div>';
    }

    // cfg: { rules, example, math: { enc, dec, encCap, decCap, extra[], cards[], vars[], alphabet } }
    //   cards (tuỳ chọn) thay cho cặp thẻ Mã hoá / Giải mã — dùng cho các mã hình học (Playfair, Cardano)
    function rulesHTML(cfg) {
        let h = `<div class="space-y-2">${texify(t(cfg.rules))}</div>`;
        const m = cfg.math;
        if (m) {
            const cards = m.cards
                ? m.cards.map(c => ({ ...c, label: t(c.label) }))
                : [
                    { icon: 'fa-lock', label: t('mode.encrypt'), tex: m.enc, cap: m.encCap },
                    { icon: 'fa-lock-open', label: t('mode.decrypt'), tex: m.dec, cap: m.decCap },
                ];
            const extra = (m.extra || []).map(e => ({ ...e, label: t(e.label) }));
            h += `<div class="math-section">
                <div class="math-heading">${esc(t('math.formulas'))}</div>
                <div class="math-grid">
                    ${cards.map(c => card(c, c.wide)).join('')}
                    ${extra.map(c => card(c, true)).join('')}
                </div>
            </div>`;
            const vars = (m.vars || []).map(v => (typeof v === 'string' ? SYM[v] : v));
            if (vars.length) {
                h += `<div class="math-section">
                    <div class="math-heading">${esc(t('math.vars'))}</div>
                    <div class="math-vars">${vars.map(([sym, key]) => `
                        <div class="math-var"><span class="math-var-sym">${tex(sym)}</span><span class="text-muted">—</span><span>${text(t(key))}</span></div>`).join('')}
                    </div>
                    ${m.alphabet === false ? '' : `<p class="note pt-1">${text(t('math.idxNote'))}</p>${alphabetStrip()}`}
                </div>`;
            }
        }
        if (cfg.example) {
            h += `<div class="math-section">
                <div class="math-heading">${esc(t('rules.example'))}</div>
                <div class="math-example">${texify(t(cfg.example))}</div>
            </div>`;
        }
        return h;
    }

    function mountRules(el, cfg) {
        if (typeof el === 'string') el = document.querySelector(el);
        if (!el) return;
        const render = () => { el.innerHTML = rulesHTML(cfg); };
        render();
        document.addEventListener('langchange', render);
    }

    // Mọi nội dung data-i18n-html đều được dựng công thức
    I18N.htmlFilter = texify;

    window.GrassMath = { tex, texify, text, plain, rulesHTML, mountRules, SYM };
})();
