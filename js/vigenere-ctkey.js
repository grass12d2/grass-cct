// ==================== VIGENÈRE CIPHERTEXT KEY (gamma = khoá + bản mã) ====================
(function () {
    'use strict';
    const { A, mod, tabula, ioRows } = CipherKit;
    const { t } = I18N;
    const esc = GrassCCT.escapeHtml;
    const MAX_ROWS = 64;
    const DEFAULT_KEY = 'А';

    // Trả về { out, gamma } — gamma luôn = khoá + bản mã
    function run(s, key, enc) {
        let out = '';
        let gamma = key;
        for (let i = 0; i < s.length; i++) {
            const k = A.indexOf(gamma[i]);
            const y = A[mod(A.indexOf(s[i]) + (enc ? k : -k))];
            out += y;
            gamma += enc ? y : s[i];
        }
        return { out, gamma: gamma.slice(0, s.length) };
    }

    const shiftedRow = (k, enc) => A.split('').map((_, col) => A[mod(col + (enc ? k : -k))]);

    CipherKit.mount({
        id: 'vigenere-ctkey',
        rules: 'ctkey.rules',
        example: 'ctkey.ex',
        math: {
            enc: String.raw`C_i = (P_i + G_i) \bmod 32`,
            dec: String.raw`P_i = (C_i - G_i) \bmod 32`,
            extra: [{ label: 'ctkey.gammaL', icon: 'fa-link', tex: String.raw`G_i = \begin{cases} K_i, & i < m \\ C_{i-m}, & i \ge m \end{cases}` }],
            vars: ['P', 'C', 'G', 'K', [String.raw`m`, 'ctkey.vm'], 'mod'],
        },
        i18n: {
            vi: {
                'ctkey.rules': `<p>Gamma gồm <strong>khoá ban đầu nối với bản mã</strong>: mỗi chữ bản mã vừa tạo ra được nối vào cuối gamma và dùng làm khoá cho các chữ sau.</p>
<p>Khi giải mã, gamma được lấy trực tiếp từ bản mã đã biết, nên có thể giải từng chữ độc lập.</p>`,
                'ctkey.ex': `<p>Khoá <code>А</code> ($m = 1$), bản rõ <code>ПРИВЕТ</code>:</p>
<ul><li>$i = 0$: $G_0 = K_0$ = А → $(15 + 0) \\bmod 32 = 15$ → П</li><li>$i = 1$: $G_1 = C_0$ = П → $(16 + 15) \\bmod 32 = 31$ → Я</li><li>$i = 2$: $G_2 = C_1$ = Я → $(8 + 31) \\bmod 32 = 7$ → З</li></ul>
<p>Kết quả: <code>ПЯЗЙОА</code>, gamma = <code>АПЯЗЙО</code>.</p>`,
                'ctkey.gammaL': `Gamma`,
                'ctkey.vm': `độ dài khoá ban đầu`,
                'ctkey.keyInfo': 'Khoá ban đầu {key} — {n} ký tự. Phần gamma màu tím là khoá, màu xanh lấy từ bản mã',
                'ctkey.tabula': 'Bảng Vigenère theo từng bước',
            },
            en: {
                'ctkey.rules': `<p>The gamma is the <strong>initial key followed by the ciphertext</strong>: each ciphertext letter just produced is appended to the gamma and used as key for later letters.</p>
<p>During decryption the gamma is read directly from the known ciphertext, so every letter can be decrypted independently.</p>`,
                'ctkey.ex': `<p>Key <code>А</code> ($m = 1$), plaintext <code>ПРИВЕТ</code>:</p>
<ul><li>$i = 0$: $G_0 = K_0$ = А → $(15 + 0) \\bmod 32 = 15$ → П</li><li>$i = 1$: $G_1 = C_0$ = П → $(16 + 15) \\bmod 32 = 31$ → Я</li><li>$i = 2$: $G_2 = C_1$ = Я → $(8 + 31) \\bmod 32 = 7$ → З</li></ul>
<p>Result: <code>ПЯЗЙОА</code>, gamma = <code>АПЯЗЙО</code>.</p>`,
                'ctkey.gammaL': `Gamma`,
                'ctkey.vm': `length of the initial key`,
                'ctkey.keyInfo': 'Initial key {key} — {n} letters. Purple gamma letters come from the key, blue ones from the ciphertext',
                'ctkey.tabula': 'Vigenère table, step by step',
            },
            ru: {
                'ctkey.rules': `<p>Гамма состоит из <strong>начального ключа, за которым следует шифртекст</strong>: каждая полученная буква шифртекста дописывается в конец гаммы и служит ключом для следующих букв.</p>
<p>При расшифровании гамма берётся прямо из известного шифртекста, поэтому каждую букву можно расшифровать независимо.</p>`,
                'ctkey.ex': `<p>Ключ <code>А</code> ($m = 1$), открытый текст <code>ПРИВЕТ</code>:</p>
<ul><li>$i = 0$: $G_0 = K_0$ = А → $(15 + 0) \\bmod 32 = 15$ → П</li><li>$i = 1$: $G_1 = C_0$ = П → $(16 + 15) \\bmod 32 = 31$ → Я</li><li>$i = 2$: $G_2 = C_1$ = Я → $(8 + 31) \\bmod 32 = 7$ → З</li></ul>
<p>Результат: <code>ПЯЗЙОА</code>, гамма = <code>АПЯЗЙО</code>.</p>`,
                'ctkey.gammaL': `Гамма`,
                'ctkey.vm': `длина начального ключа`,
                'ctkey.keyInfo': 'Начальный ключ {key} — букв: {n}. Фиолетовые буквы гаммы — из ключа, синие — из шифртекста',
                'ctkey.tabula': 'Таблица Виженера по шагам',
            },
        },
        params: [{ id: 'key', type: 'letters', label: 'param.key', def: '', fallback: DEFAULT_KEY }],
        encrypt: (s, p) => run(s, p.key, true).out,
        decrypt: (s, p) => run(s, p.key, false).out,

        info(ctx) {
            const key = ctx.p.key.length > 25 ? ctx.p.key.slice(0, 25) + '…' : ctx.p.key;
            return `<div class="alert alert-info"><i class="fas fa-key mt-0.5"></i><span class="break-all">${esc(t('ctkey.keyInfo', { key, n: ctx.p.key.length }))}</span></div>`;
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
            title: () => t('ctkey.tabula'),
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
