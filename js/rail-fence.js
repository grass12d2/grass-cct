// ==================== RAIL FENCE / «ИЗГОРОДЬ» (mới) ====================
// Viết văn bản theo đường zigzag trên n hàng rào, đọc lần lượt từng hàng.
(function () {
    'use strict';
    const { cellGrid } = CipherKit;
    const { t } = I18N;
    const esc = GrassCCT.escapeHtml;
    const MAX_COLS = 200;

    // Hàng rào của từng vị trí: 0,1,…,n−1,n−2,…,1,0,1,…
    function rails(L, n) {
        const out = [];
        let r = 0, d = 1;
        for (let i = 0; i < L; i++) {
            out.push(r);
            if (n > 1) {
                if (r === 0) d = 1;
                else if (r === n - 1) d = -1;
                r += d;
            }
        }
        return out;
    }

    function readOrder(L, n) {
        const rs = rails(L, n);
        const order = [];
        for (let r = 0; r < n; r++) for (let i = 0; i < L; i++) if (rs[i] === r) order.push(i);
        return order;
    }

    const encrypt = (s, p) => readOrder(s.length, p.n).map(i => s[i]).join('');

    function decrypt(s, p) {
        const res = new Array(s.length);
        readOrder(s.length, p.n).forEach((i, k) => { res[i] = s[k]; });
        return res.join('');
    }

    CipherKit.mount({
        id: 'rail-fence',
        rules: 'rail.rules',
        example: 'rail.ex',
        math: {
            enc: String.raw`r(i) = \min\bigl(i \bmod T,\; T - (i \bmod T)\bigr), \qquad T = 2(n - 1)`,
            dec: String.raw`L_r = \#\{\, i < L : r(i) = r \,\}`,
            encCap: 'rail.encCap',
            decCap: 'rail.decCap',
            alphabet: false,
            vars: ['i', 'L', [String.raw`n`, 'rail.vn'], [String.raw`T`, 'rail.vT'], [String.raw`r(i)`, 'rail.vr'], [String.raw`L_r`, 'rail.vLr']],
        },
        i18n: {
            vi: {
                'rail.rules': `<p>Văn bản được viết theo <strong>đường zigzag</strong> đi xuống rồi đi lên giữa $n$ hàng rào, sau đó đọc nối tiếp <strong>từng hàng</strong> từ trên xuống.</p>
<p>Đường zigzag lặp lại sau mỗi chu kỳ $T = 2(n - 1)$ chữ. Khi $n \\ge L$ (độ dài văn bản), bản mã giống bản gốc.</p>`,
                'rail.ex': `<p>$n = 3$ → $T = 4$, các hàng lần lượt là $r = 0, 1, 2, 1, 0, 1, 2, 1, \\dots$</p>
<p><code>ЗАБОРЗИГЗАГ</code> → hàng 0: <code>ЗРЗ</code>, hàng 1: <code>АОЗГА</code>, hàng 2: <code>БИГ</code> → <code>ЗРЗАОЗГАБИГ</code>.</p>`,
                'rail.encCap': `Chữ thứ $i$ nằm ở hàng $r(i)$; bản mã là hàng $0$, rồi hàng $1$, …, hàng $n - 1$.`,
                'rail.decCap': `Đếm số chữ của từng hàng, cắt bản mã thành các đoạn dài $L_0, L_1, \\dots$, rồi đọc lại theo zigzag.`,
                'rail.vn': `số hàng rào (khoá)`,
                'rail.vT': `chu kỳ của đường zigzag`,
                'rail.vr': `hàng chứa chữ thứ $i$, đếm từ 0`,
                'rail.vLr': `số chữ trên hàng $r$`,
                'rail.n': 'Số hàng $n$',
                'rail.grid': 'Đường zigzag',
                'rail.note': 'Mã hoá: ghi theo zigzag, đọc từng hàng. Giải mã: chia bản mã vào các hàng rồi đọc theo zigzag.',
                'rail.cut': 'Chỉ hiển thị {n} cột đầu tiên',
            },
            en: {
                'rail.rules': `<p>The text is written in a <strong>zigzag</strong> going down and up across $n$ rails, then read <strong>rail by rail</strong> from top to bottom.</p>
<p>The zigzag repeats every $T = 2(n - 1)$ letters. When $n \\ge L$ (the text length), the ciphertext equals the plaintext.</p>`,
                'rail.ex': `<p>$n = 3$ → $T = 4$, the rails go $r = 0, 1, 2, 1, 0, 1, 2, 1, \\dots$</p>
<p><code>ЗАБОРЗИГЗАГ</code> → rail 0: <code>ЗРЗ</code>, rail 1: <code>АОЗГА</code>, rail 2: <code>БИГ</code> → <code>ЗРЗАОЗГАБИГ</code>.</p>`,
                'rail.encCap': `Letter $i$ lies on rail $r(i)$; the ciphertext is rail $0$, then rail $1$, …, rail $n - 1$.`,
                'rail.decCap': `Count the letters of each rail, cut the ciphertext into pieces of length $L_0, L_1, \\dots$, then read along the zigzag.`,
                'rail.vn': `number of rails (the key)`,
                'rail.vT': `period of the zigzag`,
                'rail.vr': `rail holding letter $i$, counted from 0`,
                'rail.vLr': `number of letters on rail $r$`,
                'rail.n': 'Rails $n$',
                'rail.grid': 'Zigzag pattern',
                'rail.note': 'Encryption: write in a zigzag, read rail by rail. Decryption: fill the rails with the ciphertext, then read the zigzag.',
                'rail.cut': 'Only the first {n} columns are shown',
            },
            ru: {
                'rail.rules': `<p>Текст записывается <strong>зигзагом</strong> вниз и вверх по $n$ строкам («перекладинам»), затем читается <strong>построчно</strong> сверху вниз.</p>
<p>Зигзаг повторяется с периодом $T = 2(n - 1)$ букв. При $n \\ge L$ (длина текста) шифртекст совпадает с открытым текстом.</p>`,
                'rail.ex': `<p>$n = 3$ → $T = 4$, строки по порядку $r = 0, 1, 2, 1, 0, 1, 2, 1, \\dots$</p>
<p><code>ЗАБОРЗИГЗАГ</code> → строка 0: <code>ЗРЗ</code>, строка 1: <code>АОЗГА</code>, строка 2: <code>БИГ</code> → <code>ЗРЗАОЗГАБИГ</code>.</p>`,
                'rail.encCap': `Буква $i$ лежит в строке $r(i)$; шифртекст — строка $0$, затем строка $1$, …, строка $n - 1$.`,
                'rail.decCap': `Подсчитывается число букв в каждой строке, шифртекст делится на части длины $L_0, L_1, \\dots$, затем читается зигзагом.`,
                'rail.vn': `число строк (ключ)`,
                'rail.vT': `период зигзага`,
                'rail.vr': `строка, содержащая букву $i$, считая с 0`,
                'rail.vLr': `число букв в строке $r$`,
                'rail.n': 'Строк $n$',
                'rail.grid': 'Зигзаг',
                'rail.note': 'Зашифрование: запись зигзагом, чтение по строкам. Расшифрование: заполнение строк шифртекстом и чтение зигзагом.',
                'rail.cut': 'Показаны только первые {n} столбцов',
            },
        },
        params: [{ id: 'n', type: 'int', label: 'rail.n', min: 2, max: 12, def: 3 }],
        encrypt,
        decrypt,

        panels: [{
            id: 'grid', icon: 'fa-wave-square',
            title: ctx => `${t('rail.grid')} <span class="panel-sub">($n = ${ctx.p.n}$)</span>`,
            render(ctx) {
                if (!ctx.clean) return CipherKit.emptyState();
                const plain = (ctx.isEnc ? ctx.clean : decrypt(ctx.clean, ctx.p)).slice(0, MAX_COLS);
                const rs = rails(plain.length, ctx.p.n);
                const grid = Array.from({ length: ctx.p.n }, (_, r) =>
                    plain.split('').map((ch, i) => (rs[i] === r ? { ch, cls: 'cell-hi' } : '')));
                let h = cellGrid(grid, { emptyMark: '·', compact: true });
                const notes = [t('rail.note')];
                if (ctx.clean.length > MAX_COLS) notes.push(t('rail.cut', { n: MAX_COLS }));
                return h + `<p class="note mt-3"><i class="fas fa-circle-info mr-1"></i>${notes.map(GrassMath.text).join(' · ')}</p>`;
            },
        }],
    });
})();
