// ==================== AFFINE (mới) ====================
// y = (a·x + b) mod 32,  x = a⁻¹·(y − b) mod 32,  với А=0 … Я=31, a lẻ (nguyên tố cùng nhau với 32)
(function () {
    'use strict';
    const { A, N, mod, modInverse, mapTable, ioRows } = CipherKit;
    const { t } = I18N;

    const encChar = (x, a, b) => mod(a * x + b);
    const decChar = (y, a, b) => mod(modInverse(a) * (y - b));

    function affine(s, p, enc) {
        let out = '';
        for (const ch of s) {
            const x = A.indexOf(ch);
            out += A[enc ? encChar(x, p.a, p.b) : decChar(x, p.a, p.b)];
        }
        return out;
    }

    CipherKit.mount({
        id: 'affine',
        rules: 'affine.rules',
        example: 'affine.ex',
        math: {
            enc: String.raw`C_i = (a \cdot P_i + b) \bmod 32`,
            dec: String.raw`P_i = a^{-1} \cdot (C_i - b) \bmod 32`,
            extra: [{ label: 'math.cond', icon: 'fa-circle-check', tex: String.raw`\gcd(a, 32) = 1, \qquad a \cdot a^{-1} \equiv 1 \pmod{32}` }],
            vars: ['P', 'C', [String.raw`a`, 'affine.va'], [String.raw`b`, 'affine.vb'], [String.raw`a^{-1}`, 'affine.vinv'], 'mod'],
        },
        i18n: {
            vi: {
                'affine.rules': `<p>Mở rộng của mã Caesar: chỉ số chữ cái được <strong>nhân với $a$ rồi cộng $b$</strong> $\\pmod{32}$.</p>
<p>Để giải mã được, $a$ phải nguyên tố cùng nhau với 32, tức là <strong>$a$ lẻ</strong>; khi đó tồn tại nghịch đảo $a^{-1}$.</p>
<p>Trường hợp riêng: $a = 1$ là mã Caesar; $a = 31,\\ b = 31$ là Atbash.</p>`,
                'affine.ex': `<p>$a = 5,\\ b = 3$; $a^{-1} = 13$ vì $5 \\cdot 13 = 65 = 2 \\cdot 32 + 1$.</p>
<ul><li>Mã hoá П (15): $(5 \\cdot 15 + 3) \\bmod 32 = 78 \\bmod 32 = 14$ → О</li><li>Giải mã О (14): $13 \\cdot (14 - 3) \\bmod 32 = 143 \\bmod 32 = 15$ → П</li></ul>`,
                'affine.va': `hệ số nhân, số lẻ từ 1 đến 31`,
                'affine.vb': `hệ số cộng (độ dịch), 0…31`,
                'affine.vinv': `nghịch đảo của $a$ theo $\\bmod 32$`,
                'affine.a': 'Hệ số $a$',
                'affine.b': 'Hệ số $b$',
                'affine.calc': 'Phép tính',
                'affine.inv': 'Nghịch đảo $a^{-1} = {v}$, vì ${a} \\cdot {v} \\equiv 1 \\pmod{32}$',
                'affine.ref': 'Bảng thay thế',
            },
            en: {
                'affine.rules': `<p>An extension of the Caesar cipher: the letter index is <strong>multiplied by $a$ and then $b$ is added</strong> $\\pmod{32}$.</p>
<p>For decryption to be possible, $a$ must be coprime to 32, i.e. <strong>$a$ must be odd</strong>; then the inverse $a^{-1}$ exists.</p>
<p>Special cases: $a = 1$ gives the Caesar cipher; $a = 31,\\ b = 31$ gives Atbash.</p>`,
                'affine.ex': `<p>$a = 5,\\ b = 3$; $a^{-1} = 13$ because $5 \\cdot 13 = 65 = 2 \\cdot 32 + 1$.</p>
<ul><li>Encrypt П (15): $(5 \\cdot 15 + 3) \\bmod 32 = 78 \\bmod 32 = 14$ → О</li><li>Decrypt О (14): $13 \\cdot (14 - 3) \\bmod 32 = 143 \\bmod 32 = 15$ → П</li></ul>`,
                'affine.va': `multiplier, an odd number from 1 to 31`,
                'affine.vb': `additive term (shift), 0…31`,
                'affine.vinv': `inverse of $a$ modulo 32`,
                'affine.a': 'Coefficient $a$',
                'affine.b': 'Coefficient $b$',
                'affine.calc': 'Computation',
                'affine.inv': 'Inverse $a^{-1} = {v}$, since ${a} \\cdot {v} \\equiv 1 \\pmod{32}$',
                'affine.ref': 'Substitution table',
            },
            ru: {
                'affine.rules': `<p>Обобщение шифра Цезаря: номер буквы <strong>умножается на $a$, затем прибавляется $b$</strong> (по модулю 32).</p>
<p>Чтобы расшифрование было возможно, $a$ должно быть взаимно просто с 32, т.е. <strong>нечётным</strong>; тогда существует обратный элемент $a^{-1}$.</p>
<p>Частные случаи: $a = 1$ — шифр Цезаря; $a = 31,\\ b = 31$ — атбаш.</p>`,
                'affine.ex': `<p>$a = 5,\\ b = 3$; $a^{-1} = 13$, так как $5 \\cdot 13 = 65 = 2 \\cdot 32 + 1$.</p>
<ul><li>Зашифрование П (15): $(5 \\cdot 15 + 3) \\bmod 32 = 78 \\bmod 32 = 14$ → О</li><li>Расшифрование О (14): $13 \\cdot (14 - 3) \\bmod 32 = 143 \\bmod 32 = 15$ → П</li></ul>`,
                'affine.va': `множитель, нечётное число от 1 до 31`,
                'affine.vb': `слагаемое (сдвиг), 0…31`,
                'affine.vinv': `обратный к $a$ элемент по модулю 32`,
                'affine.a': 'Коэффициент $a$',
                'affine.b': 'Коэффициент $b$',
                'affine.calc': 'Вычисление',
                'affine.inv': 'Обратный элемент $a^{-1} = {v}$, так как ${a} \\cdot {v} \\equiv 1 \\pmod{32}$',
                'affine.ref': 'Таблица замены',
            },
        },
        params: [
            {
                id: 'a', type: 'select', label: 'affine.a', def: 5, parse: v => parseInt(v, 10),
                options: () => Array.from({ length: 16 }, (_, i) => ({ value: 2 * i + 1, label: String(2 * i + 1) })),
            },
            { id: 'b', type: 'int', label: 'affine.b', min: 0, max: 31, def: 3, normalize: v => mod(v, 32), wrapStep: v => mod(v, 32) },
        ],
        encrypt: (s, p) => affine(s, p, true),
        decrypt: (s, p) => affine(s, p, false),

        info(ctx) {
            const inv = modInverse(ctx.p.a);
            return `<div class="alert alert-info"><i class="fas fa-square-root-variable mt-0.5"></i><span>${GrassMath.text(t('affine.inv', { v: inv, a: ctx.p.a }))}</span></div>`;
        },

        steps(ctx) {
            const { a, b } = ctx.p;
            const inv = modInverse(a);
            const r = ioRows(ctx.mode);
            return {
                rows: [
                    { key: 'in', label: r.in },
                    { key: 'calc', label: t('affine.calc') },
                    { key: 'out', label: r.out },
                ],
                items: ctx.clean.split('').map(ch => {
                    const x = A.indexOf(ch);
                    const y = ctx.isEnc ? encChar(x, a, b) : decChar(x, a, b);
                    const raw = ctx.isEnc ? a * x + b : inv * (x - b);
                    const formula = ctx.isEnc ? `${a} \\cdot ${x} + ${b}` : `${inv} \\cdot (${x} - ${b})`;
                    return {
                        in: { ch, sub: x, tone: ctx.isEnc ? 'plain' : 'cipher' },
                        calc: { raw: `<span class="calc">${CipherKit.tex(formula)}</span><span class="calc">${CipherKit.tex(`= ${raw} \\equiv ${y}`)}</span>` },
                        out: { ch: A[y], sub: y, tone: ctx.isEnc ? 'cipher' : 'plain' },
                    };
                }),
                note: 'detail.note0',
            };
        },

        panels: [{
            id: 'ref', icon: 'fa-table', toggle: true,
            title: ctx => `${t('affine.ref')} <span class="panel-sub">($a = ${ctx.p.a},\\ b = ${ctx.p.b}$)</span>`,
            render(ctx) {
                const base = A.split('');
                const f = i => (ctx.isEnc ? encChar(i, ctx.p.a, ctx.p.b) : decChar(i, ctx.p.a, ctx.p.b));
                const r = ioRows(ctx.mode);
                return mapTable(base, base.map((_, i) => A[f(i)]), [r.in, r.out], ctx.vertical, {
                    used: new Set(ctx.clean.split('')),
                    subA: i => i,
                    subB: i => f(i),
                });
            },
        }],
    });
})();
