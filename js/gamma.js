// ==================== MÃ GAMMA (LCG) / ГАММИРОВАНИЕ (mới) ====================
// Theo tài liệu ЛАБКРИПТ (mục 13): C_i = (P_i + G_i) mod 32, gamma sinh bởi bộ sinh đồng dư tuyến tính
// T_{i} = (a·T_{i−1} + c) mod 32, G_i = T_i (i = 1, 2, …). Chu kỳ tối đa 32 ⇔ a ≡ 1 (mod 4) và c lẻ.
(function () {
    'use strict';
    const { A, N, mod, ioRows, cellGrid } = CipherKit;
    const { t } = I18N;
    const esc = GrassCCT.escapeHtml;

    function gamma(L, p) {
        const out = [];
        let T = p.t0;
        for (let i = 0; i < L; i++) {
            T = mod(p.a * T + p.c);
            out.push(T);
        }
        return out;
    }

    // Chu kỳ của dãy T_1, T_2, … (độ dài vòng lặp)
    function period(p) {
        const seen = new Map();
        let T = p.t0;
        for (let i = 0; i <= N + 1; i++) {
            T = mod(p.a * T + p.c);
            if (seen.has(T)) return i - seen.get(T);
            seen.set(T, i);
        }
        return N;
    }

    const run = (s, p, sign) => {
        const g = gamma(s.length, p);
        return [...s].map((ch, i) => A[mod(A.indexOf(ch) + sign * g[i])]).join('');
    };

    CipherKit.mount({
        id: 'gamma',
        rules: 'gamma.rules',
        example: 'gamma.ex',
        math: {
            enc: String.raw`C_i = (P_i + G_i) \bmod 32`,
            dec: String.raw`P_i = (C_i - G_i) \bmod 32`,
            extra: [{ label: 'gamma.gen', tex: String.raw`G_i = T_i, \qquad T_i = (a \cdot T_{i-1} + c) \bmod 32, \qquad i = 1, 2, \dots` }],
            vars: ['P', 'C', 'G', [String.raw`T_0`, 'gamma.vT0'], [String.raw`a,\ c`, 'gamma.vac']],
        },
        i18n: {
            vi: {
                'gamma.rules': `<p>Mỗi chữ của bản rõ được cộng với một số của <strong>gamma</strong> $G$ theo $\\bmod 32$. Theo Shannon, nếu gamma thật sự ngẫu nhiên, dài bằng văn bản và chỉ dùng một lần (<strong>sổ dùng một lần</strong>) thì mã không thể phá.</p>
<p>Ở đây gamma được sinh bằng <strong>bộ sinh đồng dư tuyến tính</strong> từ giá trị đầu $T_0$. Chu kỳ dài nhất là 32 khi $a \\equiv 1 \\pmod 4$ và $c$ lẻ; khoá gồm $a$, $c$ và $T_0$.</p>`,
                'gamma.ex': `<p>$a = 5$, $c = 3$, $T_0 = 7$: $T_1 = (5 \\cdot 7 + 3) \\bmod 32 = 6$, $T_2 = (5 \\cdot 6 + 3) \\bmod 32 = 1$, rồi $8, 11, 26, 5, \\dots$</p>
<p><code>ПРИВЕТ</code> $= 15, 16, 8, 2, 5, 18$ → cộng gamma: $21, 17, 16, 13, 31, 23$ → <code>ХСРНЯЧ</code>.</p>`,
                'gamma.gen': 'Bộ sinh gamma',
                'gamma.vT0': 'giá trị đầu của bộ sinh (một phần của khoá)',
                'gamma.vac': 'hệ số nhân và số gia của bộ sinh',
                'gamma.a': 'Hệ số $a$',
                'gamma.c': 'Số gia $c$',
                'gamma.t0': 'Giá trị đầu $T_0$',
                'gamma.period': 'Chu kỳ gamma: {p}',
                'gamma.short': 'Chu kỳ gamma chỉ là {p} — gamma lặp lại sớm. Để đạt chu kỳ 32: $a \\equiv 1 \\pmod 4$ và $c$ lẻ.',
                'gamma.row': 'Gamma',
                'gamma.seq': 'Dãy gamma',
                'gamma.note': 'Số lớn là $T_i$, số nhỏ là chỉ số $i$. Một chu kỳ được tô sáng.',
            },
            en: {
                'gamma.rules': `<p>Each plaintext letter is added to a number of the <strong>gamma</strong> (keystream) $G$ modulo 32. Shannon showed that if the gamma is truly random, as long as the text and used only once (a <strong>one-time pad</strong>), the cipher cannot be broken.</p>
<p>Here the gamma comes from a <strong>linear congruential generator</strong> started at $T_0$. Its longest period is 32 when $a \\equiv 1 \\pmod 4$ and $c$ is odd; the key is $a$, $c$ and $T_0$.</p>`,
                'gamma.ex': `<p>$a = 5$, $c = 3$, $T_0 = 7$: $T_1 = (5 \\cdot 7 + 3) \\bmod 32 = 6$, $T_2 = (5 \\cdot 6 + 3) \\bmod 32 = 1$, then $8, 11, 26, 5, \\dots$</p>
<p><code>ПРИВЕТ</code> $= 15, 16, 8, 2, 5, 18$ → adding the gamma: $21, 17, 16, 13, 31, 23$ → <code>ХСРНЯЧ</code>.</p>`,
                'gamma.gen': 'Gamma generator',
                'gamma.vT0': 'starting value of the generator (part of the key)',
                'gamma.vac': 'multiplier and increment of the generator',
                'gamma.a': 'Multiplier $a$',
                'gamma.c': 'Increment $c$',
                'gamma.t0': 'Seed $T_0$',
                'gamma.period': 'Gamma period: {p}',
                'gamma.short': 'The gamma period is only {p}, so it repeats early. For period 32: $a \\equiv 1 \\pmod 4$ and $c$ odd.',
                'gamma.row': 'Gamma',
                'gamma.seq': 'Gamma sequence',
                'gamma.note': 'The large number is $T_i$, the small one is the index $i$. One period is highlighted.',
            },
            ru: {
                'gamma.rules': `<p>К каждой букве открытого текста по модулю 32 прибавляется число <strong>гаммы</strong> $G$. Шеннон доказал: если гамма случайна, не короче текста и используется один раз (<strong>одноразовый блокнот</strong>), шифр невскрываем.</p>
<p>Здесь гамма вырабатывается <strong>линейным конгруэнтным генератором</strong> из начального значения $T_0$. Максимальный период 32 достигается при $a \\equiv 1 \\pmod 4$ и нечётном $c$; ключ — $a$, $c$ и $T_0$.</p>`,
                'gamma.ex': `<p>$a = 5$, $c = 3$, $T_0 = 7$: $T_1 = (5 \\cdot 7 + 3) \\bmod 32 = 6$, $T_2 = (5 \\cdot 6 + 3) \\bmod 32 = 1$, далее $8, 11, 26, 5, \\dots$</p>
<p><code>ПРИВЕТ</code> $= 15, 16, 8, 2, 5, 18$ → с гаммой: $21, 17, 16, 13, 31, 23$ → <code>ХСРНЯЧ</code>.</p>`,
                'gamma.gen': 'Генератор гаммы',
                'gamma.vT0': 'начальное значение генератора (часть ключа)',
                'gamma.vac': 'множитель и приращение генератора',
                'gamma.a': 'Множитель $a$',
                'gamma.c': 'Приращение $c$',
                'gamma.t0': 'Начальное $T_0$',
                'gamma.period': 'Период гаммы: {p}',
                'gamma.short': 'Период гаммы всего {p} — гамма быстро повторяется. Для периода 32: $a \\equiv 1 \\pmod 4$ и нечётное $c$.',
                'gamma.row': 'Гамма',
                'gamma.seq': 'Последовательность гаммы',
                'gamma.note': 'Крупное число — $T_i$, мелкое — индекс $i$. Один период выделен.',
            },
        },
        params: [
            { id: 'a', type: 'int', label: 'gamma.a', min: 0, max: 31, def: 5, normalize: v => mod(v, 32), wrapStep: v => mod(v, 32) },
            { id: 'c', type: 'int', label: 'gamma.c', min: 0, max: 31, def: 3, normalize: v => mod(v, 32), wrapStep: v => mod(v, 32) },
            { id: 't0', type: 'int', label: 'gamma.t0', min: 0, max: 31, def: 7, normalize: v => mod(v, 32), wrapStep: v => mod(v, 32) },
        ],
        encrypt: (s, p) => run(s, p, 1),
        decrypt: (s, p) => run(s, p, -1),

        info(ctx) {
            const p = period(ctx.p);
            const full = p === N;
            return `<div class="alert alert-info"><i class="fas ${full ? 'fa-circle-check' : 'fa-triangle-exclamation'} mt-0.5"></i><span>${GrassMath.text(full ? t('gamma.period', { p }) : t('gamma.short', { p }))}</span></div>`;
        },

        steps(ctx) {
            const r = ioRows(ctx.mode);
            const g = gamma(ctx.clean.length, ctx.p);
            return {
                rows: [
                    { key: 'in', label: r.in },
                    { key: 'g', label: t('gamma.row') },
                    { key: 'out', label: r.out },
                ],
                items: [...ctx.clean].map((ch, i) => {
                    const x = A.indexOf(ch);
                    const y = mod(x + (ctx.isEnc ? g[i] : -g[i]));
                    return {
                        in: { ch, sub: x, tone: ctx.isEnc ? 'plain' : 'cipher' },
                        g: { ch: String(g[i]), sub: (ctx.isEnc ? '+' : '−') + g[i], tone: 'key' },
                        out: { ch: A[y], sub: y, tone: ctx.isEnc ? 'cipher' : 'plain' },
                    };
                }),
                note: 'detail.note0',
            };
        },

        panels: [{
            id: 'seq', icon: 'fa-wave-square',
            title: () => t('gamma.seq'),
            render(ctx) {
                const p = period(ctx.p);
                const all = gamma(2 * N + 1, ctx.p);
                // Dãy có thể có đoạn đầu không lặp: vòng lặp bắt đầu ở chỉ số nhỏ nhất có T[i] = T[i + p]
                const start = Math.max(0, all.findIndex((v, i) => all[i + p] === v));
                const g = all.slice(0, Math.max(N, start + p));
                const cols = 16;
                const grid = [];
                for (let i = 0; i < g.length; i += cols) {
                    grid.push(g.slice(i, i + cols).map((v, j) => {
                        const idx = i + j;
                        return { ch: String(v), sub: idx + 1, cls: idx >= start && idx < start + p ? 'cell-hi' : '' };
                    }));
                }
                return cellGrid(grid, { compact: true }) + `<p class="note mt-3"><i class="fas fa-circle-info mr-1"></i>${GrassMath.text(t('gamma.note'))}</p>`;
            },
        }],
    });
})();
