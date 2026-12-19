// ==================== VIGENÈRE AUTOKEY (gamma = khoá + văn bản gốc) ====================
(function () {
    'use strict';
    const { A, mod, tabula, ioRows } = CipherKit;
    const { t } = I18N;
    const esc = GrassCCT.escapeHtml;
    const MAX_ROWS = 64;
    const DEFAULT_KEY = 'А';

    // Trả về { out, gamma } — gamma dùng cho bảng chi tiết
    function run(s, key, enc) {
        let out = '';
        let gamma;
        if (enc) {
            gamma = (key + s).slice(0, s.length);
            for (let i = 0; i < s.length; i++) out += A[mod(A.indexOf(s[i]) + A.indexOf(gamma[i]))];
        } else {
            gamma = key;
            for (let i = 0; i < s.length; i++) {
                const p = A[mod(A.indexOf(s[i]) - A.indexOf(gamma[i]))];
                out += p;
                gamma += p;
            }
            gamma = gamma.slice(0, s.length);
        }
        return { out, gamma };
    }

    const shiftedRow = (k, enc) => A.split('').map((_, col) => A[mod(col + (enc ? k : -k))]);

    CipherKit.mount({
        id: 'vigenere-autokey',
        rules: 'autokey.rules',
        example: 'autokey.ex',
        math: {
            enc: String.raw`C_i = (P_i + G_i) \bmod 32`,
            dec: String.raw`P_i = (C_i - G_i) \bmod 32`,
            extra: [{ label: 'autokey.gammaL', icon: 'fa-link', tex: String.raw`G_i = \begin{cases} K_i, & i < m \\ P_{i-m}, & i \ge m \end{cases}` }],
            vars: ['P', 'C', 'G', 'K', [String.raw`m`, 'autokey.vm'], 'mod'],
        },
        i18n: {
            vi: {
                'autokey.rules': `<p>Gamma (dãy khoá) gồm <strong>khoá ban đầu nối với chính văn bản gốc</strong>: khi khoá hết, các chữ của bản rõ được dùng làm khoá tiếp theo. Mỗi chữ được dịch theo chữ gamma tương ứng.</p>
<p>Khi giải mã, mỗi chữ vừa giải được sẽ nối vào cuối gamma để giải chữ tiếp theo.</p>`,
                'autokey.ex': `<p>Khoá <code>А</code> ($m = 1$), bản rõ <code>ПРИВЕТ</code> → gamma = <code>А</code> + <code>ПРИВЕ</code> = <code>АПРИВЕ</code>.</p>
<ul><li>$i = 0$: П + А → $(15 + 0) \\bmod 32 = 15$ → П</li><li>$i = 1$: Р + П → $(16 + 15) \\bmod 32 = 31$ → Я</li><li>$i = 2$: И + Р → $(8 + 16) \\bmod 32 = 24$ → Ш</li></ul>
<p>Kết quả: <code>ПЯШКЗЧ</code>.</p>`,
                'autokey.gammaL': `Gamma`,
                'autokey.vm': `độ dài khoá ban đầu`,
                'autokey.keyInfo': 'Khoá ban đầu {key} — {n} ký tự. Phần gamma màu tím là khoá, màu xanh lấy từ văn bản gốc',
                'autokey.tabula': 'Bảng Vigenère theo từng bước',
            },
            en: {
                'autokey.rules': `<p>The gamma (keystream) is the <strong>initial key followed by the plaintext itself</strong>: once the key runs out, plaintext letters serve as the next key letters. Each letter is shifted by the matching gamma letter.</p>
<p>During decryption every recovered letter is appended to the gamma to decrypt the next one.</p>`,
                'autokey.ex': `<p>Key <code>А</code> ($m = 1$), plaintext <code>ПРИВЕТ</code> → gamma = <code>А</code> + <code>ПРИВЕ</code> = <code>АПРИВЕ</code>.</p>
<ul><li>$i = 0$: П + А → $(15 + 0) \\bmod 32 = 15$ → П</li><li>$i = 1$: Р + П → $(16 + 15) \\bmod 32 = 31$ → Я</li><li>$i = 2$: И + Р → $(8 + 16) \\bmod 32 = 24$ → Ш</li></ul>
<p>Result: <code>ПЯШКЗЧ</code>.</p>`,
                'autokey.gammaL': `Gamma`,
                'autokey.vm': `length of the initial key`,
                'autokey.keyInfo': 'Initial key {key} — {n} letters. Purple gamma letters come from the key, blue ones from the plaintext',
                'autokey.tabula': 'Vigenère table, step by step',
            },
            ru: {
                'autokey.rules': `<p>Гамма состоит из <strong>начального ключа, за которым следует сам открытый текст</strong>: когда ключ заканчивается, ключом служат буквы открытого текста. Каждая буква сдвигается на соответствующую букву гаммы.</p>
<p>При расшифровании каждая полученная буква дописывается в конец гаммы для расшифрования следующей.</p>`,
                'autokey.ex': `<p>Ключ <code>А</code> ($m = 1$), открытый текст <code>ПРИВЕТ</code> → гамма = <code>А</code> + <code>ПРИВЕ</code> = <code>АПРИВЕ</code>.</p>
<ul><li>$i = 0$: П + А → $(15 + 0) \\bmod 32 = 15$ → П</li><li>$i = 1$: Р + П → $(16 + 15) \\bmod 32 = 31$ → Я</li><li>$i = 2$: И + Р → $(8 + 16) \\bmod 32 = 24$ → Ш</li></ul>
<p>Результат: <code>ПЯШКЗЧ</code>.</p>`,
                'autokey.gammaL': `Гамма`,
                'autokey.vm': `длина начального ключа`,
                'autokey.keyInfo': 'Начальный ключ {key} — букв: {n}. Фиолетовые буквы гаммы — из ключа, синие — из открытого текста',
                'autokey.tabula': 'Таблица Виженера по шагам',
            },
        },
        params: [{ id: 'key', type: 'letters', label: 'param.key', def: '', fallback: DEFAULT_KEY }],
        encrypt: (s, p) => run(s, p.key, true).out,
        decrypt: (s, p) => run(s, p.key, false).out,

        info(ctx) {
            const key = ctx.p.key.length > 25 ? ctx.p.key.slice(0, 25) + '…' : ctx.p.key;
            return `<div class="alert alert-info"><i class="fas fa-key mt-0.5"></i><span class="break-all">${esc(t('autokey.keyInfo', { key, n: ctx.p.key.length }))}</span></div>`;
        },

        steps(ctx) {
            const r = ioRows(ctx.mode);
            const { gamma } = run(ctx.clean, ctx.p.key, ctx.isEnc);
            const keyLen = ctx.p.key.length;
            return {
                rows: [
                    { key: 'in', label: r.in },
                    { key: 'g', label: t('row.gamma') },
                    { key: 'out', label: r.out },
                ],
                items: ctx.clean.split('').map((ch, i) => {
                    const x = A.indexOf(ch);
                    const k = A.indexOf(gamma[i]);
                    const y = mod(x + (ctx.isEnc ? k : -k));
                    return {
                        in: { ch, sub: x, tone: ctx.isEnc ? 'plain' : 'cipher' },
                        g: { ch: gamma[i], sub: (ctx.isEnc ? '+' : '−') + k, tone: i < keyLen ? 'key' : 'alt' },
                        out: { ch: A[y], sub: y, tone: ctx.isEnc ? 'cipher' : 'plain' },
                    };
                }),
                note: 'detail.note0',
            };
        },

        panels: [{
            id: 'tabula', icon: 'fa-table-cells-large',
            title: () => t('autokey.tabula'),
            render(ctx) {
                if (!ctx.clean) return CipherKit.emptyState();
                const { gamma } = run(ctx.clean, ctx.p.key, ctx.isEnc);
                const rows = ctx.clean.slice(0, MAX_ROWS).split('').map((ch, i) => ({
                    label: `${i + 1} · ${gamma[i]}`, cells: shiftedRow(A.indexOf(gamma[i]), ctx.isEnc), hi: A.indexOf(ch),
                }));
                return tabula(rows, { corner: t('row.gamma') }) + `<p class="note mt-2"><i class="fas fa-circle-info mr-1"></i>${esc(t('ref.tabulaNote'))}</p>`;
            },
        }],
    });
})();
