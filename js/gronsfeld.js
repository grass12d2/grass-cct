// ==================== GRONSFELD (mới) ====================
// Như Vigenère nhưng khoá là dãy chữ số: c_i = (p_i + d_{i mod m}) mod 32
(function () {
    'use strict';
    const { A, mod, tabula, ioRows } = CipherKit;
    const { t } = I18N;
    const esc = GrassCCT.escapeHtml;
    const MAX_ROWS = 64;
    const DEFAULT_KEY = '2015';

    function run(s, key, enc) {
        let out = '';
        for (let i = 0; i < s.length; i++) {
            const d = +key[i % key.length];
            out += A[mod(A.indexOf(s[i]) + (enc ? d : -d))];
        }
        return out;
    }

    const shiftedRow = (k, enc) => A.split('').map((_, col) => A[mod(col + (enc ? k : -k))]);

    CipherKit.mount({
        id: 'gronsfeld',
        rules: 'gronsfeld.rules',
        example: 'gronsfeld.ex',
        math: {
            enc: String.raw`C_i = (P_i + d_{i \bmod m}) \bmod 32`,
            dec: String.raw`P_i = (C_i - d_{i \bmod m}) \bmod 32`,
            vars: ['P', 'C', [String.raw`d_j`, 'gronsfeld.vd'], 'm', 'mod'],
        },
        i18n: {
            vi: {
                'gronsfeld.rules': `<p>Giống Vigenère nhưng khoá là <strong>dãy chữ số 0–9</strong> lặp lại theo chu kỳ: chữ thứ $i$ được dịch đi số bước bằng chữ số tương ứng của khoá.</p>
<p>Vì độ dịch chỉ từ 0 đến 9, Gronsfeld chỉ dùng 10 hàng đầu của bảng Vigenère (А…Й).</p>`,
                'gronsfeld.ex': `<p>Khoá <code>2015</code> ($m = 4$), <code>ПРИВЕТ</code>: các độ dịch lần lượt là 2, 0, 1, 5, 2, 0.</p>
<ul><li>П: $(15 + 2) \\bmod 32 = 17$ → С</li><li>В: $(2 + 5) \\bmod 32 = 7$ → З</li></ul>
<p>Kết quả: <code>СРЙЗЗТ</code>.</p>`,
                'gronsfeld.vd': `chữ số thứ $j$ của khoá ($0 \\dots 9$), $j$ đếm từ 0`,
                'gronsfeld.keyInfo': 'Khoá {key} — {n} chữ số',
                'gronsfeld.tabula': 'Bảng dịch chuyển theo từng bước',
            },
            en: {
                'gronsfeld.rules': `<p>Like Vigenère, but the key is a <strong>sequence of digits 0–9</strong> repeated periodically: the letter at position $i$ is shifted by the corresponding key digit.</p>
<p>Since shifts range only from 0 to 9, Gronsfeld uses just the first 10 rows of the Vigenère square (А…Й).</p>`,
                'gronsfeld.ex': `<p>Key <code>2015</code> ($m = 4$), <code>ПРИВЕТ</code>: the shifts are 2, 0, 1, 5, 2, 0.</p>
<ul><li>П: $(15 + 2) \\bmod 32 = 17$ → С</li><li>В: $(2 + 5) \\bmod 32 = 7$ → З</li></ul>
<p>Result: <code>СРЙЗЗТ</code>.</p>`,
                'gronsfeld.vd': `the $j$-th key digit ($0 \\dots 9$), $j$ counted from 0`,
                'gronsfeld.keyInfo': 'Key {key} — {n} digits',
                'gronsfeld.tabula': 'Shift table, step by step',
            },
            ru: {
                'gronsfeld.rules': `<p>Как шифр Виженера, но ключ — <strong>последовательность цифр 0–9</strong>, повторяемая периодически: буква на позиции $i$ сдвигается на соответствующую цифру ключа.</p>
<p>Так как сдвиг лежит в пределах 0…9, используются только первые 10 строк таблицы Виженера (А…Й).</p>`,
                'gronsfeld.ex': `<p>Ключ <code>2015</code> ($m = 4$), <code>ПРИВЕТ</code>: сдвиги по порядку 2, 0, 1, 5, 2, 0.</p>
<ul><li>П: $(15 + 2) \\bmod 32 = 17$ → С</li><li>В: $(2 + 5) \\bmod 32 = 7$ → З</li></ul>
<p>Результат: <code>СРЙЗЗТ</code>.</p>`,
                'gronsfeld.vd': `$j$-я цифра ключа ($0 \\dots 9$), $j$ считается с 0`,
                'gronsfeld.keyInfo': 'Ключ {key} — цифр: {n}',
                'gronsfeld.tabula': 'Таблица сдвигов по шагам',
            },
        },
        params: [{ id: 'key', type: 'digits', label: 'param.key', def: '', fallback: DEFAULT_KEY }],
        encrypt: (s, p) => run(s, p.key, true),
        decrypt: (s, p) => run(s, p.key, false),

        info(ctx) {
            const key = ctx.p.key.length > 25 ? ctx.p.key.slice(0, 25) + '…' : ctx.p.key;
            return `<div class="alert alert-info"><i class="fas fa-hashtag mt-0.5"></i><span class="break-all">${esc(t('gronsfeld.keyInfo', { key, n: ctx.p.key.length }))}</span></div>`;
        },

        steps(ctx) {
            const r = ioRows(ctx.mode);
            const key = ctx.p.key;
            return {
                rows: [
                    { key: 'in', label: r.in },
                    { key: 'k', label: t('row.key') },
                    { key: 'out', label: r.out },
                ],
                items: ctx.clean.split('').map((ch, i) => {
                    const x = A.indexOf(ch);
                    const d = +key[i % key.length];
                    const y = mod(x + (ctx.isEnc ? d : -d));
                    return {
                        in: { ch, sub: x, tone: ctx.isEnc ? 'plain' : 'cipher' },
                        k: { ch: (ctx.isEnc ? '+' : '−') + d, tone: 'key' },
                        out: { ch: A[y], sub: y, tone: ctx.isEnc ? 'cipher' : 'plain' },
                    };
                }),
                note: 'detail.note0',
            };
        },

        panels: [{
            id: 'tabula', icon: 'fa-table-cells-large',
            title: () => t('gronsfeld.tabula'),
            render(ctx) {
                if (!ctx.clean) return CipherKit.emptyState();
                const key = ctx.p.key;
                const rows = ctx.clean.slice(0, MAX_ROWS).split('').map((ch, i) => {
                    const d = +key[i % key.length];
                    return { label: `${i + 1} · ${d}`, cells: shiftedRow(d, ctx.isEnc), hi: A.indexOf(ch) };
                });
                return tabula(rows, { corner: t('row.key') }) + `<p class="note mt-2"><i class="fas fa-circle-info mr-1"></i>${esc(t('ref.tabulaNote'))}</p>`;
            },
        }],
    });
})();
