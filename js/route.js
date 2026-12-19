// ==================== HOÁN VỊ THEO TUYẾN / МАРШРУТНАЯ ПЕРЕСТАНОВКА (mới) ====================
// Theo tài liệu ЛАБКРИПТ (mục 10): ghi vào bảng k cột theo hàng kiểu rắn (trái→phải, phải→trái…),
// đọc theo cột bắt đầu từ góc trên bên phải, xen kẽ trên→dưới và dưới→trên. Ô trống ở hàng cuối bị bỏ qua.
(function () {
    'use strict';
    const { cellGrid } = CipherKit;
    const { t } = I18N;
    const esc = GrassCCT.escapeHtml;

    // Vị trí (hàng, cột) của chữ thứ i khi ghi kiểu rắn
    function writeCells(L, k) {
        const cells = [];
        for (let i = 0; i < L; i++) {
            const r = Math.floor(i / k), cc = i % k;
            cells.push([r, r % 2 === 0 ? cc : k - 1 - cc]);
        }
        return cells;
    }

    // Thứ tự đọc: cột k−1, k−2, …, 0; cột thứ j (đếm từ phải) đi xuống nếu j chẵn, đi lên nếu j lẻ
    function readCells(L, k) {
        const R = Math.ceil(L / k);
        const used = new Set(writeCells(L, k).map(([r, c]) => r * k + c));
        const cells = [];
        for (let j = 0; j < k; j++) {
            const c = k - 1 - j;
            for (let s = 0; s < R; s++) {
                const r = j % 2 === 0 ? s : R - 1 - s;
                if (used.has(r * k + c)) cells.push([r, c]);
            }
        }
        return cells;
    }

    function encrypt(s, p) {
        const k = p.k, grid = {};
        writeCells(s.length, k).forEach(([r, c], i) => { grid[r * k + c] = s[i]; });
        return readCells(s.length, k).map(([r, c]) => grid[r * k + c]).join('');
    }

    function decrypt(s, p) {
        const k = p.k, grid = {};
        readCells(s.length, k).forEach(([r, c], i) => { grid[r * k + c] = s[i]; });
        return writeCells(s.length, k).map(([r, c]) => grid[r * k + c]).join('');
    }

    CipherKit.mount({
        id: 'route',
        rules: 'route.rules',
        example: 'route.ex',
        math: {
            cards: [
                {
                    icon: 'fa-arrow-right-arrow-left', label: 'route.fWrite', cap: 'route.fWriteCap',
                    tex: String.raw`r = \left\lfloor \frac{i}{k} \right\rfloor, \qquad c = \begin{cases} i \bmod k, & r \bmod 2 = 0 \\ k - 1 - (i \bmod k), & r \bmod 2 = 1 \end{cases}`,
                },
                {
                    icon: 'fa-arrows-up-down', label: 'route.fRead', cap: 'route.fReadCap',
                    tex: String.raw`c_j = k - 1 - j, \qquad r: \begin{cases} 0 \to R - 1, & j \bmod 2 = 0 \\ R - 1 \to 0, & j \bmod 2 = 1 \end{cases}`,
                },
            ],
            alphabet: false,
            vars: ['i', 'L', [String.raw`k`, 'route.vk'], [String.raw`R = \lceil L / k \rceil`, 'route.vR'], [String.raw`r,\ c`, 'route.vrc'], [String.raw`j`, 'route.vj']],
        },
        i18n: {
            vi: {
                'route.rules': `<p>Văn bản được ghi vào bảng có <strong>$k$ cột</strong> theo <strong>đường rắn</strong>: hàng 0 từ trái sang phải, hàng 1 từ phải sang trái, rồi cứ thế xen kẽ.</p>
<p>Bản mã được đọc <strong>theo cột</strong>, bắt đầu từ góc trên bên phải: cột cuối đọc từ trên xuống, cột kế tiếp từ dưới lên, cứ thế xen kẽ. Ô trống ở hàng cuối được bỏ qua. Khoá là số cột $k$.</p>`,
                'route.ex': `<p>$k = 7$, <code>ПРИМЕР МАРШРУТНОЙ ПЕРЕСТАНОВКИ</code> ($L = 28$, $R = 4$). Các hàng:</p>
<p><code>ПРИМЕРМ</code> → / <code>НТУРШРА</code> ← / <code>ОЙПЕРЕС</code> → / <code>ИКВОНАТ</code> ←</p>
<p>Đọc cột từ phải: <code>МАСТ</code> ↓ · <code>АЕРР</code> ↑ · <code>ЕШРН</code> ↓ · <code>ОЕРМ</code> ↑ · <code>ИУПВ</code> ↓ · <code>КЙТР</code> ↑ · <code>ПНОИ</code> ↓ → <code>МАСТАЕРРЕШРНОЕРМИУПВКЙТРПНОИ</code>.</p>`,
                'route.fWrite': 'Ghi theo hàng kiểu rắn',
                'route.fWriteCap': 'Chữ thứ $i$ vào hàng $r$, cột $c$; hàng lẻ ghi từ phải sang trái.',
                'route.fRead': 'Đọc theo cột từ phải sang trái',
                'route.fReadCap': 'Cột thứ $j$ tính từ bên phải: $j$ chẵn đọc xuống, $j$ lẻ đọc lên. Giải mã đi ngược lại.',
                'route.vk': 'số cột của bảng (khoá)',
                'route.vR': 'số hàng của bảng',
                'route.vrc': 'hàng và cột của ô, đếm từ 0',
                'route.vj': 'thứ tự cột khi đọc, đếm từ bên phải, bắt đầu từ 0',
                'route.k': 'Số cột $k$',
                'route.grid': 'Bảng hoán vị',
                'route.note': 'Số nhỏ ở góc ô là thứ tự chữ đó trong bản mã. Hàng lẻ được ghi từ phải sang trái.',
            },
            en: {
                'route.rules': `<p>The text is written into a table with <strong>$k$ columns</strong> along a <strong>snake route</strong>: row 0 left to right, row 1 right to left, and so on.</p>
<p>The ciphertext is read <strong>by columns</strong>, starting from the top-right corner: the last column top to bottom, the next one bottom to top, alternating. Empty cells in the last row are skipped. The key is the number of columns $k$.</p>`,
                'route.ex': `<p>$k = 7$, <code>ПРИМЕР МАРШРУТНОЙ ПЕРЕСТАНОВКИ</code> ($L = 28$, $R = 4$). Rows:</p>
<p><code>ПРИМЕРМ</code> → / <code>НТУРШРА</code> ← / <code>ОЙПЕРЕС</code> → / <code>ИКВОНАТ</code> ←</p>
<p>Reading columns from the right: <code>МАСТ</code> ↓ · <code>АЕРР</code> ↑ · <code>ЕШРН</code> ↓ · <code>ОЕРМ</code> ↑ · <code>ИУПВ</code> ↓ · <code>КЙТР</code> ↑ · <code>ПНОИ</code> ↓ → <code>МАСТАЕРРЕШРНОЕРМИУПВКЙТРПНОИ</code>.</p>`,
                'route.fWrite': 'Write rows along a snake',
                'route.fWriteCap': 'Letter $i$ goes to row $r$, column $c$; odd rows are written right to left.',
                'route.fRead': 'Read columns from right to left',
                'route.fReadCap': 'Column $j$ counted from the right: even $j$ is read downwards, odd $j$ upwards. Decryption reverses this.',
                'route.vk': 'number of columns (the key)',
                'route.vR': 'number of rows',
                'route.vrc': 'row and column of the cell, counted from 0',
                'route.vj': 'reading order of the columns, counted from the right, starting at 0',
                'route.k': 'Columns $k$',
                'route.grid': 'Transposition table',
                'route.note': 'The small number in each cell is that letter’s position in the ciphertext. Odd rows are written right to left.',
            },
            ru: {
                'route.rules': `<p>Текст вписывается в таблицу из <strong>$k$ столбцов</strong> по маршруту <strong>«змейкой»</strong>: строка 0 слева направо, строка 1 справа налево и так далее поочерёдно.</p>
<p>Шифртекст считывается <strong>по столбцам</strong>, начиная с правого верхнего угла: последний столбец сверху вниз, следующий снизу вверх, поочерёдно. Пустые клетки последней строки пропускаются. Ключ — число столбцов $k$.</p>`,
                'route.ex': `<p>$k = 7$, <code>ПРИМЕР МАРШРУТНОЙ ПЕРЕСТАНОВКИ</code> ($L = 28$, $R = 4$). Строки:</p>
<p><code>ПРИМЕРМ</code> → / <code>НТУРШРА</code> ← / <code>ОЙПЕРЕС</code> → / <code>ИКВОНАТ</code> ←</p>
<p>Чтение столбцов справа: <code>МАСТ</code> ↓ · <code>АЕРР</code> ↑ · <code>ЕШРН</code> ↓ · <code>ОЕРМ</code> ↑ · <code>ИУПВ</code> ↓ · <code>КЙТР</code> ↑ · <code>ПНОИ</code> ↓ → <code>МАСТАЕРРЕШРНОЕРМИУПВКЙТРПНОИ</code>.</p>`,
                'route.fWrite': 'Запись по строкам змейкой',
                'route.fWriteCap': 'Буква $i$ попадает в строку $r$, столбец $c$; нечётные строки пишутся справа налево.',
                'route.fRead': 'Чтение по столбцам справа налево',
                'route.fReadCap': 'Столбец $j$, считая справа: чётный $j$ читается вниз, нечётный — вверх. Расшифрование — в обратном порядке.',
                'route.vk': 'число столбцов таблицы (ключ)',
                'route.vR': 'число строк таблицы',
                'route.vrc': 'строка и столбец клетки, считая с 0',
                'route.vj': 'порядок чтения столбцов справа, начиная с 0',
                'route.k': 'Столбцов $k$',
                'route.grid': 'Таблица перестановки',
                'route.note': 'Маленькое число в клетке — позиция буквы в шифртексте. Нечётные строки записаны справа налево.',
            },
        },
        params: [{ id: 'k', type: 'int', label: 'route.k', min: 2, max: 20, def: 7 }],
        encrypt,
        decrypt,

        panels: [{
            id: 'grid', icon: 'fa-route',
            title: ctx => `${t('route.grid')} <span class="panel-sub">($k = ${ctx.p.k}$)</span>`,
            render(ctx) {
                if (!ctx.clean) return CipherKit.emptyState();
                const plain = ctx.isEnc ? ctx.clean : decrypt(ctx.clean, ctx.p);
                const L = plain.length, k = ctx.p.k, R = Math.ceil(L / k);
                const rank = {};
                readCells(L, k).forEach(([r, c], n) => { rank[r * k + c] = n + 1; });
                const grid = Array.from({ length: R }, () => new Array(k).fill(''));
                writeCells(L, k).forEach(([r, c], i) => {
                    grid[r][c] = { ch: plain[i], sub: rank[r * k + c], title: `#${rank[r * k + c]}` };
                });
                return cellGrid(grid) + `<p class="note mt-3"><i class="fas fa-circle-info mr-1"></i>${esc(t('route.note'))}</p>`;
            },
        }],
    });
})();
