// ==================== MÃ MA TRẬN / МАТРИЧНЫЙ ШИФР (mới) ====================
// Theo tài liệu ЛАБКРИПТ (mục 8): chữ cái đánh số từ 1 (А=1 … Я=32), khối 3 chữ B_k,
// C_k = A·B_k (KHÔNG lấy mod) → bản mã là dãy số; giải mã B_k = A⁻¹·C_k = adj(A)·C_k / det(A).
(function () {
    'use strict';
    const { A, ioRows } = CipherKit;
    const { t } = I18N;
    const esc = GrassCCT.escapeHtml;
    const PAD = 'Х';
    const SIZE = 3;

    const num = ch => A.indexOf(ch) + 1; // А = 1

    function det(m) {
        return m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1])
            - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0])
            + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
    }

    // Ma trận phụ hợp adj(A) = (ma trận các phần bù đại số)ᵀ, để A⁻¹ = adj(A) / det(A)
    function adj(m) {
        const cof = (r, c) => {
            const rows = [0, 1, 2].filter(i => i !== r), cols = [0, 1, 2].filter(j => j !== c);
            const d = m[rows[0]][cols[0]] * m[rows[1]][cols[1]] - m[rows[0]][cols[1]] * m[rows[1]][cols[0]];
            return ((r + c) % 2 ? -1 : 1) * d;
        };
        return [0, 1, 2].map(i => [0, 1, 2].map(j => cof(j, i)));
    }

    const mulVec = (m, v) => m.map(row => row.reduce((s, a, j) => s + a * v[j], 0));

    function blocks(arr) {
        const out = [];
        for (let i = 0; i + SIZE <= arr.length; i += SIZE) out.push(arr.slice(i, i + SIZE));
        return out;
    }

    const parseNums = s => (s.match(/-?\d+/g) || []).map(Number);

    // Một khối bản mã → 3 chữ (null nếu không ra số nguyên 1…32)
    function decryptBlock(m, c) {
        const d = det(m);
        return mulVec(adj(m), c).map(x => (x % d === 0 && x / d >= 1 && x / d <= 32 ? x / d : null));
    }

    function encrypt(s, p) {
        return blocks([...s].map(num)).map(b => mulVec(p.m, b).join(' ')).join(' ');
    }

    function decrypt(s, p) {
        return blocks(parseNums(s)).map(c => decryptBlock(p.m, c).map(v => (v ? A[v - 1] : '?')).join('')).join('');
    }

    // Hiển thị số âm trong ngoặc: 1 · 8 + (−48) · 67
    const term = (a, b) => `${a < 0 ? `(${a})` : a} \\cdot ${b < 0 ? `(${b})` : b}`;

    function pmatrix(rows) {
        return String.raw`\begin{pmatrix} ` + rows.map(r => r.join(' & ')).join(String.raw` \\ `) + String.raw` \end{pmatrix}`;
    }

    CipherKit.mount({
        id: 'matrix',
        rules: 'matrix.rules',
        example: 'matrix.ex',
        math: {
            enc: String.raw`C_k = A \cdot B_k, \qquad c_i = \sum_{j=1}^{3} a_{ij}\, b_j`,
            dec: String.raw`B_k = A^{-1} C_k, \qquad A^{-1} = \frac{1}{\det A}\, \operatorname{adj} A`,
            encCap: 'matrix.encCap',
            decCap: 'matrix.decCap',
            alphabet: false,
            vars: [
                ['A', 'matrix.vA'],
                ['B_k', 'matrix.vB'],
                ['C_k', 'matrix.vC'],
                [String.raw`\operatorname{adj} A`, 'matrix.vAdj'],
            ],
        },
        i18n: {
            vi: {
                'matrix.rules': `<p>Chữ cái được đánh số <strong>từ 1</strong> như trong tài liệu: $\\text{А} = 1,\\ \\text{Б} = 2,\\ \\dots,\\ \\text{Я} = 32$. Văn bản được chia thành các khối 3 chữ $B_k$ (thiếu thì thêm <strong>Х</strong>), mỗi khối nhân với ma trận khoá $A$ cỡ $3 \\times 3$.</p>
<p>Khác với Hill, kết quả <strong>không lấy $\\bmod 32$</strong>, nên bản mã là một dãy số. Giải mã nhân với ma trận nghịch đảo $A^{-1}$, vì vậy cần $\\det A \\ne 0$.</p>`,
                'matrix.ex': `<p>Khoá $A = \\begin{pmatrix} 1 & 4 & 8 \\\\ 3 & 7 & 2 \\\\ 6 & 9 & 5 \\end{pmatrix}$, từ <code>ЗАБАВА</code> → $B_1 = (8, 1, 2)$, $B_2 = (1, 3, 1)$.</p>
<p>$C_1 = A B_1 = (28, 35, 67)$, $C_2 = A B_2 = (21, 26, 38)$ → bản mã <code>28 35 67 21 26 38</code>.</p>
<p>Giải mã: $\\det A = -115$, $B_1 = \\tfrac{1}{-115}\\, \\operatorname{adj} A \\cdot C_1 = (8, 1, 2)$ → <code>ЗАБ</code>.</p>`,
                'matrix.encCap': 'Mỗi khối 3 chữ $B_k$ (số thứ tự từ 1) nhân với ma trận khoá; giữ nguyên kết quả, không lấy mod.',
                'matrix.decCap': 'Mỗi bộ 3 số $C_k$ nhân với ma trận nghịch đảo; kết quả phải là số nguyên từ 1 đến 32.',
                'matrix.vA': 'ma trận khoá $3 \\times 3$, cần $\\det A \\ne 0$',
                'matrix.vB': 'khối 3 chữ thứ $k$ của bản rõ (А = 1 … Я = 32)',
                'matrix.vC': 'bộ 3 số thứ $k$ của bản mã',
                'matrix.vAdj': 'ma trận phụ hợp: chuyển vị của ma trận các phần bù đại số',
                'matrix.m': 'Ma trận $A$',
                'matrix.badDet': '$\\det A = 0$ — ma trận suy biến, không giải mã được. Hãy đổi khoá.',
                'matrix.badChar': 'Ký tự "{c}" không hợp lệ! Bản mã chỉ gồm các số nguyên',
                'matrix.phCipher': 'Nhập dãy số (ví dụ: 28 35 67 21 26 38)',
                'matrix.padded': 'Đã thêm Х vào cuối để đủ khối 3 chữ',
                'matrix.rest': 'Số lượng số không chia hết cho 3 — các số thừa ở cuối bị bỏ qua.',
                'matrix.bad': 'Có khối không ra số nguyên từ 1 đến 32 (hiện dấu ?) — bản mã hoặc khoá không khớp.',
                'matrix.block': 'Khối',
                'matrix.calc': 'Tính',
                'matrix.keys': 'Ma trận khoá',
            },
            en: {
                'matrix.rules': `<p>Letters are numbered <strong>from 1</strong>, as in the source: $\\text{А} = 1,\\ \\text{Б} = 2,\\ \\dots,\\ \\text{Я} = 32$. The text is split into 3-letter blocks $B_k$ (padded with <strong>Х</strong>), and each block is multiplied by the $3 \\times 3$ key matrix $A$.</p>
<p>Unlike Hill, the result is <strong>not reduced $\\bmod 32$</strong>, so the ciphertext is a list of numbers. Decryption multiplies by the inverse matrix $A^{-1}$, so $\\det A \\ne 0$ is required.</p>`,
                'matrix.ex': `<p>Key $A = \\begin{pmatrix} 1 & 4 & 8 \\\\ 3 & 7 & 2 \\\\ 6 & 9 & 5 \\end{pmatrix}$, word <code>ЗАБАВА</code> → $B_1 = (8, 1, 2)$, $B_2 = (1, 3, 1)$.</p>
<p>$C_1 = A B_1 = (28, 35, 67)$, $C_2 = A B_2 = (21, 26, 38)$ → ciphertext <code>28 35 67 21 26 38</code>.</p>
<p>Decryption: $\\det A = -115$, $B_1 = \\tfrac{1}{-115}\\, \\operatorname{adj} A \\cdot C_1 = (8, 1, 2)$ → <code>ЗАБ</code>.</p>`,
                'matrix.encCap': 'Each 3-letter block $B_k$ (numbered from 1) is multiplied by the key matrix; the result is kept as is, not reduced.',
                'matrix.decCap': 'Each triple of numbers $C_k$ is multiplied by the inverse matrix; the result must be whole numbers from 1 to 32.',
                'matrix.vA': '$3 \\times 3$ key matrix, $\\det A \\ne 0$',
                'matrix.vB': 'the $k$-th 3-letter plaintext block (А = 1 … Я = 32)',
                'matrix.vC': 'the $k$-th triple of ciphertext numbers',
                'matrix.vAdj': 'adjugate: the transpose of the cofactor matrix',
                'matrix.m': 'Matrix $A$',
                'matrix.badDet': '$\\det A = 0$ — the matrix is singular and cannot be inverted. Change the key.',
                'matrix.badChar': 'Invalid character "{c}"! The ciphertext consists of whole numbers only',
                'matrix.phCipher': 'Enter numbers (e.g. 28 35 67 21 26 38)',
                'matrix.padded': 'Х was added at the end to complete a 3-letter block',
                'matrix.rest': 'The count of numbers is not a multiple of 3 — the extra numbers at the end are ignored.',
                'matrix.bad': 'Some blocks do not give whole numbers from 1 to 32 (shown as ?) — the ciphertext and key do not match.',
                'matrix.block': 'Block',
                'matrix.calc': 'Calculation',
                'matrix.keys': 'Key matrices',
            },
            ru: {
                'matrix.rules': `<p>Буквы нумеруются <strong>с 1</strong>, как в методических указаниях: $\\text{А} = 1,\\ \\text{Б} = 2,\\ \\dots,\\ \\text{Я} = 32$. Текст делится на блоки по 3 буквы $B_k$ (неполный блок дополняется буквой <strong>Х</strong>), каждый блок умножается на ключевую матрицу $A$ размера $3 \\times 3$.</p>
<p>В отличие от шифра Хилла, результат <strong>не приводится по модулю 32</strong>, поэтому шифртекст — последовательность чисел. Расшифрование выполняется обратной матрицей $A^{-1}$, поэтому требуется $\\det A \\ne 0$.</p>`,
                'matrix.ex': `<p>Ключ $A = \\begin{pmatrix} 1 & 4 & 8 \\\\ 3 & 7 & 2 \\\\ 6 & 9 & 5 \\end{pmatrix}$, слово <code>ЗАБАВА</code> → $B_1 = (8, 1, 2)$, $B_2 = (1, 3, 1)$.</p>
<p>$C_1 = A B_1 = (28, 35, 67)$, $C_2 = A B_2 = (21, 26, 38)$ → шифртекст <code>28 35 67 21 26 38</code>.</p>
<p>Расшифрование: $\\det A = -115$, $B_1 = \\tfrac{1}{-115}\\, \\operatorname{adj} A \\cdot C_1 = (8, 1, 2)$ → <code>ЗАБ</code>.</p>`,
                'matrix.encCap': 'Каждый блок $B_k$ из 3 букв (номера с 1) умножается на ключевую матрицу; результат не приводится по модулю.',
                'matrix.decCap': 'Каждая тройка чисел $C_k$ умножается на обратную матрицу; должны получиться целые числа от 1 до 32.',
                'matrix.vA': 'ключевая матрица $3 \\times 3$, $\\det A \\ne 0$',
                'matrix.vB': '$k$-й блок открытого текста из 3 букв (А = 1 … Я = 32)',
                'matrix.vC': '$k$-я тройка чисел шифртекста',
                'matrix.vAdj': 'присоединённая матрица: транспонированная матрица алгебраических дополнений',
                'matrix.m': 'Матрица $A$',
                'matrix.badDet': '$\\det A = 0$ — матрица вырождена, обратной нет. Измените ключ.',
                'matrix.badChar': 'Недопустимый символ «{c}»! Шифртекст состоит только из целых чисел',
                'matrix.phCipher': 'Введите числа (например: 28 35 67 21 26 38)',
                'matrix.padded': 'В конец добавлена Х до полного блока из 3 букв',
                'matrix.rest': 'Количество чисел не кратно 3 — лишние числа в конце игнорируются.',
                'matrix.bad': 'Некоторые блоки не дают целых чисел от 1 до 32 (показаны ?) — шифртекст и ключ не согласованы.',
                'matrix.block': 'Блок',
                'matrix.calc': 'Вычисление',
                'matrix.keys': 'Ключевые матрицы',
            },
        },
        params: [{ id: 'm', type: 'matrix', size: 3, label: 'matrix.m', def: [[1, 4, 8], [3, 7, 2], [6, 9, 5]], min: -99, max: 99, mod: false }],
        input: { decrypt: 'numbers' },
        numbersInvalidKey: 'matrix.badChar',
        phCipher: 'matrix.phCipher',
        prepare(text, mode) {
            if (mode === 'decrypt') return parseNums(text.replace(/−/g, '-')).join(' ');
            const s = CipherKit.letters(text);
            return s.length % SIZE ? s + PAD.repeat(SIZE - (s.length % SIZE)) : s;
        },
        count: (clean, mode) => (mode === 'encrypt' ? clean.length : parseNums(clean).length),
        countOut: (result, mode) => (mode === 'encrypt' ? null : result.replace(/\s/g, '').length),
        format: raw => raw,
        validate(p) {
            return det(p.m) === 0 ? t('matrix.badDet') : null;
        },
        encrypt,
        decrypt,

        info(ctx) {
            const notes = [];
            if (ctx.isEnc && CipherKit.letters(ctx.text).length % SIZE) notes.push(['fa-circle-plus', t('matrix.padded')]);
            if (!ctx.isEnc && !ctx.error && ctx.clean) {
                const n = parseNums(ctx.clean).length;
                if (n % SIZE) notes.push(['fa-triangle-exclamation', t('matrix.rest')]);
                if (decrypt(ctx.clean, ctx.p).includes('?')) notes.push(['fa-triangle-exclamation', t('matrix.bad')]);
            }
            return notes.map(([i, s]) => `<div class="alert alert-info mt-2 first:mt-0"><i class="fas ${i} mt-0.5"></i><span>${esc(s)}</span></div>`).join('');
        },

        steps(ctx) {
            const r = ioRows(ctx.mode);
            const m = ctx.p.m, d = det(m), ad = adj(m);
            const items = ctx.isEnc
                ? blocks([...ctx.clean].map(num)).map(b => {
                    const c = mulVec(m, b);
                    return {
                        in: { ch: b.map(v => A[v - 1]).join(''), sub: b.join(', '), tone: 'plain' },
                        calc: { raw: m.map((row, i) => `<span class="calc">${CipherKit.tex(row.map((a, j) => term(a, b[j])).join(' + ') + ` = ${c[i]}`)}</span>`).join('') },
                        out: { ch: c.join(' '), tone: 'cipher' },
                    };
                })
                : blocks(parseNums(ctx.clean)).map(c => {
                    const v = decryptBlock(m, c);
                    const raw = mulVec(ad, c);
                    return {
                        in: { ch: c.join(' '), tone: 'cipher' },
                        calc: { raw: ad.map((row, i) => `<span class="calc">${CipherKit.tex(String.raw`\tfrac{1}{${d}}(` + row.map((a, j) => term(a, c[j])).join(' + ') + `) = ${Number.isInteger(raw[i] / d) ? raw[i] / d : String.raw`\tfrac{${raw[i]}}{${d}}`}`)}</span>`).join('') },
                        out: { ch: v.map(x => (x ? A[x - 1] : '?')).join(''), sub: v.map(x => x ?? '?').join(', '), tone: 'plain' },
                    };
                });
            return {
                rows: [
                    { key: 'in', label: r.in },
                    { key: 'calc', label: t('matrix.calc') },
                    { key: 'out', label: r.out },
                ],
                items,
            };
        },

        panels: [{
            id: 'keys', icon: 'fa-table-cells', showOnError: true,
            title: () => t('matrix.keys'),
            render(ctx) {
                const m = ctx.p.m, d = det(m);
                return `<div class="flex flex-wrap items-center gap-x-10 gap-y-4 text-lg">
                    <div>${CipherKit.tex('A = ' + pmatrix(m))}</div>
                    <div>${CipherKit.tex(String.raw`\operatorname{adj} A = ` + pmatrix(adj(m)))}</div>
                    <div class="${d ? 'text-fg-2' : 'text-red-600 dark:text-red-400'}">${CipherKit.tex(d ? String.raw`\det A = ${d}, \quad A^{-1} = \frac{1}{${d}}\, \operatorname{adj} A` : String.raw`\det A = 0`)}</div>
                </div>`;
            },
        }],
    });
})();
