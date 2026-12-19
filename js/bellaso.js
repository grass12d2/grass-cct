// ==================== BELLASO (Vigenère với khoá lặp) ====================
// c_i = (p_i + k_{i mod m}) mod 32, k = chỉ số chữ cái của khoá (А=0)
(function () {
    'use strict';
    const { A, mod, tabula, ioRows } = CipherKit;
    const { t } = I18N;
    const esc = GrassCCT.escapeHtml;
    const MAX_ROWS = 64;
    const DEFAULT_KEY = 'ТРАВА';

    function run(s, key, enc) {
        let out = '';
        for (let i = 0; i < s.length; i++) {
            const k = A.indexOf(key[i % key.length]);
            out += A[mod(A.indexOf(s[i]) + (enc ? k : -k))];
        }
        return out;
    }

    const shiftedRow = (k, enc) => A.split('').map((_, col) => A[mod(col + (enc ? k : -k))]);

    CipherKit.mount({
        id: 'bellaso',
        rules: 'bellaso.rules',
        example: 'bellaso.ex',
        math: {
            enc: String.raw`C_i = (P_i + K_{i \bmod m}) \bmod 32`,
            dec: String.raw`P_i = (C_i - K_{i \bmod m}) \bmod 32`,
            vars: ['P', 'C', 'K', 'm', 'mod'],
        },
        i18n: {
            vi: {
                'bellaso.rules': `<p>Mã Vigenère với <strong>từ khoá lặp lại</strong>: khoá được viết lặp dưới văn bản, chữ thứ $i$ được dịch đi một số bước bằng chỉ số của chữ khoá tương ứng.</p>
<p>Khoá để trống sẽ dùng khoá mặc định <code>ТРАВА</code>.</p>`,
                'bellaso.ex': `<p>Khoá <code>ТРАВА</code> ($m = 5$), bản rõ <code>ПРИВЕТ</code>:</p>
<ul><li>$i = 0$: П + Т → $(15 + 18) \\bmod 32 = 1$ → Б</li><li>$i = 1$: Р + Р → $(16 + 16) \\bmod 32 = 0$ → А</li><li>$i = 5$: khoá quay lại đầu, $K_{5 \\bmod 5} = K_0$ = Т → $(18 + 18) \\bmod 32 = 4$ → Д</li></ul>
<p>Kết quả: <code>БАИДЕД</code>.</p>`,
                'bellaso.keyInfo': 'Khoá {key} — {n} ký tự. Shift = chỉ số chữ cái của khoá (А=0)',
                'bellaso.tabula': 'Bảng Vigenère theo từng bước',
            },
            en: {
                'bellaso.rules': `<p>The Vigenère cipher with a <strong>repeating keyword</strong>: the key is written repeatedly under the text, and the letter at position $i$ is shifted by the index of the key letter below it.</p>
<p>An empty key falls back to the default key <code>ТРАВА</code>.</p>`,
                'bellaso.ex': `<p>Key <code>ТРАВА</code> ($m = 5$), plaintext <code>ПРИВЕТ</code>:</p>
<ul><li>$i = 0$: П + Т → $(15 + 18) \\bmod 32 = 1$ → Б</li><li>$i = 1$: Р + Р → $(16 + 16) \\bmod 32 = 0$ → А</li><li>$i = 5$: the key starts over, $K_{5 \\bmod 5} = K_0$ = Т → $(18 + 18) \\bmod 32 = 4$ → Д</li></ul>
<p>Result: <code>БАИДЕД</code>.</p>`,
                'bellaso.keyInfo': 'Key {key} — {n} letters. Shift = index of the key letter (А=0)',
                'bellaso.tabula': 'Vigenère table, step by step',
            },
            ru: {
                'bellaso.rules': `<p>Шифр Виженера с <strong>повторяющимся ключевым словом</strong>: ключ многократно записывается под текстом, и буква на позиции $i$ сдвигается на номер стоящей под ней буквы ключа.</p>
<p>Если ключ не задан, используется ключ по умолчанию <code>ТРАВА</code>.</p>`,
                'bellaso.ex': `<p>Ключ <code>ТРАВА</code> ($m = 5$), открытый текст <code>ПРИВЕТ</code>:</p>
<ul><li>$i = 0$: П + Т → $(15 + 18) \\bmod 32 = 1$ → Б</li><li>$i = 1$: Р + Р → $(16 + 16) \\bmod 32 = 0$ → А</li><li>$i = 5$: ключ начинается заново, $K_{5 \\bmod 5} = K_0$ = Т → $(18 + 18) \\bmod 32 = 4$ → Д</li></ul>
<p>Результат: <code>БАИДЕД</code>.</p>`,
                'bellaso.keyInfo': 'Ключ {key} — букв: {n}. Сдвиг = индекс буквы ключа (А=0)',
                'bellaso.tabula': 'Таблица Виженера по шагам',
            },
        },
        params: [{ id: 'key', type: 'letters', label: 'param.key', def: '', fallback: DEFAULT_KEY }],
        encrypt: (s, p) => run(s, p.key, true),
        decrypt: (s, p) => run(s, p.key, false),

        info(ctx) {
            const key = ctx.p.key.length > 25 ? ctx.p.key.slice(0, 25) + '…' : ctx.p.key;
            return `<div class="alert alert-info"><i class="fas fa-key mt-0.5"></i><span class="break-all">${esc(t('bellaso.keyInfo', { key, n: ctx.p.key.length }))}</span></div>`;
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
                    const kc = key[i % key.length];
                    const k = A.indexOf(kc);
                    const y = mod(x + (ctx.isEnc ? k : -k));
                    return {
                        in: { ch, sub: x, tone: ctx.isEnc ? 'plain' : 'cipher' },
                        k: { ch: kc, sub: (ctx.isEnc ? '+' : '−') + k, tone: 'key' },
                        out: { ch: A[y], sub: y, tone: ctx.isEnc ? 'cipher' : 'plain' },
                    };
                }),
                note: 'detail.note0',
            };
        },

        panels: [{
            id: 'tabula', icon: 'fa-table-cells-large',
            title: () => t('bellaso.tabula'),
            render(ctx) {
                if (!ctx.clean) return CipherKit.emptyState();
                const key = ctx.p.key;
                const rows = ctx.clean.slice(0, MAX_ROWS).split('').map((ch, i) => {
                    const kc = key[i % key.length];
                    return { label: `${i + 1} · ${kc}`, cells: shiftedRow(A.indexOf(kc), ctx.isEnc), hi: A.indexOf(ch) };
                });
                return tabula(rows, { corner: t('row.key') }) + `<p class="note mt-2"><i class="fas fa-circle-info mr-1"></i>${esc(t('ref.tabulaNote'))}</p>`;
            },
        }],
    });
})();
