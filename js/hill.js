// ==================== HILL 2×2 (mới) ====================
// y = K·x mod 32 với x = (x1, x2) là cặp chữ cái (А=0 … Я=31); K khả nghịch ⇔ det(K) lẻ
(function () {
    'use strict';
    const { A, mod, modInverse, ioRows } = CipherKit;
    const { t } = I18N;
    const esc = GrassCCT.escapeHtml;
    const PAD = 'Х';

    const det = m => mod(m[0][0] * m[1][1] - m[0][1] * m[1][0]);

    function inverse(m) {
        const di = modInverse(det(m));
        if (di == null) return null;
        return [
            [mod(di * m[1][1]), mod(-di * m[0][1])],
            [mod(-di * m[1][0]), mod(di * m[0][0])],
        ];
    }

    const mul = (m, x1, x2) => [mod(m[0][0] * x1 + m[0][1] * x2), mod(m[1][0] * x1 + m[1][1] * x2)];

    function pairs(s) {
        const out = [];
        for (let i = 0; i + 1 < s.length; i += 2) out.push([A.indexOf(s[i]), A.indexOf(s[i + 1])]);
        return out;
    }

    function run(s, m) {
        return pairs(s).map(([a, b]) => mul(m, a, b).map(v => A[v]).join('')).join('');
    }

    // Ma trận hiển thị bằng KaTeX: K = (a b; c d)
    function matrixHTML(m, label) {
        const body = m.map(r => r.join(' & ')).join(String.raw` \\ `);
        return `<div class="text-lg">${CipherKit.tex(`${label} = \\begin{pmatrix} ${body} \\end{pmatrix}`)}</div>`;
    }

    CipherKit.mount({
        id: 'hill',
        rules: 'hill.rules',
        example: 'hill.ex',
        math: {
            enc: String.raw`C = K \cdot P \bmod 32`,
            dec: String.raw`P = K^{-1} \cdot C \bmod 32`,
            extra: [{ label: 'hill.invL', icon: 'fa-rotate-left', tex: String.raw`K = \begin{pmatrix} a & b \\ c & d \end{pmatrix}, \qquad K^{-1} = \det(K)^{-1} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix} \bmod 32` }],
            vars: [[String.raw`P = \begin{pmatrix} p_1 \\ p_2 \end{pmatrix}`, 'hill.vP'], [String.raw`C = \begin{pmatrix} c_1 \\ c_2 \end{pmatrix}`, 'hill.vC'], [String.raw`\det(K) = ad - bc`, 'hill.vdet'], 'mod'],
        },
        i18n: {
            vi: {
                'hill.rules': `<p>Văn bản được chia thành <strong>từng cặp chữ cái</strong>; mỗi cặp là một vector cột gồm hai chỉ số và được nhân với ma trận khoá $K$ cỡ $2 \\times 2$ $\\pmod{32}$.</p>
<p>Giải mã dùng ma trận nghịch đảo $K^{-1}$, chỉ tồn tại khi <strong>định thức lẻ</strong>. Nếu văn bản có số chữ lẻ, chữ <code>Х</code> được thêm vào cuối.</p>`,
                'hill.ex': `<p>$K = \\begin{pmatrix} 3 & 3 \\\\ 2 & 5 \\end{pmatrix}$, cặp <code>ПР</code> = $(15, 16)$:</p>
$$\\begin{pmatrix} 3 \\cdot 15 + 3 \\cdot 16 \\\\ 2 \\cdot 15 + 5 \\cdot 16 \\end{pmatrix} = \\begin{pmatrix} 93 \\\\ 110 \\end{pmatrix} \\equiv \\begin{pmatrix} 29 \\\\ 14 \\end{pmatrix} \\pmod{32}$$
<p>→ <code>ЭО</code>. $\\det(K) = 3 \\cdot 5 - 3 \\cdot 2 = 9$, $9^{-1} = 25$ (vì $9 \\cdot 25 = 225 = 7 \\cdot 32 + 1$) → $K^{-1} = \\begin{pmatrix} 29 & 21 \\\\ 14 & 11 \\end{pmatrix}$.</p>`,
                'hill.invL': `Ma trận nghịch đảo`,
                'hill.vP': `cặp chỉ số của hai chữ bản rõ liên tiếp`,
                'hill.vC': `cặp chỉ số tương ứng của bản mã`,
                'hill.vdet': `định thức, phải là số lẻ`,
                'hill.matrix': 'Ma trận $K$',
                'hill.badDet': 'Định thức $\\det(K) = {d}$ là số chẵn nên ma trận không khả nghịch modulo 32. Hãy đổi ma trận khoá.',
                'hill.oddCipher': 'Bản mã phải có số chữ cái chẵn — chữ cái cuối cùng bị bỏ qua.',
                'hill.det': '$\\det(K) = {d}, \\quad \\det(K)^{-1} = {di} \\pmod{32}$',
                'hill.pair': 'Cặp',
                'hill.calc': 'Phép tính',
                'hill.keys': 'Ma trận khoá',
                'hill.padded': 'Đã thêm Х vào cuối để đủ cặp',
            },
            en: {
                'hill.rules': `<p>The text is split into <strong>pairs of letters</strong>; each pair is a column vector of two indices and is multiplied by the $2 \\times 2$ key matrix $K$ $\\pmod{32}$.</p>
<p>Decryption uses the inverse matrix $K^{-1}$, which exists only when the <strong>determinant is odd</strong>. If the text has an odd number of letters, <code>Х</code> is appended.</p>`,
                'hill.ex': `<p>$K = \\begin{pmatrix} 3 & 3 \\\\ 2 & 5 \\end{pmatrix}$, pair <code>ПР</code> = $(15, 16)$:</p>
$$\\begin{pmatrix} 3 \\cdot 15 + 3 \\cdot 16 \\\\ 2 \\cdot 15 + 5 \\cdot 16 \\end{pmatrix} = \\begin{pmatrix} 93 \\\\ 110 \\end{pmatrix} \\equiv \\begin{pmatrix} 29 \\\\ 14 \\end{pmatrix} \\pmod{32}$$
<p>→ <code>ЭО</code>. $\\det(K) = 3 \\cdot 5 - 3 \\cdot 2 = 9$, $9^{-1} = 25$ (since $9 \\cdot 25 = 225 = 7 \\cdot 32 + 1$) → $K^{-1} = \\begin{pmatrix} 29 & 21 \\\\ 14 & 11 \\end{pmatrix}$.</p>`,
                'hill.invL': `Inverse matrix`,
                'hill.vP': `indices of two consecutive plaintext letters`,
                'hill.vC': `the corresponding ciphertext indices`,
                'hill.vdet': `determinant, must be odd`,
                'hill.matrix': 'Matrix $K$',
                'hill.badDet': '$\\det(K) = {d}$ is even, so the matrix is not invertible modulo 32. Please change the key matrix.',
                'hill.oddCipher': 'The ciphertext must have an even number of letters — the last letter is ignored.',
                'hill.det': '$\\det(K) = {d}, \\quad \\det(K)^{-1} = {di} \\pmod{32}$',
                'hill.pair': 'Pair',
                'hill.calc': 'Computation',
                'hill.keys': 'Key matrices',
                'hill.padded': 'Х was appended to complete the last pair',
            },
            ru: {
                'hill.rules': `<p>Текст разбивается на <strong>пары букв</strong>; каждая пара — столбец из двух номеров, который умножается на ключевую матрицу $K$ размера $2 \\times 2$ (по модулю 32).</p>
<p>Для расшифрования нужна обратная матрица $K^{-1}$; она существует только при <strong>нечётном определителе</strong>. Если букв нечётное число, в конец добавляется <code>Х</code>.</p>`,
                'hill.ex': `<p>$K = \\begin{pmatrix} 3 & 3 \\\\ 2 & 5 \\end{pmatrix}$, пара <code>ПР</code> = $(15, 16)$:</p>
$$\\begin{pmatrix} 3 \\cdot 15 + 3 \\cdot 16 \\\\ 2 \\cdot 15 + 5 \\cdot 16 \\end{pmatrix} = \\begin{pmatrix} 93 \\\\ 110 \\end{pmatrix} \\equiv \\begin{pmatrix} 29 \\\\ 14 \\end{pmatrix} \\pmod{32}$$
<p>→ <code>ЭО</code>. $\\det(K) = 3 \\cdot 5 - 3 \\cdot 2 = 9$, $9^{-1} = 25$ (так как $9 \\cdot 25 = 225 = 7 \\cdot 32 + 1$) → $K^{-1} = \\begin{pmatrix} 29 & 21 \\\\ 14 & 11 \\end{pmatrix}$.</p>`,
                'hill.invL': `Обратная матрица`,
                'hill.vP': `номера двух соседних букв открытого текста`,
                'hill.vC': `соответствующие номера букв шифртекста`,
                'hill.vdet': `определитель, должен быть нечётным`,
                'hill.matrix': 'Матрица $K$',
                'hill.badDet': '$\\det(K) = {d}$ — чётное число, поэтому матрица необратима по модулю 32. Измените ключевую матрицу.',
                'hill.oddCipher': 'Шифртекст должен содержать чётное число букв — последняя буква игнорируется.',
                'hill.det': '$\\det(K) = {d}, \\quad \\det(K)^{-1} = {di} \\pmod{32}$',
                'hill.pair': 'Пара',
                'hill.calc': 'Вычисление',
                'hill.keys': 'Ключевые матрицы',
                'hill.padded': 'В конец добавлена Х для полной пары',
            },
        },
        params: [{ id: 'm', type: 'matrix', size: 2, label: 'hill.matrix', def: [[3, 3], [2, 5]], min: 0, max: 31 }],
        prepare(text, mode) {
            const s = CipherKit.letters(text);
            return mode === 'encrypt' && s.length % 2 ? s + PAD : s;
        },
        validate(p) {
            const d = det(p.m);
            return d % 2 === 0 ? t('hill.badDet', { d }) : null;
        },
        encrypt: (s, p) => run(s, p.m),
        decrypt: (s, p) => run(s, inverse(p.m)),

        info(ctx) {
            const notes = [];
            if (!ctx.error && !ctx.isEnc && ctx.clean.length % 2) notes.push(['fa-triangle-exclamation', t('hill.oddCipher')]);
            if (ctx.isEnc && CipherKit.letters(ctx.text).length % 2) notes.push(['fa-circle-plus', t('hill.padded')]);
            return notes.map(([i, s]) => `<div class="alert alert-info mt-2 first:mt-0"><i class="fas ${i} mt-0.5"></i><span>${esc(s)}</span></div>`).join('');
        },

        steps(ctx) {
            const m = ctx.isEnc ? ctx.p.m : inverse(ctx.p.m);
            const r = ioRows(ctx.mode);
            return {
                rows: [
                    { key: 'in', label: r.in },
                    { key: 'calc', label: t('hill.calc') },
                    { key: 'out', label: r.out },
                ],
                items: pairs(ctx.clean).map(([a, b]) => {
                    const [y1, y2] = mul(m, a, b);
                    const f1 = `${m[0][0]} \\cdot ${a} + ${m[0][1]} \\cdot ${b} \\equiv ${y1}`;
                    const f2 = `${m[1][0]} \\cdot ${a} + ${m[1][1]} \\cdot ${b} \\equiv ${y2}`;
                    return {
                        in: { ch: A[a] + A[b], sub: `${a}, ${b}`, tone: ctx.isEnc ? 'plain' : 'cipher' },
                        calc: { raw: `<span class="calc">${CipherKit.tex(f1)}</span><span class="calc">${CipherKit.tex(f2)}</span>` },
                        out: { ch: A[y1] + A[y2], sub: `${y1}, ${y2}`, tone: ctx.isEnc ? 'cipher' : 'plain' },
                    };
                }),
                note: 'detail.note0',
            };
        },

        panels: [{
            id: 'keys', icon: 'fa-calculator', showOnError: true,
            title: () => t('hill.keys'),
            render(ctx) {
                const m = ctx.p.m;
                const d = det(m);
                const inv = inverse(m);
                return `<div class="flex flex-wrap items-center gap-x-8 gap-y-4">
                    ${matrixHTML(m, 'K')}
                    ${inv ? matrixHTML(inv, 'K^{-1}') : ''}
                    <div class="text-base ${inv ? 'text-fg-2' : 'text-red-600 dark:text-red-400'}">
                        ${CipherKit.tex(inv ? String.raw`\det(K) = ${d}, \quad \det(K)^{-1} = ${modInverse(d)} \pmod{32}` : String.raw`\det(K) = ${d}`)}
                    </div>
                </div>`;
            },
        }],
    });
})();
