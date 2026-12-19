// ==================== HOÁN VỊ CỘT THEO KHOÁ / ВЕРТИКАЛЬНАЯ ПЕРЕСТАНОВКА (mới) ====================
// Viết văn bản theo hàng dưới từ khoá (m cột), đọc các cột theo thứ tự chữ cái của khoá.
(function () {
    'use strict';
    const { A, cellGrid } = CipherKit;
    const { t } = I18N;
    const esc = GrassCCT.escapeHtml;
    const DEFAULT_KEY = 'ШИФР';

    // Chỉ số cột theo thứ tự đọc: sắp theo bảng chữ cái, chữ trùng → từ trái sang phải
    function columnOrder(key) {
        return key.split('')
            .map((ch, i) => ({ ch, i }))
            .sort((a, b) => A.indexOf(a.ch) - A.indexOf(b.ch) || a.i - b.i)
            .map(o => o.i);
    }

    function readOrder(L, key) {
        const m = key.length;
        const order = [];
        columnOrder(key).forEach(c => {
            for (let r = 0; r * m + c < L; r++) order.push(r * m + c);
        });
        return order;
    }

    const encrypt = (s, p) => readOrder(s.length, p.key).map(i => s[i]).join('');

    function decrypt(s, p) {
        const res = new Array(s.length);
        readOrder(s.length, p.key).forEach((i, k) => { res[i] = s[k]; });
        return res.join('');
    }

    CipherKit.mount({
        id: 'columnar',
        rules: 'columnar.rules',
        example: 'columnar.ex',
        math: {
            enc: String.raw`r = \left\lfloor \frac{i}{m} \right\rfloor, \qquad c = i \bmod m`,
            dec: String.raw`i = r \cdot m + c`,
            encCap: 'columnar.encCap',
            decCap: 'columnar.decCap',
            alphabet: false,
            vars: ['i', 'L', [String.raw`m`, 'columnar.vm'], [String.raw`r,\ c`, 'columnar.vrc']],
        },
        i18n: {
            vi: {
                'columnar.rules': `<p>Văn bản được viết <strong>theo hàng</strong> vào bảng có $m$ cột ($m$ = độ dài từ khoá). Các cột được xếp hạng theo <strong>thứ tự chữ cái</strong> của khoá (chữ trùng: từ trái sang phải), rồi đọc lần lượt từng cột từ trên xuống theo thứ hạng đó.</p>
<p>Ô trống ở hàng cuối được bỏ qua. Khoá để trống sẽ dùng <code>ШИФР</code>.</p>`,
                'columnar.ex': `<p>Khoá <code>ШИФР</code>: Ш = 24, И = 8, Ф = 20, Р = 16 → thứ hạng các cột <strong>4 · 1 · 3 · 2</strong>.</p>
<p><code>ПРИВЕТМИР</code> → hàng <code>ПРИВ</code> / <code>ЕТМИ</code> / <code>Р</code>. Đọc cột hạng 1 (И): <code>РТ</code>, hạng 2 (Р): <code>ВИ</code>, hạng 3 (Ф): <code>ИМ</code>, hạng 4 (Ш): <code>ПЕР</code> → <code>РТВИИМПЕР</code>.</p>`,
                'columnar.encCap': `Chữ thứ $i$ được ghi vào hàng $r$, cột $c$; sau đó đọc các cột theo thứ hạng của chữ khoá (hạng 1 trước).`,
                'columnar.decCap': `Tính số chữ của mỗi cột, chia bản mã vào các cột theo thứ hạng, rồi đọc lại theo hàng.`,
                'columnar.vm': `độ dài khoá = số cột`,
                'columnar.vrc': `hàng và cột của ô, đếm từ 0`,
                'columnar.grid': 'Bảng hoán vị',
                'columnar.order': 'Thứ tự đọc',
                'columnar.note': 'Hàng đầu là từ khoá, hàng thứ hai là thứ tự đọc cột.',
            },
            en: {
                'columnar.rules': `<p>The text is written <strong>row by row</strong> into a table with $m$ columns ($m$ = keyword length). Columns are ranked by the <strong>alphabetical order</strong> of the key letters (ties: left to right) and read top to bottom in that order.</p>
<p>Empty cells in the last row are skipped. An empty key falls back to <code>ШИФР</code>.</p>`,
                'columnar.ex': `<p>Key <code>ШИФР</code>: Ш = 24, И = 8, Ф = 20, Р = 16 → column ranks <strong>4 · 1 · 3 · 2</strong>.</p>
<p><code>ПРИВЕТМИР</code> → rows <code>ПРИВ</code> / <code>ЕТМИ</code> / <code>Р</code>. Read rank 1 (И): <code>РТ</code>, rank 2 (Р): <code>ВИ</code>, rank 3 (Ф): <code>ИМ</code>, rank 4 (Ш): <code>ПЕР</code> → <code>РТВИИМПЕР</code>.</p>`,
                'columnar.encCap': `Letter $i$ goes to row $r$, column $c$; the columns are then read in the rank order of the key letters (rank 1 first).`,
                'columnar.decCap': `Work out how many letters each column holds, fill the columns in rank order, then read the rows.`,
                'columnar.vm': `key length = number of columns`,
                'columnar.vrc': `row and column of the cell, counted from 0`,
                'columnar.grid': 'Transposition table',
                'columnar.order': 'Read order',
                'columnar.note': 'The first row is the keyword, the second row is the column read order.',
            },
            ru: {
                'columnar.rules': `<p>Текст записывается <strong>по строкам</strong> в таблицу из $m$ столбцов ($m$ — длина ключевого слова). Столбцы нумеруются в <strong>алфавитном порядке</strong> букв ключа (одинаковые — слева направо) и читаются сверху вниз в этом порядке.</p>
<p>Пустые клетки последней строки пропускаются. Если ключ не задан, используется <code>ШИФР</code>.</p>`,
                'columnar.ex': `<p>Ключ <code>ШИФР</code>: Ш = 24, И = 8, Ф = 20, Р = 16 → порядок столбцов <strong>4 · 1 · 3 · 2</strong>.</p>
<p><code>ПРИВЕТМИР</code> → строки <code>ПРИВ</code> / <code>ЕТМИ</code> / <code>Р</code>. Читаем столбец 1 (И): <code>РТ</code>, 2 (Р): <code>ВИ</code>, 3 (Ф): <code>ИМ</code>, 4 (Ш): <code>ПЕР</code> → <code>РТВИИМПЕР</code>.</p>`,
                'columnar.encCap': `Буква $i$ записывается в строку $r$, столбец $c$; затем столбцы читаются в порядке номеров букв ключа (сначала 1).`,
                'columnar.decCap': `Определяется число букв в каждом столбце, шифртекст раскладывается по столбцам в порядке номеров, затем читается по строкам.`,
                'columnar.vm': `длина ключа = число столбцов`,
                'columnar.vrc': `строка и столбец клетки, считая с 0`,
                'columnar.grid': 'Таблица перестановки',
                'columnar.order': 'Порядок чтения',
                'columnar.note': 'Первая строка — ключ, вторая — порядок чтения столбцов.',
            },
        },
        params: [{ id: 'key', type: 'letters', label: 'param.key', def: '', fallback: DEFAULT_KEY }],
        encrypt,
        decrypt,

        info(ctx) {
            const order = columnOrder(ctx.p.key);
            const rank = new Array(order.length);
            order.forEach((c, k) => { rank[c] = k + 1; });
            const key = ctx.p.key.length > 25 ? ctx.p.key.slice(0, 25) + '…' : ctx.p.key;
            return `<div class="alert alert-info"><i class="fas fa-key mt-0.5"></i><span class="break-all">${esc(key)} → ${esc(t('columnar.order'))}: ${rank.slice(0, 25).join('-')}</span></div>`;
        },

        panels: [{
            id: 'grid', icon: 'fa-table-columns',
            title: () => t('columnar.grid'),
            render(ctx) {
                if (!ctx.clean) return CipherKit.emptyState();
                const key = ctx.p.key, m = key.length;
                const plain = ctx.isEnc ? ctx.clean : decrypt(ctx.clean, ctx.p);
                const rank = new Array(m);
                columnOrder(key).forEach((c, k) => { rank[c] = k + 1; });
                const grid = [
                    key.split('').map(ch => ({ ch, cls: 'cell-head' })),
                    rank.map(r => ({ ch: r, cls: 'cell-head !text-xs' })),
                ];
                for (let r = 0; r * m < plain.length; r++) {
                    grid.push(key.split('').map((_, c) => (r * m + c < plain.length ? plain[r * m + c] : '')));
                }
                return cellGrid(grid) + `<p class="note mt-3"><i class="fas fa-circle-info mr-1"></i>${esc(t('columnar.note'))}</p>`;
            },
        }],
    });
})();
