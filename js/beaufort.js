// ==================== BEAUFORT (mới) ====================
// c_i = (k_i − p_i) mod 32 và p_i = (k_i − c_i) mod 32 → mã hoá ≡ giải mã
(function () {
    'use strict';
    const { A, mod, tabula, ioRows } = CipherKit;
    const { t } = I18N;
    const esc = GrassCCT.escapeHtml;
    const MAX_ROWS = 64;
    const DEFAULT_KEY = 'ТРАВА';

    function beaufort(s, key) {
        let out = '';
        for (let i = 0; i < s.length; i++) {
            const k = A.indexOf(key[i % key.length]);
            out += A[mod(k - A.indexOf(s[i]))];
        }
        return out;
    }

    const keyRow = k => A.split('').map((_, col) => A[mod(k - col)]);

    CipherKit.mount({
        id: 'beaufort',
        rules: 'beaufort.rules',
        example: 'beaufort.ex',
        math: {
            enc: String.raw`C_i = (K_{i \bmod m} - P_i) \bmod 32`,
            dec: String.raw`P_i = (K_{i \bmod m} - C_i) \bmod 32`,
            vars: ['P', 'C', 'K', 'm', 'mod'],
        },
        i18n: {
            vi: {
                'beaufort.rules': `<p>Biến thể của Vigenère: thay vì cộng, ta lấy <strong>chữ khoá trừ đi chữ văn bản</strong> $\\pmod{32}$. Khoá lặp lại theo chu kỳ.</p>
<p>Hai công thức có cùng dạng, nên mã hoá và giải mã <strong>giống hệt nhau</strong> (mã tự nghịch đảo).</p>`,
                'beaufort.ex': `<p>Khoá <code>ТРАВА</code>, bản rõ <code>ПРИВЕТ</code>:</p>
<ul><li>$i = 0$: Т − П → $(18 - 15) \\bmod 32 = 3$ → Г</li><li>$i = 2$: А − И → $(0 - 8) \\bmod 32 = 24$ → Ш</li><li>Giải mã Г với khoá Т: $(18 - 3) \\bmod 32 = 15$ → П</li></ul>
<p>Kết quả: <code>ГАШАЫА</code>.</p>`,
                'beaufort.calc': '$K - x$',
                'beaufort.keyInfo': 'Khoá {key} — {n} ký tự',
                'beaufort.tabula': 'Bảng Beaufort theo từng bước',
            },
            en: {
                'beaufort.rules': `<p>A Vigenère variant: instead of adding, we <strong>subtract the text letter from the key letter</strong> $\\pmod{32}$. The key repeats periodically.</p>
<p>Both formulas have the same form, so encryption and decryption are <strong>identical</strong> (the cipher is self-inverse).</p>`,
                'beaufort.ex': `<p>Key <code>ТРАВА</code>, plaintext <code>ПРИВЕТ</code>:</p>
<ul><li>$i = 0$: Т − П → $(18 - 15) \\bmod 32 = 3$ → Г</li><li>$i = 2$: А − И → $(0 - 8) \\bmod 32 = 24$ → Ш</li><li>Decrypting Г with key Т: $(18 - 3) \\bmod 32 = 15$ → П</li></ul>
<p>Result: <code>ГАШАЫА</code>.</p>`,
                'beaufort.calc': '$K - x$',
                'beaufort.keyInfo': 'Key {key} — {n} letters',
                'beaufort.tabula': 'Beaufort table, step by step',
            },
            ru: {
                'beaufort.rules': `<p>Вариант шифра Виженера: вместо сложения <strong>из буквы ключа вычитается буква текста</strong> (по модулю 32). Ключ повторяется периодически.</p>
<p>Обе формулы имеют одинаковый вид, поэтому зашифрование и расшифрование <strong>совпадают</strong> (шифр инволютивен).</p>`,
                'beaufort.ex': `<p>Ключ <code>ТРАВА</code>, открытый текст <code>ПРИВЕТ</code>:</p>
<ul><li>$i = 0$: Т − П → $(18 - 15) \\bmod 32 = 3$ → Г</li><li>$i = 2$: А − И → $(0 - 8) \\bmod 32 = 24$ → Ш</li><li>Расшифрование Г с ключом Т: $(18 - 3) \\bmod 32 = 15$ → П</li></ul>
<p>Результат: <code>ГАШАЫА</code>.</p>`,
                'beaufort.calc': '$K - x$',
                'beaufort.keyInfo': 'Ключ {key} — букв: {n}',
                'beaufort.tabula': 'Таблица Бофора по шагам',
            },
        },
        params: [{ id: 'key', type: 'letters', label: 'param.key', def: '', fallback: DEFAULT_KEY }],
        encrypt: (s, p) => beaufort(s, p.key),
        decrypt: (s, p) => beaufort(s, p.key),

        info(ctx) {
            const key = ctx.p.key.length > 25 ? ctx.p.key.slice(0, 25) + '…' : ctx.p.key;
            return `<div class="alert alert-info"><i class="fas fa-key mt-0.5"></i><span class="break-all">${esc(t('beaufort.keyInfo', { key, n: ctx.p.key.length }))}</span></div>`;
        },

        steps(ctx) {
            const r = ioRows(ctx.mode);
            const key = ctx.p.key;
            return {
                rows: [
                    { key: 'in', label: r.in },
                    { key: 'k', label: t('row.key') },
                    { key: 'calc', label: t('beaufort.calc') },
                    { key: 'out', label: r.out },
                ],
                items: ctx.clean.split('').map((ch, i) => {
                    const x = A.indexOf(ch);
                    const kc = key[i % key.length];
                    const k = A.indexOf(kc);
                    const y = mod(k - x);
                    return {
                        in: { ch, sub: x, tone: ctx.isEnc ? 'plain' : 'cipher' },
                        k: { ch: kc, sub: k, tone: 'key' },
                        calc: { raw: `<span class="calc">${CipherKit.tex(`${k} - ${x} \\equiv ${y}`)}</span>` },
                        out: { ch: A[y], sub: y, tone: ctx.isEnc ? 'cipher' : 'plain' },
                    };
                }),
                note: 'detail.note0',
            };
        },

        panels: [{
            id: 'tabula', icon: 'fa-table-cells-large',
            title: () => t('beaufort.tabula'),
            render(ctx) {
                if (!ctx.clean) return CipherKit.emptyState();
                const key = ctx.p.key;
                const rows = ctx.clean.slice(0, MAX_ROWS).split('').map((ch, i) => {
                    const kc = key[i % key.length];
                    return { label: `${i + 1} · ${kc}`, cells: keyRow(A.indexOf(kc)), hi: A.indexOf(ch) };
                });
                return tabula(rows, { corner: t('row.key') }) + `<p class="note mt-2"><i class="fas fa-circle-info mr-1"></i>${esc(t('ref.tabulaNote'))}</p>`;
            },
        }],
    });
})();
