// ==================== ATBASH ====================
(function () {
    'use strict';
    const { A, N, mapTable, ioRows } = CipherKit;
    const { t } = I18N;

    // А↔Я, Б↔Ю, … (tự nghịch đảo)
    function atbash(s) {
        let out = '';
        for (const ch of s) out += A[N - 1 - A.indexOf(ch)];
        return out;
    }

    CipherKit.mount({
        id: 'atbash',
        rules: 'atbash.rules',
        example: 'atbash.ex',
        math: {
            enc: String.raw`C_i = 31 - P_i`,
            dec: String.raw`P_i = 31 - C_i`,
            vars: ['P', 'C'],
        },
        i18n: {
            vi: {
                'atbash.rules': `<p>Bảng chữ cái được <strong>lật ngược</strong>: А ↔ Я, Б ↔ Ю, В ↔ Э, … Chữ có chỉ số $x$ được thay bằng chữ có chỉ số $31 - x$.</p>
<p>Atbash không có khoá và là phép <strong>tự nghịch đảo</strong>: áp dụng hai lần sẽ trả lại văn bản ban đầu, nên mã hoá và giải mã giống hệt nhau.</p>`,
                'atbash.ex': `<ul><li>А: $31 - 0 = 31$ → Я</li><li>Б: $31 - 1 = 30$ → Ю</li><li>П: $31 - 15 = 16$ → Р</li></ul>
<p><code>ПРИВЕТ</code> → <code>РПЧЭЪН</code>.</p>`,
                'atbash.ref': 'Bảng Atbash',
            },
            en: {
                'atbash.rules': `<p>The alphabet is <strong>reversed</strong>: А ↔ Я, Б ↔ Ю, В ↔ Э, … The letter with index $x$ is replaced by the letter with index $31 - x$.</p>
<p>Atbash has no key and is <strong>self-inverse</strong>: applying it twice gives back the original text, so encryption and decryption are identical.</p>`,
                'atbash.ex': `<ul><li>А: $31 - 0 = 31$ → Я</li><li>Б: $31 - 1 = 30$ → Ю</li><li>П: $31 - 15 = 16$ → Р</li></ul>
<p><code>ПРИВЕТ</code> → <code>РПЧЭЪН</code>.</p>`,
                'atbash.ref': 'Atbash table',
            },
            ru: {
                'atbash.rules': `<p>Алфавит <strong>переворачивается</strong>: А ↔ Я, Б ↔ Ю, В ↔ Э, … Буква с номером $x$ заменяется буквой с номером $31 - x$.</p>
<p>У атбаша нет ключа, и он <strong>инволютивен</strong>: двукратное применение возвращает исходный текст, поэтому зашифрование и расшифрование совпадают.</p>`,
                'atbash.ex': `<ul><li>А: $31 - 0 = 31$ → Я</li><li>Б: $31 - 1 = 30$ → Ю</li><li>П: $31 - 15 = 16$ → Р</li></ul>
<p><code>ПРИВЕТ</code> → <code>РПЧЭЪН</code>.</p>`,
                'atbash.ref': 'Таблица Атбаш',
            },
        },
        encrypt: atbash,
        decrypt: atbash,

        steps(ctx) {
            const r = ioRows(ctx.mode);
            return {
                rows: [{ key: 'in', label: r.in }, { key: 'out', label: r.out }],
                items: ctx.clean.split('').map(ch => {
                    const i = A.indexOf(ch);
                    return {
                        in: { ch, sub: i, tone: ctx.isEnc ? 'plain' : 'cipher' },
                        out: { ch: A[N - 1 - i], sub: N - 1 - i, tone: ctx.isEnc ? 'cipher' : 'plain' },
                    };
                }),
                note: 'detail.note0',
            };
        },

        panels: [{
            id: 'ref', icon: 'fa-table', toggle: true,
            title: () => t('atbash.ref'),
            render(ctx) {
                const base = A.split('');
                const r = ioRows(ctx.mode);
                return mapTable(base, base.slice().reverse(), [r.in, r.out], ctx.vertical, {
                    used: new Set(ctx.clean.split('')),
                    subA: i => i,
                    subB: i => N - 1 - i,
                });
            },
        }],
    });
})();
