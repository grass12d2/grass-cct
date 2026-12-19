// ==================== POLYBIUS ====================
(function () {
    'use strict';
    const { ioRows } = CipherKit;
    const { t } = I18N;
    const esc = GrassCCT.escapeHtml;

    const POLYBIUS_GRID = [
        ['А', 'Б', 'В', 'Г', 'Д', 'Е'],
        ['Ж', 'З', 'И', 'Й', 'К', 'Л'],
        ['М', 'Н', 'О', 'П', 'Р', 'С'],
        ['Т', 'У', 'Ф', 'Х', 'Ц', 'Ч'],
        ['Ш', 'Щ', 'Ъ', 'Ы', 'Ь', 'Э'],
        ['Ю', 'Я', '–', '–', '–', '–'],
    ];

    const charToCoords = {};
    const coordsToChar = {};
    for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 6; c++) {
            const ch = POLYBIUS_GRID[r][c];
            const key = `${r + 1}${c + 1}`;
            if (ch !== '–') charToCoords[ch] = key;
            coordsToChar[key] = ch;
        }
    }
    const INVALID_PAIRS = ['63', '64', '65', '66'];

    function encrypt(clean) {
        let out = '';
        for (const ch of clean) out += charToCoords[ch] || '';
        return out;
    }

    // Đọc từng cặp chữ số; cặp lẻ cuối cùng bị bỏ qua; cặp 63–66 → '–'
    function decrypt(digits) {
        const pairs = digits.match(/\d\d/g) || [];
        return pairs.map(p => (coordsToChar[p] && coordsToChar[p] !== '–' ? coordsToChar[p] : '–')).join('');
    }

    CipherKit.mount({
        id: 'polybius',
        rules: 'polybius.rules',
        example: 'polybius.ex',
        math: {
            enc: String.raw`r = \left\lfloor \frac{x}{6} \right\rfloor + 1, \qquad c = (x \bmod 6) + 1`,
            dec: String.raw`x = 6\,(r - 1) + (c - 1)`,
            vars: ['x', [String.raw`r`, 'polybius.vr'], [String.raw`c`, 'polybius.vc']],
        },
        input: { decrypt: 'polybius' },
        polybiusInvalidKey: 'polybius.invalid',
        phCipher: 'polybius.phCipher',
        prepare: (text, mode) => (mode === 'encrypt' ? CipherKit.letters(text) : text.replace(/[^1-6]/g, '')),
        count: (clean, mode) => (mode === 'encrypt' ? clean.length : Math.floor(clean.length / 2)),
        i18n: {
            vi: {
                'polybius.rules': `<p>32 chữ cái được viết lần lượt theo hàng vào <strong>bảng $6 \\times 6$</strong>. Mỗi chữ cái được thay bằng <strong>cặp số (hàng, cột)</strong>; hàng và cột đánh số từ 1 đến 6.</p>
<p>Bản mã được chia thành cụm 5 chữ số. Khi giải mã chỉ chấp nhận chữ số <strong>1–6</strong>; các ô trống 63–66 hiển thị là <code>–</code>.</p>`,
                'polybius.ex': `<ul><li>П: $x = 15$ → $r = \\lfloor 15/6 \\rfloor + 1 = 3$, $c = (15 \\bmod 6) + 1 = 4$ → <code>34</code></li><li>Я: $x = 31$ → $r = 6$, $c = 2$ → <code>62</code></li><li>Giải mã <code>34</code>: $x = 6 \\cdot 2 + 3 = 15$ → П</li></ul>`,
                'polybius.vr': `số hàng trong bảng, 1…6`,
                'polybius.vc': `số cột trong bảng, 1…6`,
                'polybius.grid': 'Bảng Polybius $6 \\times 6$',
                'polybius.phCipher': 'Nhập các cặp số 1–6 (ví dụ: 35 36 23)',
                'polybius.invalid': 'Ký tự không hợp lệ đã bị loại bỏ: {c}. Chỉ chấp nhận số 1–6',
                'polybius.gridNote': 'Ô tô màu là các chữ cái có trong văn bản; ô đỏ là cặp số không dùng',
            },
            en: {
                'polybius.rules': `<p>The 32 letters are written row by row into a <strong>$6 \\times 6$ square</strong>. Each letter is replaced by a <strong>pair of digits (row, column)</strong>; rows and columns are numbered 1 to 6.</p>
<p>The ciphertext is split into groups of 5 digits. Decryption accepts only digits <strong>1–6</strong>; the empty cells 63–66 are shown as <code>–</code>.</p>`,
                'polybius.ex': `<ul><li>П: $x = 15$ → $r = \\lfloor 15/6 \\rfloor + 1 = 3$, $c = (15 \\bmod 6) + 1 = 4$ → <code>34</code></li><li>Я: $x = 31$ → $r = 6$, $c = 2$ → <code>62</code></li><li>Decrypt <code>34</code>: $x = 6 \\cdot 2 + 3 = 15$ → П</li></ul>`,
                'polybius.vr': `row number in the square, 1…6`,
                'polybius.vc': `column number in the square, 1…6`,
                'polybius.grid': 'Polybius $6 \\times 6$ square',
                'polybius.phCipher': 'Enter pairs of digits 1–6 (e.g. 35 36 23)',
                'polybius.invalid': 'Invalid characters removed: {c}. Only digits 1–6 are accepted',
                'polybius.gridNote': 'Highlighted cells are letters used in the text; red cells are unused pairs',
            },
            ru: {
                'polybius.rules': `<p>32 буквы записываются по строкам в <strong>квадрат $6 \\times 6$</strong>. Каждая буква заменяется <strong>парой цифр (строка, столбец)</strong>; строки и столбцы нумеруются от 1 до 6.</p>
<p>Шифртекст разбивается на группы по 5 цифр. При расшифровании принимаются только цифры <strong>1–6</strong>; пустые клетки 63–66 отображаются как <code>–</code>.</p>`,
                'polybius.ex': `<ul><li>П: $x = 15$ → $r = \\lfloor 15/6 \\rfloor + 1 = 3$, $c = (15 \\bmod 6) + 1 = 4$ → <code>34</code></li><li>Я: $x = 31$ → $r = 6$, $c = 2$ → <code>62</code></li><li>Расшифрование <code>34</code>: $x = 6 \\cdot 2 + 3 = 15$ → П</li></ul>`,
                'polybius.vr': `номер строки квадрата, 1…6`,
                'polybius.vc': `номер столбца квадрата, 1…6`,
                'polybius.grid': 'Квадрат Полибия $6 \\times 6$',
                'polybius.phCipher': 'Введите пары цифр 1–6 (например: 35 36 23)',
                'polybius.invalid': 'Удалены недопустимые символы: {c}. Допускаются только цифры 1–6',
                'polybius.gridNote': 'Выделены буквы, встречающиеся в тексте; красным — неиспользуемые пары',
            },
        },
        encrypt,
        decrypt,
        format: (raw, mode) => (mode === 'encrypt' ? GrassCCT.formatPolybiusResult(raw) : raw),

        steps(ctx) {
            const r = ioRows(ctx.mode);
            let items;
            if (ctx.isEnc) {
                items = ctx.clean.split('').map(ch => ({
                    in: { ch, tone: 'plain' },
                    out: { ch: charToCoords[ch], tone: 'cipher' },
                }));
            } else {
                items = (ctx.clean.match(/\d\d/g) || []).map(pair => {
                    const bad = INVALID_PAIRS.includes(pair);
                    return {
                        in: { ch: pair, tone: 'cipher', cls: bad ? 'bad' : '' },
                        out: { ch: bad ? '–' : coordsToChar[pair], tone: 'plain', cls: bad ? 'bad' : '' },
                    };
                });
            }
            return { rows: [{ key: 'in', label: r.in }, { key: 'out', label: r.out }], items };
        },

        panels: [{
            id: 'grid', icon: 'fa-table-cells',
            title: () => t('polybius.grid'),
            render(ctx) {
                const used = new Set();
                if (ctx.isEnc) ctx.clean.split('').forEach(ch => used.add(charToCoords[ch]));
                else (ctx.clean.match(/\d\d/g) || []).forEach(p => used.add(p));

                let h = `<div class="overflow-x-auto"><table class="table-encrypt !w-auto mx-auto"><thead><tr><th class="row-label"></th>`;
                for (let c = 1; c <= 6; c++) h += `<th class="min-w-12">${c}</th>`;
                h += '</tr></thead><tbody>';
                for (let r = 0; r < 6; r++) {
                    h += `<tr><td class="row-label text-center !text-sm">${r + 1}</td>`;
                    for (let c = 0; c < 6; c++) {
                        const ch = POLYBIUS_GRID[r][c];
                        const key = `${r + 1}${c + 1}`;
                        const cls = ch === '–' ? 'bad' : (used.has(key) ? 'hi' : '');
                        h += `<td class="${cls}"><span class="ch">${esc(ch)}</span><span class="sub">${key}</span></td>`;
                    }
                    h += '</tr>';
                }
                h += `</tbody></table></div><p class="note mt-3 text-center"><i class="fas fa-circle-info mr-1"></i>${esc(t('polybius.gridNote'))}</p>`;
                return h;
            },
        }],
    });
})();
