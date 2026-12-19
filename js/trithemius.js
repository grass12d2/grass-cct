// ==================== TRITHEMIUS ====================
// Ký tự thứ i (đếm từ 0) được dịch đi i vị trí: c_i = (p_i + i) mod 32
(function () {
    'use strict';
    const { A, N, mod, tabula, ioRows } = CipherKit;
    const { t } = I18N;
    const esc = GrassCCT.escapeHtml;
    const MAX_ROWS = 64;

    function run(s, enc) {
        let out = '';
        for (let i = 0; i < s.length; i++) out += A[mod(A.indexOf(s[i]) + (enc ? i : -i))];
        return out;
    }

    const shiftedRow = (shift, enc) => A.split('').map((_, col) => A[mod(col + (enc ? shift : -shift))]);

    CipherKit.mount({
        id: 'trithemius',
        rules: 'trithemius.rules',
        example: 'trithemius.ex',
        math: {
            enc: String.raw`C_i = (P_i + i) \bmod 32`,
            dec: String.raw`P_i = (C_i - i) \bmod 32`,
            vars: ['P', 'C', 'i', 'mod'],
        },
        i18n: {
            vi: {
                'trithemius.rules': `<p>Mã đa bảng đơn giản nhất: chữ thứ $i$ (đếm từ 0) được dịch đi đúng <strong>$i$</strong> vị trí — chữ đầu giữ nguyên, chữ thứ hai dịch 1, chữ thứ ba dịch 2, … Sau 32 chữ, độ dịch lặp lại.</p>
<p>Không có khoá bí mật. Đây là trường hợp riêng của Vigenère với khoá <code>АБВГ…Я</code>.</p>`,
                'trithemius.ex': `<p>Bản rõ <code>ПРИВЕТ</code>:</p>
<ul><li>$i = 0$: П (15) → $(15 + 0) \\bmod 32 = 15$ → П</li><li>$i = 1$: Р (16) → $(16 + 1) \\bmod 32 = 17$ → С</li><li>$i = 5$: Т (18) → $(18 + 5) \\bmod 32 = 23$ → Ч</li></ul>
<p>Kết quả: <code>ПСКЕЙЧ</code>.</p>`,
                'trithemius.tabula': 'Bảng Trithemius',
                'trithemius.baseNote': 'Hàng thứ $n$ dịch chuyển $n - 1$ vị trí. Nhập văn bản để xem từng bước được tô màu.',
            },
            en: {
                'trithemius.rules': `<p>The simplest polyalphabetic cipher: the letter at position $i$ (counted from 0) is shifted by exactly <strong>$i$</strong> — the first letter stays, the second moves by 1, the third by 2, … After 32 letters the shifts repeat.</p>
<p>There is no secret key. It is the Vigenère cipher with the key <code>АБВГ…Я</code>.</p>`,
                'trithemius.ex': `<p>Plaintext <code>ПРИВЕТ</code>:</p>
<ul><li>$i = 0$: П (15) → $(15 + 0) \\bmod 32 = 15$ → П</li><li>$i = 1$: Р (16) → $(16 + 1) \\bmod 32 = 17$ → С</li><li>$i = 5$: Т (18) → $(18 + 5) \\bmod 32 = 23$ → Ч</li></ul>
<p>Result: <code>ПСКЕЙЧ</code>.</p>`,
                'trithemius.tabula': 'Trithemius table',
                'trithemius.baseNote': 'Row $n$ is shifted by $n - 1$ positions. Enter text to see each step highlighted.',
            },
            ru: {
                'trithemius.rules': `<p>Простейший многоалфавитный шифр: буква на позиции $i$ (считая с 0) сдвигается ровно на <strong>$i$</strong> — первая остаётся на месте, вторая сдвигается на 1, третья на 2, … Через 32 буквы сдвиги повторяются.</p>
<p>Секретного ключа нет. Это шифр Виженера с ключом <code>АБВГ…Я</code>.</p>`,
                'trithemius.ex': `<p>Открытый текст <code>ПРИВЕТ</code>:</p>
<ul><li>$i = 0$: П (15) → $(15 + 0) \\bmod 32 = 15$ → П</li><li>$i = 1$: Р (16) → $(16 + 1) \\bmod 32 = 17$ → С</li><li>$i = 5$: Т (18) → $(18 + 5) \\bmod 32 = 23$ → Ч</li></ul>
<p>Результат: <code>ПСКЕЙЧ</code>.</p>`,
                'trithemius.tabula': 'Таблица Тритемия',
                'trithemius.baseNote': 'Строка $n$ сдвинута на $n - 1$ позиций. Введите текст, чтобы увидеть выделенные шаги.',
            },
        },
        encrypt: s => run(s, true),
        decrypt: s => run(s, false),

        steps(ctx) {
            const r = ioRows(ctx.mode);
            return {
                rows: [
                    { key: 'in', label: r.in },
                    { key: 'k', label: t('row.shift') },
                    { key: 'out', label: r.out },
                ],
                items: ctx.clean.split('').map((ch, i) => {
                    const x = A.indexOf(ch);
                    const k = i % N;
                    const y = mod(x + (ctx.isEnc ? k : -k));
                    return {
                        in: { ch, sub: x, tone: ctx.isEnc ? 'plain' : 'cipher' },
                        k: { ch: (ctx.isEnc ? '+' : '−') + k, tone: 'key' },
                        out: { ch: A[y], sub: y, tone: ctx.isEnc ? 'cipher' : 'plain' },
                    };
                }),
                note: 'detail.note0',
            };
        },

        panels: [{
            id: 'tabula', icon: 'fa-table-cells-large',
            title: () => t('trithemius.tabula'),
            render(ctx) {
                if (!ctx.clean) {
                    const rows = Array.from({ length: N }, (_, k) => ({ label: k + 1, cells: shiftedRow(k, ctx.isEnc) }));
                    return tabula(rows) + `<p class="note mt-2"><i class="fas fa-circle-info mr-1"></i>${GrassMath.text(t('trithemius.baseNote'))}</p>`;
                }
                const rows = ctx.clean.slice(0, MAX_ROWS).split('').map((ch, i) => ({
                    label: i + 1,
                    cells: shiftedRow(i % N, ctx.isEnc),
                    hi: A.indexOf(ch),
                }));
                return tabula(rows) + `<p class="note mt-2"><i class="fas fa-circle-info mr-1"></i>${esc(t('ref.tabulaNote'))}</p>`;
            },
        }],
    });
})();
