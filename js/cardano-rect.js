// ==================== CARDANO (chữ nhật) — từ điển ====================
I18N.add({
    vi: {
        'cr.rules': `<p>Dùng tấm lưới chữ nhật $R \\times C$ ($R = 2m$, $C = 2k$) khoét <strong>$mk$</strong> lỗ. Lưới chữ nhật <strong>không xoay 90°</strong> được, nên dùng 4 phép biến đổi:</p>
            <p class="flex flex-wrap gap-2"><span class="chip">$T_0$ Gốc</span><span class="chip">$T_1$ Xoay 180°</span><span class="chip">$T_2$ Lật dọc</span><span class="chip">$T_3$ Lật ngang</span></p>
            <p>Có <strong>24 thứ tự</strong> áp dụng 4 vị trí — mỗi thứ tự là một khoá phụ. Ô trống được lấp bằng ký tự <strong>–</strong>.</p>`,
        'cr.ex': `<p>Lưới $6 \\times 10$: $m = 3$, $k = 5$, $h = 15$ lỗ; 4 vị trí $\\times\\ 15 = 60$ ô — phủ kín lưới.</p>
<p>Số khoá $N = 24 \\cdot 4^{15} = 25\\,769\\,803\\,776$ — hơn 25 tỷ.</p>`,
        'cr.fGrid': `Kích thước lưới`,
        'cr.fTrans': `4 phép biến đổi`,
        'cr.fKeys': `Số khoá`,
        'cr.fTransCap': `$T_0$ — gốc, $T_1$ — xoay 180°, $T_2$ — lật dọc, $T_3$ — lật ngang. Trong mỗi quỹ đạo $\\{T_0, T_1, T_2, T_3\\}(r, c)$ chỉ được khoét 1 lỗ.`,
        'cr.fKeysCap': `$4^{mk}$ cách khoét lỗ, nhân với $4! = 24$ thứ tự áp dụng 4 vị trí.`,
        'cr.vRC': `số hàng và số cột của lưới (đều chẵn)`,
        'cr.vmk': `nửa số hàng, nửa số cột`,
        'cr.vh': `số lỗ khoét`,
        'cr.vrc': `hàng và cột của ô, đếm từ 0`,
        'cr.vN': `số khoá: cách khoét lỗ $\\times$ thứ tự vị trí`,
        'cr.pos0': 'Gốc', 'cr.pos1': 'Đảo 180°', 'cr.pos2': 'Lật dọc', 'cr.pos3': 'Lật ngang',
        'cr.badge1': '180°',
        'cr.anim': 'Hoạt ảnh 4 lượt',
        'cr.order': 'Thứ tự',
        'cr.orderPrev': 'Thứ tự trước',
        'cr.orderNext': 'Thứ tự sau',
        'cr.orderReset': 'Về mặc định',
        'cr.orderResetMsg': 'Đã về template & thứ tự mặc định!',
        'cr.cells': '${r} \\times {c} = {t}$ ô, ${h}$ lỗ $\\times$ 4 vị trí',
        'cr.legend': 'Ô có màu = lỗ khoét của vị trí tương ứng. Trong bảng: chữ = ký tự đã ghi; số = vị trí điền vào ô.',
        'cr.toOrigin': 'Đưa lưới về vị trí gốc...',
        'cr.turn': 'Lượt {n}: {p}...',
        'cr.ready': 'Kết quả đã sẵn sàng! Dùng nút bên dưới để xem lại từng lượt.',
        'cr.editorHelp': 'Nhấp vào ô để chọn làm lỗ khoét. Mỗi quỹ đạo 4 ô (do 4 phép biến đổi) chỉ được chọn <strong>đúng 1 ô</strong>.',
    },
    en: {
        'cr.rules': `<p>A rectangular $R \\times C$ grille ($R = 2m$, $C = 2k$) has <strong>$mk$</strong> holes. A rectangle <strong>cannot be rotated by 90°</strong>, so 4 transformations are used:</p>
            <p class="flex flex-wrap gap-2"><span class="chip">$T_0$ Original</span><span class="chip">$T_1$ Rotate 180°</span><span class="chip">$T_2$ Flip vertically</span><span class="chip">$T_3$ Flip horizontally</span></p>
            <p>There are <strong>24 orders</strong> in which to apply the 4 positions — each order is an extra key. Empty cells are filled with <strong>–</strong>.</p>`,
        'cr.ex': `<p>A $6 \\times 10$ grille: $m = 3$, $k = 5$, $h = 15$ holes; 4 positions $\\times\\ 15 = 60$ cells — the whole grid.</p>
<p>Number of keys $N = 24 \\cdot 4^{15} = 25\\,769\\,803\\,776$ — more than 25 billion.</p>`,
        'cr.fGrid': `Grid size`,
        'cr.fTrans': `The 4 transformations`,
        'cr.fKeys': `Number of keys`,
        'cr.fTransCap': `$T_0$ — original, $T_1$ — rotate 180°, $T_2$ — flip vertically, $T_3$ — flip horizontally. Each orbit $\\{T_0, T_1, T_2, T_3\\}(r, c)$ gets exactly 1 hole.`,
        'cr.fKeysCap': `$4^{mk}$ ways to cut the holes, times $4! = 24$ orders of the 4 positions.`,
        'cr.vRC': `number of rows and columns (both even)`,
        'cr.vmk': `half the rows, half the columns`,
        'cr.vh': `number of holes`,
        'cr.vrc': `row and column of a cell, counted from 0`,
        'cr.vN': `number of keys: hole patterns $\\times$ position orders`,
        'cr.pos0': 'Original', 'cr.pos1': 'Rotate 180°', 'cr.pos2': 'Flip vertical', 'cr.pos3': 'Flip horizontal',
        'cr.badge1': '180°',
        'cr.anim': '4-step animation',
        'cr.order': 'Order',
        'cr.orderPrev': 'Previous order',
        'cr.orderNext': 'Next order',
        'cr.orderReset': 'Reset to default',
        'cr.orderResetMsg': 'Template & order reset to default!',
        'cr.cells': '${r} \\times {c} = {t}$ cells, ${h}$ holes $\\times$ 4 positions',
        'cr.legend': 'Coloured cells are the holes of the matching position. In the table: letter = written letter; number = position that filled the cell.',
        'cr.toOrigin': 'Returning the grille to the original position...',
        'cr.turn': 'Step {n}: {p}...',
        'cr.ready': 'The result is ready! Use the buttons below to review each step.',
        'cr.editorHelp': 'Click cells to make holes. In each orbit of 4 cells (from the 4 transformations) select <strong>exactly 1 cell</strong>.',
    },
    ru: {
        'cr.rules': `<p>Используется прямоугольная решётка $R \\times C$ ($R = 2m$, $C = 2k$) с <strong>$mk$</strong> прорезями. Прямоугольник <strong>нельзя повернуть на 90°</strong>, поэтому применяются 4 преобразования:</p>
            <p class="flex flex-wrap gap-2"><span class="chip">$T_0$ Исходное</span><span class="chip">$T_1$ Поворот 180°</span><span class="chip">$T_2$ Отражение по вертикали</span><span class="chip">$T_3$ Отражение по горизонтали</span></p>
            <p>Существует <strong>24 порядка</strong> применения 4 положений — каждый порядок служит дополнительным ключом. Пустые клетки заполняются символом <strong>–</strong>.</p>`,
        'cr.ex': `<p>Решётка $6 \\times 10$: $m = 3$, $k = 5$, $h = 15$ прорезей; 4 положения $\\times\\ 15 = 60$ клеток — вся решётка.</p>
<p>Число ключей $N = 24 \\cdot 4^{15} = 25\\,769\\,803\\,776$ — более 25 млрд.</p>`,
        'cr.fGrid': `Размер решётки`,
        'cr.fTrans': `4 преобразования`,
        'cr.fKeys': `Число ключей`,
        'cr.fTransCap': `$T_0$ — исходное, $T_1$ — поворот на 180°, $T_2$ — отражение по вертикали, $T_3$ — отражение по горизонтали. В каждой орбите $\\{T_0, T_1, T_2, T_3\\}(r, c)$ ровно 1 прорезь.`,
        'cr.fKeysCap': `$4^{mk}$ вариантов прорезей, умноженных на $4! = 24$ порядка положений.`,
        'cr.vRC': `число строк и столбцов (оба чётные)`,
        'cr.vmk': `половина строк, половина столбцов`,
        'cr.vh': `число прорезей`,
        'cr.vrc': `строка и столбец клетки, считая с 0`,
        'cr.vN': `число ключей: прорези $\\times$ порядок положений`,
        'cr.pos0': 'Исходное', 'cr.pos1': 'Поворот 180°', 'cr.pos2': 'Отражение верт.', 'cr.pos3': 'Отражение гориз.',
        'cr.badge1': '180°',
        'cr.anim': 'Анимация 4 шагов',
        'cr.order': 'Порядок',
        'cr.orderPrev': 'Предыдущий порядок',
        'cr.orderNext': 'Следующий порядок',
        'cr.orderReset': 'По умолчанию',
        'cr.orderResetMsg': 'Трафарет и порядок сброшены по умолчанию!',
        'cr.cells': '${r} \\times {c} = {t}$ клеток, ${h}$ прорезей $\\times$ 4 положения',
        'cr.legend': 'Цветные клетки — прорези соответствующего положения. В таблице: буква — записанный символ; число — положение, на котором заполнена клетка.',
        'cr.toOrigin': 'Возврат решётки в исходное положение...',
        'cr.turn': 'Шаг {n}: {p}...',
        'cr.ready': 'Результат готов! Кнопки ниже позволяют просмотреть каждый шаг.',
        'cr.editorHelp': 'Нажимайте на клетки, чтобы сделать прорези. В каждой орбите из 4 клеток (4 преобразования) нужно выбрать <strong>ровно 1 клетку</strong>.',
    },
});

// Nhãn 4 vị trí theo ngôn ngữ hiện tại
function posLabel(i) { return I18N.t('cr.pos' + i); }
function posBadge(i) { return i === 1 ? I18N.t('cr.badge1') : posLabel(i); }

// ==================== CARDANO GRILLE RECT (Решетка Кардано — прямоугольная) ====================

const CARDANO_LETTERS = 'АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ';
const PAD_CHAR = '–';

// Template mặc định cho lưới 6×10 (15 lỗ cố định)
const DEFAULT_TEMPLATE_6X10 = [
    [0, 1], [1, 0], [1, 4], [1, 6], [1, 7],
    [2, 1], [2, 5], [2, 9], [3, 3], [3, 7],
    [4, 1], [5, 2], [5, 5], [5, 6], [5, 9]
];

// Màu theo vị trí
const CARDANO_ROT_COLORS = [
    'bg-emerald-600',
    'bg-violet-500',
    'bg-rose-500',
    'bg-amber-500'
];
const CARDANO_ROT_BG = [
    'bg-emerald-100 dark:bg-emerald-900/40',
    'bg-violet-100 dark:bg-violet-900/40',
    'bg-rose-100 dark:bg-rose-900/40',
    'bg-amber-100 dark:bg-amber-900/40'
];


const POSITION_ANGLE_HTML = [
    null, // vị trí gốc: nhãn theo ngôn ngữ (posLabel(0))
    '180°',
    '<i class="fas fa-arrows-up-down"></i>',
    '<i class="fas fa-arrows-left-right"></i>'
];

// 24 hoán vị
const ALL_ORDERS = (function () {
    const result = [];
    function permute(arr, m = []) {
        if (arr.length === 0) result.push(m);
        else {
            for (let i = 0; i < arr.length; i++) {
                const rest = arr.slice(0, i).concat(arr.slice(i + 1));
                permute(rest, m.concat([arr[i]]));
            }
        }
    }
    permute([0, 1, 2, 3]);
    return result;
})();

function findOrderIndex(perm) {
    return ALL_ORDERS.findIndex(arr =>
        arr.length === perm.length && arr.every((v, i) => v === perm[i])
    );
}

const DEFAULT_ORDER = [0, 1, 2, 3];
const DEFAULT_ORDER_INDEX = findOrderIndex(DEFAULT_ORDER);
let currentOrderIndex = DEFAULT_ORDER_INDEX;

let cardanoTemplate = null;
let cardanoGridRows = 6;
let cardanoGridCols = 10;
let currentModeGlobal = 'encrypt';
let currentCardanoResult = null;

// Vị trí hiện tại của grille (dùng cho logic animation)
let currentGrillePos = 0;

// ---------- ORDER ----------

function getCurrentOrder() {
    return ALL_ORDERS[currentOrderIndex];
}

function getPositionForStep(stepIdx) {
    return getCurrentOrder()[stepIdx];
}

// ---------- TEMPLATE ----------

function templateCellAt(r, c, pos, rows, cols) {
    switch (pos) {
        case 0: return [r, c];
        case 1: return [rows - 1 - r, cols - 1 - c];
        case 2: return [rows - 1 - r, c];
        case 3: return [r, cols - 1 - c];
        default: return [r, c];
    }
}

function generateFixedTemplate6x10() {
    const rows = 6, cols = 10;
    const template = Array.from({ length: rows }, () => Array(cols).fill(false));
    for (const [r, c] of DEFAULT_TEMPLATE_6X10) {
        template[r][c] = true;
    }
    return template;
}

function generateRandomTemplateForce(rows, cols) {
    const template = Array.from({ length: rows }, () => Array(cols).fill(false));
    const assigned = Array.from({ length: rows }, () => Array(cols).fill(false));

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (assigned[r][c]) continue;
            const orbit = [
                [r, c],
                [rows - 1 - r, cols - 1 - c],
                [rows - 1 - r, c],
                [r, cols - 1 - c]
            ];
            for (const [or_, oc] of orbit) assigned[or_][oc] = true;
            const [hr, hc] = orbit[Math.floor(Math.random() * 4)];
            template[hr][hc] = true;
        }
    }
    return template;
}

function generateRandomTemplate(rows, cols) {
    if (rows === 6 && cols === 10) {
        return generateFixedTemplate6x10();
    }
    return generateRandomTemplateForce(rows, cols);
}

function countHoles(template) {
    let count = 0;
    for (const row of template) for (const cell of row) if (cell) count++;
    return count;
}

function isHoleAt(template, r, c, pos) {
    const rows = template.length;
    const cols = template[0].length;
    const [tr, tc] = templateCellAt(r, c, pos, rows, cols);
    return template[tr][tc];
}

function turnForCell(template, r, c) {
    for (let pos = 0; pos < 4; pos++) {
        if (isHoleAt(template, r, c, pos)) return pos;
    }
    return -1;
}

// ============ TRANSFORM ĐƠN TRỤC — mỗi vị trí là 1 phép duy nhất ============
// Dùng rotateZ cho Đảo 180° (flat spin), rotateX cho Lật dọc, rotateY cho Lật ngang
function grilleTransform(pos) {
    const pers = 'perspective(1200px)';
    switch (pos) {
        case 0: return `${pers} rotate(0deg) rotateX(0deg) rotateY(0deg)`;
        case 1: return `${pers} rotate(180deg) rotateX(0deg) rotateY(0deg)`;  // Đảo 180° — xoay phẳng
        case 2: return `${pers} rotate(0deg) rotateX(180deg) rotateY(0deg)`;  // Lật dọc — lật quanh trục ngang
        case 3: return `${pers} rotate(0deg) rotateX(0deg) rotateY(180deg)`;  // Lật ngang — lật quanh trục dọc
        default: return `${pers} rotate(0deg) rotateX(0deg) rotateY(0deg)`;
    }
}

// ============ ANIMATION HELPER — reset rồi lật đơn trục ============
async function animateGrilleTo(targetPos) {
    const grille = document.getElementById('anim-grille');
    if (!grille) return;

    // Đang ở target rồi → không làm gì
    if (currentGrillePos === targetPos) return;

    // Nếu cả 2 đều khác 0 → reset về gốc trước (tránh lật chéo)
    if (currentGrillePos !== 0 && targetPos !== 0) {
        grille.style.transition = 'transform 1s ease-in-out';
        grille.style.transform = grilleTransform(0);
        currentGrillePos = 0;
        await animSleep(1050);
    }

    // Lật đơn trục sang target
    grille.style.transition = 'transform 2s cubic-bezier(0.65, 0, 0.35, 1)';
    grille.style.transform = grilleTransform(targetPos);
    currentGrillePos = targetPos;
    await animSleep(2100);
}

// ---------- ENCRYPT / DECRYPT ----------

function prepareCardanoInput(text) {
    let result = '';
    for (const char of text.toUpperCase()) {
        if (char === 'Ё') {
            result += 'Е';
        } else if (char === '–' || char === '-' || char === '—') {
            result += PAD_CHAR;
        } else if (GrassCCT.RUSSIAN_ALPHABET.includes(char)) {
            result += char;
        }
    }
    return result;
}

function cardanoEncrypt(text, template) {
    const rows = template.length;
    const cols = template[0].length;
    const capacity = rows * cols;
    let clean = prepareCardanoInput(text);
    if (clean.length > capacity) clean = clean.slice(0, capacity);

    const grid = Array.from({ length: rows }, () => Array(cols).fill(''));
    const padFlags = Array.from({ length: rows }, () => Array(cols).fill(false));

    const order = getCurrentOrder();
    let idx = 0;
    for (let stepIdx = 0; stepIdx < 4; stepIdx++) {
        const pos = order[stepIdx];
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (isHoleAt(template, r, c, pos)) {
                    if (idx < clean.length) {
                        grid[r][c] = clean[idx++];
                    } else {
                        grid[r][c] = PAD_CHAR;
                        padFlags[r][c] = true;
                    }
                }
            }
        }
    }

    return {
        grid, padFlags,
        ciphertext: grid.map(row => row.join('')).join(''),
        plaintext: clean
    };
}

function cardanoDecrypt(ciphertext, template) {
    const rows = template.length;
    const cols = template[0].length;
    const capacity = rows * cols;
    let clean = prepareCardanoInput(ciphertext);
    if (clean.length < capacity) clean = clean.padEnd(capacity, PAD_CHAR);
    if (clean.length > capacity) clean = clean.slice(0, capacity);

    const grid = [];
    for (let r = 0; r < rows; r++) {
        grid.push(clean.slice(r * cols, (r + 1) * cols).split(''));
    }

    const order = getCurrentOrder();
    let plaintext = '';
    for (let stepIdx = 0; stepIdx < 4; stepIdx++) {
        const pos = order[stepIdx];
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (isHoleAt(template, r, c, pos)) {
                    plaintext += grid[r][c];
                }
            }
        }
    }

    return { grid, plaintext, ciphertext: clean };
}

// ---------- RENDER TEMPLATE ----------

function getCellConfig(rows, cols) {
    const key = `${rows}x${cols}`;
    const configs = {
        '4x6': { cell: 78, fontSize: 32, headFont: 15, rowLabelW: 40 },
        '6x8': { cell: 62, fontSize: 24, headFont: 13, rowLabelW: 34 },
        '6x10': { cell: 52, fontSize: 20, headFont: 12, rowLabelW: 28 }
    };
    const base = configs[key] || { cell: 52, fontSize: 20, headFont: 12, rowLabelW: 28 };

    // Trên mobile, giảm cell size và font để vừa khung
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 640;
    if (isMobile) {
        return {
            ...base,
            cell: Math.max(28, Math.round(base.cell * 0.7)),
            fontSize: Math.max(12, Math.round(base.fontSize * 0.7)),
            headFont: Math.max(9, Math.round(base.headFont * 0.8)),
            rowLabelW: Math.max(20, Math.round(base.rowLabelW * 0.75))
        };
    }
    return base;
}

function renderCardanoTemplate() {
    const container = document.getElementById('cardano-template');
    if (!container || !cardanoTemplate) return;

    const rows = cardanoTemplate.length;
    const cols = cardanoTemplate[0].length;
    const holes = countHoles(cardanoTemplate);
    const result = currentCardanoResult;
    const isEncrypt = currentModeGlobal === 'encrypt';

    const cfg = getCellConfig(rows, cols);

    let html = `<div class="scroll-x">
        <table class="table-encrypt mx-auto" style="table-layout: fixed; width: auto;">
            <thead><tr>
                <th class="bg-emerald-100 dark:bg-emerald-900/30 text-center"
                    style="width:${cfg.rowLabelW}px;font-size:${cfg.headFont}px;"></th>`;
    for (let c = 1; c <= cols; c++) {
        html += `<th class="bg-emerald-100 dark:bg-emerald-900/30 text-center"
            style="width:${cfg.cell}px;font-size:${cfg.headFont}px;">${c}</th>`;
    }
    html += `</tr></thead><tbody>`;

    for (let r = 0; r < rows; r++) {
        html += `<tr>
            <td class="font-bold bg-emerald-100 dark:bg-emerald-900/30 text-center"
                style="width:${cfg.rowLabelW}px;font-size:${cfg.headFont}px;padding:2px;">${r + 1}</td>`;

        for (let c = 0; c < cols; c++) {
            const pos = turnForCell(cardanoTemplate, r, c);
            const ch = result ? (result.grid[r][c] || '') : '';
            const isPad = result && result.padFlags && result.padFlags[r][c];
            const bg = pos >= 0 ? CARDANO_ROT_BG[pos] : 'bg-gray-100 dark:bg-gray-700/30';

            let content, contentCls = 'font-bold font-mono';
            if (ch) {
                content = ch;
                if (isPad) {
                    contentCls += ' text-muted';
                } else {
                    contentCls += isEncrypt
                        ? ' text-emerald-800 dark:text-emerald-300'
                        : ' text-fg';
                }
            } else {
                content = `<span class="font-mono text-muted"
                    style="font-size:${cfg.headFont}px;">${pos >= 0 ? pos : ''}</span>`;
            }

            html += `<td class="${bg} text-center ${contentCls}"
                style="width:${cfg.cell}px;height:${cfg.cell}px;font-size:${cfg.fontSize}px;padding:4px;">${content}</td>`;
        }
        html += `</tr>`;
    }
    html += `</tbody></table></div>`;

    html += `
        <div class="mt-3 flex flex-wrap gap-3 text-xs text-muted items-center">
            ${[0, 1, 2, 3].map(k => `
                <span class="flex items-center gap-1.5">
                    <span class="inline-block w-3 h-3 rounded ${CARDANO_ROT_COLORS[k]}"></span>
                    ${posLabel(k)}
                </span>
            `).join('')}
            <span class="text-gray-300 dark:text-gray-600">|</span>
            <span>${GrassMath.text(I18N.t('cr.cells', { r: rows, c: cols, t: rows * cols, h: holes }))}</span>
        </div>
        <p class="mt-2 text-xs text-muted">
            <i class="fas fa-info-circle mr-1"></i>
            ${I18N.t('cr.legend')}
            ${I18N.t('tpl.legendPad')}
        </p>
    `;

    container.innerHTML = html;
}

// ---------- MAIN FLOW ----------

function updateCardanoOutput() {
    const input = document.getElementById('cardano-input');
    const output = document.getElementById('cardano-output');
    if (!input || !output) return;

    if (!cardanoTemplate) cardanoTemplate = generateRandomTemplate(cardanoGridRows, cardanoGridCols);

    const text = input.value;
    if (!text || text.trim() === '') {
        output.value = '';
        currentCardanoResult = null;
        renderCardanoTemplate();
        return;
    }

    if (currentModeGlobal === 'encrypt') {
        const result = cardanoEncrypt(text, cardanoTemplate);
        currentCardanoResult = result;
        output.value = GrassCCT.formatResult(result.ciphertext);
    } else {
        const result = cardanoDecrypt(text, cardanoTemplate);
        currentCardanoResult = result;
        output.value = result.plaintext;
    }
    renderCardanoTemplate();
}

function regenerateCardanoTemplate() {
    if (cardanoGridRows === 6 && cardanoGridCols === 10) {
        cardanoTemplate = generateRandomTemplateForce(cardanoGridRows, cardanoGridCols);
    } else {
        cardanoTemplate = generateRandomTemplate(cardanoGridRows, cardanoGridCols);
    }
    updateCardanoOutput();
}

function updateCardanoUI() {
    const isEncrypt = currentModeGlobal === 'encrypt';
    const inputLabel = document.getElementById('input-label');
    const outputLabel = document.getElementById('output-label');
    const input = document.getElementById('cardano-input');
    const modeEncrypt = document.getElementById('mode-encrypt');
    const modeDecrypt = document.getElementById('mode-decrypt');

    if (inputLabel) inputLabel.textContent = I18N.t(isEncrypt ? 'io.plain' : 'io.cipher');
    if (outputLabel) outputLabel.textContent = I18N.t(isEncrypt ? 'io.cipher' : 'io.plain');
    if (input) {
        input.placeholder = isEncrypt
            ? I18N.t('cd.phPlain')
            : I18N.t('cd.phCipher');
    }

    if (modeEncrypt && modeDecrypt) {
        modeEncrypt.setAttribute('aria-pressed', String(isEncrypt));
        modeDecrypt.setAttribute('aria-pressed', String(!isEncrypt));
    }
}

// ---------- ORDER UI ----------

function updateOrderUI() {
    const idxEl = document.getElementById('order-index');
    const visualEl = document.getElementById('order-visual');

    if (idxEl) idxEl.textContent = currentOrderIndex + 1;

    document.querySelectorAll('[data-pos-label]').forEach((el, i) => {
        const pos = getPositionForStep(i);
        el.innerHTML = pos === 0 ? posLabel(0) : POSITION_ANGLE_HTML[pos];
    });

    if (!visualEl) return;

    const order = getCurrentOrder();
    const colors = ['bg-emerald-600', 'bg-violet-500', 'bg-rose-500', 'bg-amber-500'];
    const icons = [
        'G',
        '180',
        '<i class="fas fa-arrows-up-down"></i>',
        '<i class="fas fa-arrows-left-right"></i>'
    ];

    visualEl.innerHTML = order.map((pos, i) => `
        <div class="flex items-center">
            <div class="w-8 h-8 rounded-lg ${colors[pos]} flex items-center justify-center text-white font-bold text-xs shadow-sm">
                ${icons[pos]}
            </div>
            ${i < 3 ? '<i class="fas fa-arrow-right text-2xs text-muted mx-1"></i>' : ''}
        </div>
    `).join('');
}

function setOrderIndex(idx) {
    const total = ALL_ORDERS.length;
    currentOrderIndex = ((idx % total) + total) % total;

    try {
        localStorage.setItem('cardano-rect-order', String(currentOrderIndex));
    } catch (e) { }

    updateOrderUI();
    updateCardanoOutput();
    resetCardanoAnimation();
}

function loadOrderIndex() {
    try {
        const ORDER_STORAGE_VERSION = 'v4';
        const storedVer = localStorage.getItem('cardano-rect-order-version');

        if (storedVer !== ORDER_STORAGE_VERSION) {
            currentOrderIndex = DEFAULT_ORDER_INDEX;
            localStorage.setItem('cardano-rect-order-version', ORDER_STORAGE_VERSION);
            localStorage.setItem('cardano-rect-order', String(currentOrderIndex));
            return;
        }

        const saved = localStorage.getItem('cardano-rect-order');
        if (saved !== null) {
            const idx = parseInt(saved);
            if (!isNaN(idx) && idx >= 0 && idx < ALL_ORDERS.length) {
                currentOrderIndex = idx;
            }
        }
    } catch (e) { }
}

// ---------- INPUT HANDLER ----------

function processCardanoRectInput(text) {
    let result = '';
    const invalidChars = new Set();

    for (const char of text) {
        if (char === ' ' || char === '\n' || char === '\t') {
            result += char;
        } else if (char === '–' || char === '-' || char === '—') {
            result += PAD_CHAR;
        } else {
            const upper = char.toUpperCase();
            if (upper === 'Ё') {
                result += 'Е';
            } else if (GrassCCT.RUSSIAN_ALPHABET.includes(upper)) {
                result += upper;
            } else {
                invalidChars.add(char);
            }
        }
    }
    return { text: result, invalidChars };
}

function handleCardanoRectInputWithCursor(textarea, showAlert = true) {
    const original = textarea.value;
    const cursorPos = textarea.selectionStart;
    const { text: processed, invalidChars } = processCardanoRectInput(original);

    if (showAlert && invalidChars.size > 0) {
        const list = [...invalidChars].slice(0, 5).join(', ');
        const more = invalidChars.size > 5 ? '...' : '';
        GrassCCT.showMessage(
            I18N.t('cd.invalid', { c: list + more }),
            'error'
        );
    }

    if (processed === original) return processed;

    const beforeCursor = original.slice(0, cursorPos);
    const processedBefore = processCardanoRectInput(beforeCursor).text;
    const newCursorPos = Math.min(processedBefore.length, processed.length);

    textarea.value = processed;
    textarea.setSelectionRange(newCursorPos, newCursorPos);
    return processed;
}

// ---------- INIT ----------

document.addEventListener('DOMContentLoaded', function () {
    const input = document.getElementById('cardano-input');
    const output = document.getElementById('cardano-output');
    const modeEncrypt = document.getElementById('mode-encrypt');
    const modeDecrypt = document.getElementById('mode-decrypt');
    const gridSizeSelect = document.getElementById('grid-size');
    const newTemplateBtn = document.getElementById('new-template');
    const pasteBtn = document.getElementById('paste-btn');
    const copyInputBtn = document.getElementById('copy-input-btn');
    const copyOutputBtn = document.getElementById('copy-output-btn');
    const clearBtn = document.getElementById('clear-btn');
    const animPlayBtn = document.getElementById('anim-play');
    const animResetBtn = document.getElementById('anim-reset');

    loadOrderIndex();
    cardanoTemplate = generateRandomTemplate(cardanoGridRows, cardanoGridCols);
    updateCardanoUI();
    updateOrderUI();
    renderCardanoTemplate();

    if (input) {
        input.addEventListener('input', function () {
            handleCardanoRectInputWithCursor(this);
            updateCardanoOutput();
        });
        input.addEventListener('paste', function () {
            setTimeout(() => {
                handleCardanoRectInputWithCursor(this);
                updateCardanoOutput();
            }, 10);
        });
    }

    if (modeEncrypt) modeEncrypt.addEventListener('click', () => {
        if (currentModeGlobal === 'encrypt') return;
        currentModeGlobal = 'encrypt';
        currentCardanoResult = null;
        updateCardanoUI();
        updateCardanoOutput();
        resetCardanoAnimation();
    });

    if (modeDecrypt) modeDecrypt.addEventListener('click', () => {
        if (currentModeGlobal === 'decrypt') return;
        currentModeGlobal = 'decrypt';
        currentCardanoResult = null;
        updateCardanoUI();
        updateCardanoOutput();
        resetCardanoAnimation();
    });

    if (gridSizeSelect) gridSizeSelect.addEventListener('change', function () {
        const [r, c] = this.value.split('x').map(Number);
        cardanoGridRows = r;
        cardanoGridCols = c;
        if (input) input.value = '';
        if (output) output.value = '';
        currentCardanoResult = null;
        regenerateCardanoTemplate();
        resetCardanoAnimation();
        closeCustomEditor();
    });

    if (newTemplateBtn) newTemplateBtn.addEventListener('click', function () {
        regenerateCardanoTemplate();
        GrassCCT.showMessage(I18N.t('tpl.created'), 'success');
        resetCardanoAnimation();
    });

    if (pasteBtn) pasteBtn.addEventListener('click', (e) => {
        e.preventDefault();
        GrassCCT.pasteText(input).then(() => {
            if (input) {
                handleCardanoRectInputWithCursor(input);
                updateCardanoOutput();
            }
        });
    });
    if (copyInputBtn) copyInputBtn.addEventListener('click', (e) => { e.preventDefault(); GrassCCT.copyText(input.value); });
    if (copyOutputBtn) copyOutputBtn.addEventListener('click', (e) => { e.preventDefault(); GrassCCT.copyText(output.value); });
    if (clearBtn) clearBtn.addEventListener('click', function (e) {
        e.preventDefault();
        if (input) input.value = '';
        if (output) output.value = '';
        currentCardanoResult = null;
        GrassCCT.showMessage(I18N.t('msg.cleared'), 'info');
        updateCardanoOutput();
        resetCardanoAnimation();
    });

    const orderPrevBtn = document.getElementById('order-prev');
    const orderNextBtn = document.getElementById('order-next');
    const orderResetBtn = document.getElementById('order-reset');

    if (orderPrevBtn) orderPrevBtn.addEventListener('click', () => setOrderIndex(currentOrderIndex - 1));
    if (orderNextBtn) orderNextBtn.addEventListener('click', () => setOrderIndex(currentOrderIndex + 1));
    if (orderResetBtn) orderResetBtn.addEventListener('click', () => {
        setOrderIndex(DEFAULT_ORDER_INDEX);
        if (cardanoGridRows === 6 && cardanoGridCols === 10) {
            cardanoTemplate = generateFixedTemplate6x10();
            updateCardanoOutput();
            resetCardanoAnimation();
        }
        GrassCCT.showMessage(I18N.t('cr.orderResetMsg'), 'info');
    });

    const animPrevBtn = document.getElementById('anim-prev');
    const animNextBtn = document.getElementById('anim-next');
    const customTemplateBtn = document.getElementById('custom-template');
    const customRandomBtn = document.getElementById('custom-random');
    const customClearBtn = document.getElementById('custom-clear');
    const customApplyBtn = document.getElementById('custom-apply');
    const customCancelBtn = document.getElementById('custom-cancel');

    if (animPlayBtn) animPlayBtn.addEventListener('click', playCardanoAnimation);
    if (animResetBtn) animResetBtn.addEventListener('click', resetCardanoAnimation);
    if (animPrevBtn) animPrevBtn.addEventListener('click', goToPrevStep);
    if (animNextBtn) animNextBtn.addEventListener('click', goToNextStep);

    if (customTemplateBtn) customTemplateBtn.addEventListener('click', openCustomEditor);
    if (customRandomBtn) customRandomBtn.addEventListener('click', randomFillEditor);
    if (customClearBtn) customClearBtn.addEventListener('click', clearEditor);
    if (customApplyBtn) customApplyBtn.addEventListener('click', applyCustomTemplate);
    if (customCancelBtn) customCancelBtn.addEventListener('click', closeCustomEditor);

    resetCardanoAnimation();
});

// ==================== ANIMATION ====================

let animTimers = [];
let animPlaying = false;
let animOrderCache = null;
let animCipherGrid = null;
let currentAnimStep = -1;

function animSleep(ms) {
    return new Promise(resolve => {
        const t = setTimeout(resolve, ms);
        animTimers.push(t);
    });
}

function clearAnimTimers() {
    animTimers.forEach(t => clearTimeout(t));
    animTimers = [];
}

function prepareAnimOrder(plaintext) {
    const rows = cardanoTemplate.length;
    const cols = cardanoTemplate[0].length;
    const capacity = rows * cols;
    let clean = prepareCardanoInput(plaintext);
    if (clean.length > capacity) clean = clean.slice(0, capacity);

    const order = getCurrentOrder();
    const animOrder = [];
    let idx = 0;
    for (let stepIdx = 0; stepIdx < 4; stepIdx++) {
        const pos = order[stepIdx];
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (isHoleAt(cardanoTemplate, r, c, pos)) {
                    const isPad = idx >= clean.length;
                    const ch = isPad ? PAD_CHAR : clean[idx++];
                    animOrder.push({ r, c, ch, rot: stepIdx, position: pos, isPad });
                }
            }
        }
    }
    return animOrder;
}

function prepareDecryptAnimOrder(ciphertext) {
    const rows = cardanoTemplate.length;
    const cols = cardanoTemplate[0].length;
    const capacity = rows * cols;
    let clean = prepareCardanoInput(ciphertext);
    if (clean.length < capacity) clean = clean.padEnd(capacity, PAD_CHAR);
    if (clean.length > capacity) clean = clean.slice(0, capacity);

    const grid = [];
    for (let r = 0; r < rows; r++) {
        grid.push(clean.slice(r * cols, (r + 1) * cols).split(''));
    }

    const order = getCurrentOrder();
    const animOrder = [];
    for (let stepIdx = 0; stepIdx < 4; stepIdx++) {
        const pos = order[stepIdx];
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (isHoleAt(cardanoTemplate, r, c, pos)) {
                    animOrder.push({ r, c, ch: grid[r][c], rot: stepIdx, position: pos, isPad: false });
                }
            }
        }
    }
    return { grid, order: animOrder };
}

function renderAnimStage() {
    const container = document.getElementById('anim-stage');
    if (!container || !cardanoTemplate) return;

    const rows = cardanoTemplate.length;
    const cols = cardanoTemplate[0].length;
    const isDecrypt = currentModeGlobal === 'decrypt';

    // Font tỉ lệ theo bề rộng ô (~36%) — dùng cqw để tự co giãn
    // theo bề rộng board (to trên màn lớn, nhỏ trên mobile).
    const cellFontCss = `calc(100cqw / ${cols} * 0.36)`;

    let cellsHtml = '';
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            let content = '';
            let extraCls = '';
            if (isDecrypt && animCipherGrid) {
                content = animCipherGrid[r][c] || '';
                if (content) extraCls = 'cardano-anim-cell-cipher';
            }
            cellsHtml += `<div class="cardano-anim-cell ${extraCls}" data-r="${r}" data-c="${c}"
                style="grid-row:${r + 1};grid-column:${c + 1};font-size:${cellFontCss};">${content}</div>`;
        }
    }

    let grilleHtml = '';
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            const isHole = cardanoTemplate[r][c];
            const style = isHole
                ? `grid-row:${r + 1};grid-column:${c + 1};background:transparent;box-shadow:inset 0 0 0 1px rgba(255,255,255,0.5), inset 0 0 0 2px rgba(5,150,105,0.35);`
                : `grid-row:${r + 1};grid-column:${c + 1};background:rgba(5,150,105,0.85);`;
            grilleHtml += `<div style="${style}"></div>`;
        }
    }

    const aspect = cols / rows;
    // Marker góc ~40% kích thước ô — tự co giãn theo loại bảng,
    // đủ nhỏ để không che ký tự trong ô top-right.
    const markerSize = 'calc(100% / 2.5)';

    container.innerHTML = `
        <div class="flex flex-col items-center w-full">
            <div style="min-height:56px;display:flex;align-items:center;justify-content:center;margin-bottom:10px;width:100%;">
                <div id="anim-badge" style="
                min-width:clamp(64px, 18vw, 110px);text-align:center;
                padding:clamp(4px, 1.2vw, 8px) clamp(12px, 4vw, 24px);
                border-radius:clamp(8px, 2.5vw, 14px);
                font-size:clamp(14px, 4.5vw, 20px);font-weight:800;
                background:linear-gradient(135deg, rgba(5,150,105,0.95), rgba(4,120,87,0.95));
                color:#fff;font-family:ui-monospace,monospace;
                transition:opacity 0.35s, transform 0.35s;
                opacity:0;pointer-events:none;
                box-shadow:0 10px 30px rgba(5,150,105,0.4);
                letter-spacing:0.05em;">${posLabel(0)}</div>
            </div>
            <div class="cardano-anim-board" style="position:relative;width:100%;max-width:min(100%, 560px);aspect-ratio:${aspect};
                background:#ffffff;border-radius:14px;overflow:hidden;
                box-shadow:0 20px 45px -15px rgba(5,150,105,0.35), 0 0 0 1px rgba(5,150,105,0.12);
                perspective:1200px;
                container-type: inline-size;">
                <div style="position:absolute;inset:0;display:grid;
                    grid-template-columns:repeat(${cols},1fr);grid-template-rows:repeat(${rows},1fr);">
                    ${cellsHtml}
                </div>
                <div id="anim-grille" class="cardano-anim-grille" style="position:absolute;inset:0;
                    display:grid;grid-template-columns:repeat(${cols},1fr);grid-template-rows:repeat(${rows},1fr);
                    transform:${grilleTransform(0)};pointer-events:none;opacity:0;">

                    <div id="anim-marker" style="
                        grid-row:1;grid-column:${cols};
                        justify-self:end;align-self:start;
                        width:${markerSize};height:${markerSize};
                        background:linear-gradient(135deg, rgba(251,191,36,0.95) 0%, rgba(245,158,11,0.85) 100%);
                        border-top-right-radius:12px;
                        border-bottom-left-radius:100%;
                        box-shadow:inset 0 0 0 1px rgba(255,255,255,0.4), 0 2px 8px rgba(245,158,11,0.5);
                        z-index:10;
                        pointer-events:none;
                        opacity:0.9;
                    "></div>

                    ${grilleHtml}
                </div>
            </div>
        </div>
    `;
}

function activateStep(step) {
    document.querySelectorAll('.anim-step').forEach(el => {
        const s = parseInt(el.dataset.step);
        if (s === step) {
            el.classList.remove('done');
            el.classList.add('active');
        } else if (s > step) {
            el.classList.remove('active', 'done');
        }
    });
}

function markStepDone(step) {
    const el = document.querySelector(`.anim-step[data-step="${step}"]`);
    if (el) {
        el.classList.remove('active');
        el.classList.add('done');
    }
}

function resetAnimSteps() {
    document.querySelectorAll('.anim-step').forEach(el => el.classList.remove('active', 'done'));
}

function showBadge(text) {
    const badge = document.getElementById('anim-badge');
    if (!badge) return;
    badge.innerHTML = text;
    badge.style.background = 'linear-gradient(135deg, rgba(5,150,105,0.95), rgba(4,120,87,0.95))';
    badge.style.boxShadow = '0 10px 30px rgba(5,150,105,0.4)';
    badge.style.opacity = '1';
    badge.style.transform = 'scale(1)';
}

function showBadgeDone() {
    const badge = document.getElementById('anim-badge');
    if (!badge) return;
    badge.innerHTML = '<i class="fas fa-check"></i> ' + I18N.t('anim.done');
    badge.style.background = 'linear-gradient(135deg, rgba(5,150,105,0.95), rgba(4,120,87,0.95))';
    badge.style.boxShadow = '0 10px 30px rgba(5,150,105,0.5)';
    badge.style.opacity = '1';
    badge.style.transform = 'scale(1)';
}

function setAnimStatus(html) {
    const el = document.getElementById('anim-status');
    if (el) el.innerHTML = html;
}

async function fillStepItems(step) {
    const isDecrypt = currentModeGlobal === 'decrypt';
    const items = animOrderCache.filter(o => o.rot === step);

    for (const item of items) {
        const cell = document.querySelector(
            `.cardano-anim-cell[data-r="${item.r}"][data-c="${item.c}"]`
        );
        if (!cell) continue;

        if (isDecrypt) {
            cell.classList.remove('cardano-anim-cell-revealed');
            void cell.offsetWidth;
            cell.classList.add('cardano-anim-cell-revealed');
        } else {
            cell.classList.remove('cardano-anim-cell-filled');
            void cell.offsetWidth;
            cell.textContent = item.ch;
            cell.classList.add('cardano-anim-cell-filled');
            if (item.isPad) cell.classList.add('cardano-anim-cell-pad');
        }
        await animSleep(65);
    }
}

// ============ ANIMATE STEP — dùng animateGrilleTo để tránh lật chéo ============
async function animateStepForward(step) {
    activateStep(step);
    const pos = getPositionForStep(step);

    if (step === 0) {
        // Lượt gốc: không lật
        showBadge(posBadge(pos));
        await animSleep(840);
    } else {
        // Nếu cần, reset về gốc trước (để không lật chéo)
        if (currentGrillePos !== 0) {
            setAnimStatus(`<i class="fas fa-undo mr-1"></i>${I18N.t('cr.toOrigin')}`);
            showBadge(posLabel(0));
            const grille = document.getElementById('anim-grille');
            if (grille) {
                grille.style.transition = 'transform 1s ease-in-out';
                grille.style.transform = grilleTransform(0);
            }
            currentGrillePos = 0;
            await animSleep(1050);
        }

        // Lật đơn trục sang vị trí mới
        setAnimStatus(`<i class="fas fa-rotate mr-1"></i>${I18N.t('cr.turn', { n: step + 1, p: posLabel(pos) })}`);
        showBadge(posBadge(pos));
        const grille = document.getElementById('anim-grille');
        if (grille) {
            grille.style.transition = 'transform 2s cubic-bezier(0.65, 0, 0.35, 1)';
            grille.style.transform = grilleTransform(pos);
        }
        currentGrillePos = pos;
        await animSleep(2100);
    }

    setAnimStatus(`<i class="fas fa-pen mr-1"></i>${I18N.t('anim.fill', { n: step + 1, a: posLabel(pos) })}`);
    await fillStepItems(step);

    markStepDone(step);
    currentAnimStep = step;
    await animSleep(1260);
}

async function finishAnimation() {
    const grille = document.getElementById('anim-grille');
    const isDecrypt = currentModeGlobal === 'decrypt';

    const msg = isDecrypt
        ? I18N.t('anim.doneDec')
        : I18N.t('anim.doneEnc');
    setAnimStatus(`<i class="fas fa-check-circle mr-1 text-emerald-500"></i>${msg}`);
    await animSleep(1500);

    if (grille) grille.style.opacity = '0';
    showBadgeDone();
    await animSleep(1950);

    showAnimResult(animOrderCache);
    setAnimStatus(`<i class="fas fa-flag-checkered mr-1 text-emerald-700 dark:text-emerald-400"></i>${I18N.t('cr.ready')}`);
}

async function playCardanoAnimation() {
    const input = document.getElementById('cardano-input');
    const text = input ? input.value : '';
    const isDecrypt = currentModeGlobal === 'decrypt';

    if (!text || !text.trim()) {
        GrassCCT.showMessage(I18N.t('anim.needText'), 'warning');
        return;
    }
    if (animPlaying) return;
    animPlaying = true;

    const playBtn = document.getElementById('anim-play');
    const navEl = document.getElementById('anim-nav');
    if (playBtn) playBtn.disabled = true;
    if (navEl) navEl.style.display = 'none';

    clearAnimTimers();
    resetAnimSteps();

    const resultEl = document.getElementById('anim-result');
    if (resultEl) { resultEl.classList.add('hidden'); resultEl.innerHTML = ''; }

    if (isDecrypt) {
        const decryptData = prepareDecryptAnimOrder(text);
        animOrderCache = decryptData.order;
        animCipherGrid = decryptData.grid;
    } else {
        animCipherGrid = null;
        animOrderCache = prepareAnimOrder(text);
    }

    renderAnimStage();
    currentGrillePos = 0;

    const grille = document.getElementById('anim-grille');
    if (grille) {
        grille.style.transition = 'none';
        grille.style.transform = grilleTransform(0);
        grille.style.opacity = '1';
    }
    showBadge(posLabel(0));
    currentAnimStep = -1;

    setAnimStatus('<i class="fas fa-hourglass-start mr-1"></i>' + I18N.t('anim.prepare'));
    await animSleep(1500);

    for (let s = 0; s < 4; s++) {
        await animateStepForward(s);
    }

    await finishAnimation();

    animPlaying = false;
    if (playBtn) playBtn.disabled = false;
    if (navEl) navEl.style.display = 'flex';
    updateNavButtons();
}

function updateNavButtons() {
    const prevBtn = document.getElementById('anim-prev');
    const nextBtn = document.getElementById('anim-next');
    if (prevBtn) prevBtn.disabled = animPlaying || currentAnimStep < 0;
    if (nextBtn) nextBtn.disabled = animPlaying || currentAnimStep >= 3;
}

async function goToPrevStep() {
    if (animPlaying || currentAnimStep < 0) return;
    animPlaying = true;
    updateNavButtons();
    const playBtn = document.getElementById('anim-play');
    if (playBtn) playBtn.disabled = true;

    const step = currentAnimStep;
    const isDecrypt = currentModeGlobal === 'decrypt';

    const items = animOrderCache.filter(o => o.rot === step);
    for (const item of items) {
        const cell = document.querySelector(
            `.cardano-anim-cell[data-r="${item.r}"][data-c="${item.c}"]`
        );
        if (!cell) continue;
        if (isDecrypt) {
            cell.classList.remove('cardano-anim-cell-revealed');
        } else {
            cell.textContent = '';
            cell.classList.remove('cardano-anim-cell-filled', 'cardano-anim-cell-pad');
        }
    }

    const stepEl = document.querySelector(`.anim-step[data-step="${step}"]`);
    if (stepEl) stepEl.classList.remove('active', 'done');

    const resultEl = document.getElementById('anim-result');
    if (resultEl) { resultEl.classList.add('hidden'); resultEl.innerHTML = ''; }

    const badge = document.getElementById('anim-badge');
    if (badge) {
        badge.style.background = 'linear-gradient(135deg, rgba(5,150,105,0.95), rgba(4,120,87,0.95))';
        badge.style.boxShadow = '0 10px 30px rgba(5,150,105,0.4)';
    }

    currentAnimStep = step - 1;

    const grille = document.getElementById('anim-grille');
    if (grille) grille.style.opacity = '1';

    if (currentAnimStep >= 0) {
        const pos = getPositionForStep(currentAnimStep);

        // Reset về gốc trước
        if (currentGrillePos !== 0) {
            grille.style.transition = 'transform 1s ease-in-out';
            grille.style.transform = grilleTransform(0);
            currentGrillePos = 0;
            await animSleep(1050);
        }

        // Lật đến vị trí mới
        showBadge(posBadge(pos));
        setAnimStatus(`<i class="fas fa-rotate-left mr-1"></i>${I18N.t('anim.backTo', { n: currentAnimStep + 1, a: posLabel(pos) })}`);
        grille.style.transition = 'transform 2s cubic-bezier(0.65, 0, 0.35, 1)';
        grille.style.transform = grilleTransform(pos);
        currentGrillePos = pos;
        await animSleep(2100);
    } else {
        showBadge(posLabel(0));
        grille.style.transition = 'transform 1s ease-in-out';
        grille.style.transform = grilleTransform(0);
        currentGrillePos = 0;
        setAnimStatus('<i class="fas fa-rotate-left mr-1"></i>' + I18N.t('anim.backStart'));
        await animSleep(1050);
    }

    animPlaying = false;
    if (playBtn) playBtn.disabled = false;
    updateNavButtons();
}

async function goToNextStep() {
    if (animPlaying || currentAnimStep >= 3) return;
    animPlaying = true;
    updateNavButtons();
    const playBtn = document.getElementById('anim-play');
    if (playBtn) playBtn.disabled = true;

    const grille = document.getElementById('anim-grille');
    if (grille) grille.style.opacity = '1';

    await animateStepForward(currentAnimStep + 1);

    if (currentAnimStep === 3) {
        await finishAnimation();
    }

    animPlaying = false;
    if (playBtn) playBtn.disabled = false;
    updateNavButtons();
}

function showAnimResult(order) {
    const resultEl = document.getElementById('anim-result');
    if (!resultEl) return;

    const rows = cardanoTemplate.length;
    const cols = cardanoTemplate[0].length;
    const isDecrypt = currentModeGlobal === 'decrypt';

    let output = '';
    if (isDecrypt) {
        for (const item of order) output += item.ch;
    } else {
        const grid = Array.from({ length: rows }, () => Array(cols).fill(''));
        for (const item of order) grid[item.r][item.c] = item.ch;
        output = grid.map(row => row.join('')).join('');
    }

    const chunks = [];
    for (let i = 0; i < output.length; i += 5) {
        chunks.push(output.slice(i, i + 5));
    }

    const nonPad = order.filter(o => !o.isPad).length;
    const pad = order.length - nonPad;

    const label = isDecrypt
        ? I18N.t('anim.resPlain')
        : I18N.t('anim.resCipher');
    const note = isDecrypt
        ? I18N.t('anim.readN', { n: order.length })
        : I18N.t('anim.padInfo', { n: nonPad, p: pad });

    resultEl.innerHTML = `
        <div class="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-200 dark:border-emerald-800/50">
            <div class="text-xs font-bold text-emerald-800 dark:text-emerald-400 mb-2">
                <i class="fas fa-file-lines mr-1"></i>${label}
            </div>
            <div class="flex flex-wrap gap-1 mb-3">
                ${chunks.map(ch => `<span class="anim-chunk">${ch}</span>`).join('')}
            </div>
            <div class="text-xs text-muted">
                <i class="fas fa-info-circle mr-1"></i>
                ${note}
            </div>
        </div>
    `;
    resultEl.classList.remove('hidden');
}

function resetCardanoAnimation() {
    clearAnimTimers();
    animPlaying = false;
    currentAnimStep = -1;
    animOrderCache = null;
    animCipherGrid = null;
    currentGrillePos = 0;

    const playBtn = document.getElementById('anim-play');
    if (playBtn) playBtn.disabled = false;

    resetAnimSteps();
    setAnimStatus('');

    const resultEl = document.getElementById('anim-result');
    if (resultEl) { resultEl.classList.add('hidden'); resultEl.innerHTML = ''; }

    const navEl = document.getElementById('anim-nav');
    if (navEl) navEl.style.display = 'none';

    renderAnimStage();

    // Reset transition + transform về mặc định
    const grille = document.getElementById('anim-grille');
    if (grille) {
        grille.style.transition = 'none';
        grille.style.transform = grilleTransform(0);
    }
}

// ==================== CUSTOM TEMPLATE EDITOR ====================

let editorSelection = new Set();

function getOrbitKeys(r, c, rows, cols) {
    return [
        `${r},${c}`,
        `${rows - 1 - r},${cols - 1 - c}`,
        `${rows - 1 - r},${c}`,
        `${r},${cols - 1 - c}`
    ];
}

function turnOfCellInEditor(r, c, rows, cols) {
    for (let pos = 0; pos < 4; pos++) {
        const [tr, tc] = templateCellAt(r, c, pos, rows, cols);
        if (editorSelection.has(`${tr},${tc}`)) return pos;
    }
    return -1;
}

function renderCustomGrid() {
    const container = document.getElementById('custom-grid');
    if (!container) return;
    const rows = cardanoGridRows;
    const cols = cardanoGridCols;

    const requiredEl = document.getElementById('custom-required');
    const countEl = document.getElementById('custom-count');
    const required = (rows * cols) / 4;
    if (requiredEl) requiredEl.textContent = required;
    if (countEl) {
        countEl.textContent = editorSelection.size;
        countEl.classList.toggle('text-emerald-700', editorSelection.size === required);
        countEl.classList.toggle('dark:text-emerald-400', editorSelection.size === required);
    }

    const cfg = getCellConfig(rows, cols);
    const cs = cfg.cell - 6;
    const fs = cfg.fontSize - 4;
    const hf = cfg.headFont;
    const rw = cfg.rowLabelW - 4;

    let html = `<div class="scroll-x">
        <table class="table-encrypt mx-auto" style="table-layout: fixed; width: auto;">
            <thead><tr>
                <th class="bg-emerald-100 dark:bg-emerald-900/30 text-center"
                    style="width:${rw}px;font-size:${hf}px;"></th>`;
    for (let c = 1; c <= cols; c++) {
        html += `<th class="bg-emerald-100 dark:bg-emerald-900/30 text-center"
            style="width:${cs}px;font-size:${hf}px;">${c}</th>`;
    }
    html += `</tr></thead><tbody>`;

    for (let r = 0; r < rows; r++) {
        html += `<tr>
            <td class="font-bold bg-emerald-100 dark:bg-emerald-900/30 text-center"
                style="width:${rw}px;font-size:${hf}px;padding:2px;">${r + 1}</td>`;
        for (let c = 0; c < cols; c++) {
            const key = `${r},${c}`;
            const isSel = editorSelection.has(key);
            const pos = turnOfCellInEditor(r, c, rows, cols);
            const isAffected = !isSel && pos >= 0;

            const bg = pos >= 0 ? CARDANO_ROT_BG[pos] : 'bg-gray-100 dark:bg-gray-700/30';
            const cls = ['custom-cell', 'text-center', 'font-bold', 'font-mono'];
            if (isSel) cls.push('custom-cell-selected');
            if (isAffected) cls.push('custom-cell-affected');

            const content = isSel ? '●' : (isAffected ? '○' : '');

            html += `<td class="${bg} ${cls.join(' ')}" data-r="${r}" data-c="${c}"
                style="width:${cs}px;height:${cs}px;font-size:${fs}px;padding:4px;">${content}</td>`;
        }
        html += `</tr>`;
    }
    html += `</tbody></table></div>`;

    container.innerHTML = html;

    container.querySelectorAll('td[data-r]').forEach(td => {
        td.addEventListener('click', () => {
            editorClickCell(parseInt(td.dataset.r), parseInt(td.dataset.c));
        });
    });
}

function editorClickCell(r, c) {
    const key = `${r},${c}`;
    if (editorSelection.has(key)) {
        editorSelection.delete(key);
    } else {
        const orbitKeys = getOrbitKeys(r, c, cardanoGridRows, cardanoGridCols);
        for (const k of orbitKeys) editorSelection.delete(k);
        editorSelection.add(key);
    }
    renderCustomGrid();
}

function randomFillEditor() {
    const rows = cardanoGridRows;
    const cols = cardanoGridCols;
    const required = (rows * cols) / 4;

    if (editorSelection.size < required) {
        const assigned = new Set();
        for (const key of editorSelection) {
            const [r, c] = key.split(',').map(Number);
            for (const k of getOrbitKeys(r, c, rows, cols)) assigned.add(k);
        }

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (assigned.has(`${r},${c}`)) continue;
                const orbitKeys = getOrbitKeys(r, c, rows, cols);
                const pickKey = orbitKeys[Math.floor(Math.random() * 4)];
                editorSelection.add(pickKey);
                for (const k of orbitKeys) assigned.add(k);
            }
        }

        renderCustomGrid();
        flashCustomGrid();
        return;
    }

    const prevSignature = [...editorSelection].sort().join('|');

    let newSelection, signature;
    let attempts = 0;
    do {
        newSelection = new Set();
        const assigned = new Set();
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                if (assigned.has(`${r},${c}`)) continue;
                const orbitKeys = getOrbitKeys(r, c, rows, cols);
                const pickKey = orbitKeys[Math.floor(Math.random() * 4)];
                newSelection.add(pickKey);
                for (const k of orbitKeys) assigned.add(k);
            }
        }
        signature = [...newSelection].sort().join('|');
        attempts++;
    } while (signature === prevSignature && attempts < 20);

    editorSelection = newSelection;
    renderCustomGrid();
    flashCustomGrid();
}

function flashCustomGrid() {
    const container = document.getElementById('custom-grid');
    if (!container) return;
    const tbl = container.querySelector('table');
    if (!tbl) return;
    tbl.style.transition = 'none';
    tbl.style.opacity = '0.35';
    tbl.style.transform = 'scale(0.98)';
    void tbl.offsetWidth;
    tbl.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
    tbl.style.opacity = '1';
    tbl.style.transform = 'scale(1)';
}

function clearEditor() {
    editorSelection.clear();
    renderCustomGrid();
}

function openCustomEditor() {
    const rows = cardanoGridRows;
    const cols = cardanoGridCols;
    editorSelection = new Set();
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (cardanoTemplate[r][c]) editorSelection.add(`${r},${c}`);
        }
    }
    const el = document.getElementById('custom-editor');
    if (el) {
        el.classList.remove('hidden');
        renderCustomGrid();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function closeCustomEditor() {
    const el = document.getElementById('custom-editor');
    if (el) el.classList.add('hidden');
}

function applyCustomTemplate() {
    const rows = cardanoGridRows;
    const cols = cardanoGridCols;
    const required = (rows * cols) / 4;
    if (editorSelection.size !== required) {
        GrassCCT.showMessage(
            I18N.t('tpl.need', { req: required, n: editorSelection.size }),
            'warning'
        );
        return;
    }
    const template = Array.from({ length: rows }, () => Array(cols).fill(false));
    for (const key of editorSelection) {
        const [r, c] = key.split(',').map(Number);
        template[r][c] = true;
    }
    cardanoTemplate = template;
    updateCardanoOutput();
    resetCardanoAnimation();
    closeCustomEditor();
    GrassCCT.showMessage(I18N.t('tpl.applied'), 'success');
}

// Đổi ngôn ngữ → vẽ lại nhãn, lưới và thứ tự
document.addEventListener('langchange', () => {
    updateCardanoUI();
    renderCardanoTemplate();
    updateOrderUI();
});

// Phần quy tắc (công thức KaTeX) — dựng bằng module chung js/math.js
GrassMath.mountRules('[data-rules="cardano-rect"]', {
    rules: 'cr.rules',
    example: 'cr.ex',
    math: {
        cards: [
            { icon: 'fa-border-all', label: 'cr.fGrid', tex: String.raw`R \times C = 2m \times 2k, \qquad h = mk, \qquad 4h = RC` },
            { icon: 'fa-key', label: 'cr.fKeys', cap: 'cr.fKeysCap', tex: String.raw`N = 4^{mk} \cdot 4! = 24 \cdot 4^{mk}` },
            {
                icon: 'fa-shuffle', label: 'cr.fTrans', cap: 'cr.fTransCap', wide: true,
                tex: String.raw`\begin{aligned} T_0 &: (r, c) \mapsto (r,\ c) & T_1 &: (r, c) \mapsto (R-1-r,\ C-1-c) \\ T_2 &: (r, c) \mapsto (R-1-r,\ c) & T_3 &: (r, c) \mapsto (r,\ C-1-c) \end{aligned}`,
            },
        ],
        alphabet: false,
        vars: [[String.raw`R,\ C`, 'cr.vRC'], [String.raw`m,\ k`, 'cr.vmk'], ['h', 'cr.vh'], ['(r, c)', 'cr.vrc'], ['N', 'cr.vN']],
    },
});

// Câu truyền sang từ trang "Thử tất cả" (?text=…). Đăng ký sau trình khởi tạo nên chạy sau nó.
document.addEventListener('DOMContentLoaded', () => {
    const carried = GrassCCT.urlParam('text');
    const input = document.getElementById('cardano-input');
    if (!carried || !input) return;
    input.value = carried;
    handleCardanoRectInputWithCursor(input, false);
    updateCardanoOutput();
    resetCardanoAnimation();
});
