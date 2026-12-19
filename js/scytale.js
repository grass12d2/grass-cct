// ==================== SCYTALE / СКИТАЛА (mới) ====================
// Viết văn bản theo hàng quanh cây gậy có n mặt (n hàng, m = ⌈L/n⌉ cột), đọc theo cột.
(function () {
    'use strict';
    const { cellGrid } = CipherKit;
    const { t } = I18N;
    const esc = GrassCCT.escapeHtml;

    // Thứ tự đọc: theo cột, bỏ qua ô trống ở cuối hàng cuối
    function readOrder(L, n) {
        const m = Math.ceil(L / n);
        const order = [];
        for (let c = 0; c < m; c++) for (let r = 0; r < n; r++) {
            const i = r * m + c;
            if (i < L) order.push(i);
        }
        return order;
    }

    const encrypt = (s, p) => readOrder(s.length, p.n).map(i => s[i]).join('');

    function decrypt(s, p) {
        const res = new Array(s.length);
        readOrder(s.length, p.n).forEach((i, k) => { res[i] = s[k]; });
        return res.join('');
    }

    CipherKit.mount({
        id: 'scytale',
        rules: 'scytale.rules',
        example: 'scytale.ex',
        math: {
            enc: String.raw`r = \left\lfloor \frac{i}{m} \right\rfloor, \qquad c = i \bmod m, \qquad m = \left\lceil \frac{L}{n} \right\rceil`,
            dec: String.raw`i = r \cdot m + c`,
            encCap: 'scytale.encCap',
            decCap: 'scytale.decCap',
            alphabet: false,
            vars: ['i', 'L', [String.raw`n`, 'scytale.vn'], [String.raw`m`, 'scytale.vm'], [String.raw`r,\ c`, 'scytale.vrc']],
        },
        i18n: {
            vi: {
                'scytale.rules': `<p>Dải giấy được quấn quanh cây gậy có <strong>$n$ mặt</strong>. Văn bản được viết theo hàng dọc thân gậy — $n$ hàng, mỗi hàng $m = \\lceil L/n \\rceil$ chữ — rồi tháo dải giấy ra và đọc <strong>theo cột</strong>.</p>
<p>Ô trống ở cuối hàng cuối được bỏ qua khi đọc. Khoá là số mặt $n$.</p>`,
                'scytale.ex': `<p>$n = 3$, <code>ШИФРСКИТАЛА</code> ($L = 11$) → $m = \\lceil 11/3 \\rceil = 4$.</p>
<p>Các hàng <code>ШИФР</code> / <code>СКИТ</code> / <code>АЛА</code>; đọc theo cột: <code>ШСА</code> · <code>ИКЛ</code> · <code>ФИА</code> · <code>РТ</code> → <code>ШСАИКЛФИАРТ</code>.</p>`,
                'scytale.encCap': `Chữ thứ $i$ được ghi vào hàng $r$, cột $c$; bản mã đọc lần lượt cột $0, 1, \\dots, m - 1$.`,
                'scytale.decCap': `Chia bản mã vào các cột theo đúng thứ tự, rồi đọc lại theo hàng.`,
                'scytale.vn': `số mặt của gậy = số hàng`,
                'scytale.vm': `số chữ trên mỗi hàng`,
                'scytale.vrc': `hàng và cột của ô, đếm từ 0`,
                'scytale.n': 'Số mặt $n$',
                'scytale.grid': 'Văn bản quấn quanh gậy',
                'scytale.note': 'Mỗi hàng là một mặt của gậy. Mã hoá: ghi theo hàng, đọc theo cột. Giải mã: ngược lại.',
            },
            en: {
                'scytale.rules': `<p>A strip of parchment is wound around a rod with <strong>$n$ faces</strong>. The text is written along the rod — $n$ rows of $m = \\lceil L/n \\rceil$ letters — and the strip, once unwound, is read <strong>column by column</strong>.</p>
<p>Empty cells at the end of the last row are skipped. The key is the number of faces $n$.</p>`,
                'scytale.ex': `<p>$n = 3$, <code>ШИФРСКИТАЛА</code> ($L = 11$) → $m = \\lceil 11/3 \\rceil = 4$.</p>
<p>Rows <code>ШИФР</code> / <code>СКИТ</code> / <code>АЛА</code>; reading by columns: <code>ШСА</code> · <code>ИКЛ</code> · <code>ФИА</code> · <code>РТ</code> → <code>ШСАИКЛФИАРТ</code>.</p>`,
                'scytale.encCap': `Letter $i$ goes to row $r$, column $c$; the ciphertext reads columns $0, 1, \\dots, m - 1$ in turn.`,
                'scytale.decCap': `Fill the columns with the ciphertext in order, then read the rows.`,
                'scytale.vn': `number of faces of the rod = number of rows`,
                'scytale.vm': `letters per row`,
                'scytale.vrc': `row and column of the cell, counted from 0`,
                'scytale.n': 'Faces $n$',
                'scytale.grid': 'Text wound around the rod',
                'scytale.note': 'Each row is one face of the rod. Encryption: write by rows, read by columns. Decryption: the reverse.',
            },
            ru: {
                'scytale.rules': `<p>Лента наматывается на жезл с <strong>$n$ гранями</strong>. Текст пишется вдоль жезла — $n$ строк по $m = \\lceil L/n \\rceil$ букв, — а после разматывания лента читается <strong>по столбцам</strong>.</p>
<p>Пустые клетки в конце последней строки пропускаются. Ключ — число граней $n$.</p>`,
                'scytale.ex': `<p>$n = 3$, <code>ШИФРСКИТАЛА</code> ($L = 11$) → $m = \\lceil 11/3 \\rceil = 4$.</p>
<p>Строки <code>ШИФР</code> / <code>СКИТ</code> / <code>АЛА</code>; чтение по столбцам: <code>ШСА</code> · <code>ИКЛ</code> · <code>ФИА</code> · <code>РТ</code> → <code>ШСАИКЛФИАРТ</code>.</p>`,
                'scytale.encCap': `Буква $i$ записывается в строку $r$, столбец $c$; шифртекст читается по столбцам $0, 1, \\dots, m - 1$.`,
                'scytale.decCap': `Шифртекст раскладывается по столбцам в том же порядке, затем читается по строкам.`,
                'scytale.vn': `число граней жезла = число строк`,
                'scytale.vm': `число букв в строке`,
                'scytale.vrc': `строка и столбец клетки, считая с 0`,
                'scytale.n': 'Граней $n$',
                'scytale.grid': 'Текст на жезле',
                'scytale.note': 'Каждая строка — одна грань жезла. Зашифрование: запись по строкам, чтение по столбцам. Расшифрование — наоборот.',
            },
        },
        params: [{ id: 'n', type: 'int', label: 'scytale.n', min: 2, max: 20, def: 3 }],
        encrypt,
        decrypt,

        panels: [{
            id: 'grid', icon: 'fa-scroll',
            title: ctx => `${t('scytale.grid')} <span class="panel-sub">($n = ${ctx.p.n}$)</span>`,
            render(ctx) {
                if (!ctx.clean) return CipherKit.emptyState();
                const plain = ctx.isEnc ? ctx.clean : decrypt(ctx.clean, ctx.p);
                const L = plain.length, n = ctx.p.n, m = Math.ceil(L / n);
                const rank = new Array(L);
                readOrder(L, n).forEach((i, k) => { rank[i] = k + 1; });
                const grid = [];
                for (let r = 0; r < n; r++) {
                    const row = [];
                    for (let c = 0; c < m; c++) {
                        const i = r * m + c;
                        row.push(i < L ? { ch: plain[i], title: `#${rank[i]}` } : '');
                    }
                    grid.push(row);
                }
                return cellGrid(grid) + `<p class="note mt-3"><i class="fas fa-circle-info mr-1"></i>${esc(t('scytale.note'))}</p>`;
            },
        }],
    });
})();
