// ==================== CAESAR ====================
(function () {
    'use strict';
    const { A, mod, mapTable, ioRows } = CipherKit;
    const { t } = I18N;

    // Dịch mỗi chữ cái đi k vị trí (mod 32)
    function caesarShift(s, k) {
        let out = '';
        for (const ch of s) out += A[mod(A.indexOf(ch) + k)];
        return out;
    }

    function usedSet(clean) { return new Set(clean.split('')); }

    CipherKit.mount({
        id: 'caesar',
        rules: 'caesar.rules',
        example: 'caesar.ex',
        math: {
            enc: String.raw`C_i = (P_i + k) \bmod 32`,
            dec: String.raw`P_i = (C_i - k) \bmod 32`,
            vars: ['P', 'C', [String.raw`k`, 'caesar.vk'], 'mod'],
        },
        i18n: {
            vi: {
                'caesar.rules': `<p>Mỗi chữ cái được thay bằng chữ cái đứng sau nó <strong>$k$</strong> vị trí trong bảng chữ cái; đi quá Я thì quay vòng về А. Mọi phép tính lấy theo $\\bmod 32$.</p>
<p>Độ dịch $k$ có thể âm (dịch ngược). Giá trị ngoài khoảng $[-31, 31]$ được tự chuẩn hoá theo $\\bmod 32$.</p>`,
                'caesar.ex': `<p>$k = 3$, bản rõ <code>ПРИВЕТ</code>:</p>
<ul><li>П: $(15 + 3) \\bmod 32 = 18$ → Т</li><li>Р: $(16 + 3) \\bmod 32 = 19$ → У</li><li>Я: $(31 + 3) \\bmod 32 = 2$ → В (quay vòng)</li></ul>
<p>Kết quả: <code>ТУЛЕИХ</code>. Giải mã: Т → $(18 - 3) \\bmod 32 = 15$ → П.</p>`,
                'caesar.vk': `độ dịch (shift), $-31 \\le k \\le 31$`,
                'caesar.ref': 'Bảng mã hoá Caesar',
                'caesar.pk': 'Độ dịch $k$',
            },
            en: {
                'caesar.rules': `<p>Every letter is replaced by the letter <strong>$k$</strong> positions further along the alphabet; after Я it wraps around to А. All arithmetic is done $\\bmod 32$.</p>
<p>The shift $k$ may be negative (shift backwards). Values outside $[-31, 31]$ are reduced $\\bmod 32$.</p>`,
                'caesar.ex': `<p>$k = 3$, plaintext <code>ПРИВЕТ</code>:</p>
<ul><li>П: $(15 + 3) \\bmod 32 = 18$ → Т</li><li>Р: $(16 + 3) \\bmod 32 = 19$ → У</li><li>Я: $(31 + 3) \\bmod 32 = 2$ → В (wrap-around)</li></ul>
<p>Result: <code>ТУЛЕИХ</code>. Decryption: Т → $(18 - 3) \\bmod 32 = 15$ → П.</p>`,
                'caesar.vk': `the shift, $-31 \\le k \\le 31$`,
                'caesar.ref': 'Caesar substitution table',
                'caesar.pk': 'Shift $k$',
            },
            ru: {
                'caesar.rules': `<p>Каждая буква заменяется буквой, стоящей в алфавите на <strong>$k$</strong> позиций дальше; после Я счёт продолжается с А. Все вычисления ведутся <strong>по модулю 32</strong>.</p>
<p>Сдвиг $k$ может быть отрицательным (обратный сдвиг). Значения вне диапазона $[-31, 31]$ приводятся по модулю 32.</p>`,
                'caesar.ex': `<p>$k = 3$, открытый текст <code>ПРИВЕТ</code>:</p>
<ul><li>П: $(15 + 3) \\bmod 32 = 18$ → Т</li><li>Р: $(16 + 3) \\bmod 32 = 19$ → У</li><li>Я: $(31 + 3) \\bmod 32 = 2$ → В (переход через конец алфавита)</li></ul>
<p>Результат: <code>ТУЛЕИХ</code>. Расшифрование: Т → $(18 - 3) \\bmod 32 = 15$ → П.</p>`,
                'caesar.vk': `величина сдвига, $-31 \\le k \\le 31$`,
                'caesar.ref': 'Таблица замены Цезаря',
                'caesar.pk': 'Сдвиг $k$',
            },
        },
        params: [{
            id: 'shift', type: 'int', label: 'caesar.pk', min: -31, max: 31, def: 3, slider: true,
            // Ngoài [-31, 31] → chuẩn hoá mod 32
            normalize: v => (v > 31 || v < -31 ? mod(v, 32) : v),
        }],
        encrypt: (s, p) => caesarShift(s, p.shift),
        decrypt: (s, p) => caesarShift(s, -p.shift),

        steps(ctx) {
            const k = ctx.p.shift;
            const sign = k === 0 ? '' : ((ctx.isEnc ? Math.sign(k) : -Math.sign(k)) > 0 ? '+' : '−');
            const shiftLabel = sign + Math.abs(k);
            const r = ioRows(ctx.mode);
            return {
                rows: [
                    { key: 'in', label: r.in },
                    { key: 'k', label: t('row.shift') },
                    { key: 'out', label: r.out },
                ],
                items: ctx.clean.split('').map(ch => {
                    const i = A.indexOf(ch);
                    const j = mod(i + (ctx.isEnc ? k : -k));
                    return {
                        in: { ch, sub: i, tone: ctx.isEnc ? 'plain' : 'cipher' },
                        k: { ch: shiftLabel, tone: 'key' },
                        out: { ch: A[j], sub: j, tone: ctx.isEnc ? 'cipher' : 'plain' },
                    };
                }),
                note: 'detail.note0',
            };
        },

        panels: [{
            id: 'ref', icon: 'fa-table', toggle: true,
            title: ctx => `${t('caesar.ref')} <span class="panel-sub">($k = ${ctx.p.shift}$)</span>`,
            render(ctx) {
                const k = ctx.p.shift;
                const base = A.split('');
                const moved = base.map((_, i) => A[mod(i + (ctx.isEnc ? k : -k))]);
                const r = ioRows(ctx.mode);
                return mapTable(base, moved, [r.in, r.out], ctx.vertical, {
                    used: usedSet(ctx.clean),
                    subA: i => i,
                    subB: i => mod(i + (ctx.isEnc ? k : -k)),
                });
            },
        }],
    });
})();
