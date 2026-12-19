// ==================== DANH MỤC THUẬT TOÁN (nguồn dữ liệu duy nhất) ====================
// Dùng cho: trang chủ, sidebar, ô tìm kiếm, tiêu đề trang.
(function () {
    'use strict';

    const CATEGORIES = ['mono', 'poly', 'polygraphic', 'transposition', 'gamma'];

    const CIPHERS = [
        // ---------- Thay thế đơn bảng ----------
        {
            id: 'caesar', cat: 'mono', icon: 'fa-arrow-right-arrow-left', color: 'blue',
            name: { vi: 'Mã Caesar', en: 'Caesar cipher', ru: 'Шифр Цезаря' },
            tag: { vi: 'Dịch chuyển', en: 'Shift', ru: 'Сдвиг' },
            desc: {
                vi: 'Dịch chuyển mọi chữ cái đi cùng một số bước (shift)',
                en: 'Shift every letter by the same number of positions',
                ru: 'Сдвиг каждой буквы на одно и то же число позиций',
            },
            keywords: 'caesar цезарь shift dich chuyen',
        },
        {
            id: 'atbash', cat: 'mono', icon: 'fa-retweet', color: 'fuchsia',
            name: { vi: 'Mã Atbash', en: 'Atbash cipher', ru: 'Шифр Атбаш' },
            tag: { vi: 'Đảo ngược', en: 'Mirror', ru: 'Зеркало' },
            desc: {
                vi: 'Đảo ngược bảng chữ cái (А↔Я, Б↔Ю, …)',
                en: 'Reverse the alphabet (А↔Я, Б↔Ю, …)',
                ru: 'Алфавит в обратном порядке (А↔Я, Б↔Ю, …)',
            },
            keywords: 'atbash атбаш reverse',
        },
        {
            id: 'affine', cat: 'mono', icon: 'fa-square-root-variable', color: 'teal',
            name: { vi: 'Mã Affine', en: 'Affine cipher', ru: 'Аффинный шифр' },
            tag: { vi: '$ax + b$', en: '$ax + b$', ru: '$ax + b$' },
            desc: {
                vi: 'Biến đổi tuyến tính $y = (ax + b) \\bmod 32$',
                en: 'Linear map $y = (ax + b) \\bmod 32$',
                ru: 'Линейное преобразование $y = (ax + b) \\bmod 32$',
            },
            keywords: 'affine аффинный linear tuyen tinh',
        },
        {
            id: 'polybius', cat: 'mono', icon: 'fa-table-cells', color: 'green',
            name: { vi: 'Bảng vuông Polybius', en: 'Polybius square', ru: 'Квадрат Полибия' },
            tag: { vi: 'Bảng $6 \\times 6$', en: '$6 \\times 6$ grid', ru: 'Таблица $6 \\times 6$' },
            desc: {
                vi: 'Mỗi chữ cái thành cặp số (hàng, cột) trong bảng $6 \\times 6$',
                en: 'Each letter becomes a (row, column) pair in a $6 \\times 6$ grid',
                ru: 'Каждая буква заменяется парой (строка, столбец) в таблице $6 \\times 6$',
            },
            keywords: 'polybius полибий квадрат square',
        },

        // ---------- Thay thế đa bảng ----------
        {
            id: 'trithemius', cat: 'poly', icon: 'fa-chart-line', color: 'indigo',
            name: { vi: 'Mã Trithemius', en: 'Trithemius cipher', ru: 'Шифр Тритемия' },
            tag: { vi: 'Tăng dần', en: 'Progressive', ru: 'Прогрессивный' },
            desc: {
                vi: 'Shift tăng dần theo vị trí ký tự (0, 1, 2, …)',
                en: 'The shift grows with the letter position (0, 1, 2, …)',
                ru: 'Сдвиг растёт с номером буквы (0, 1, 2, …)',
            },
            keywords: 'trithemius тритемий progressive',
        },
        {
            id: 'bellaso', cat: 'poly', icon: 'fa-key', color: 'pink',
            name: { vi: 'Mã Bellaso', en: 'Bellaso cipher', ru: 'Шифр Белазо' },
            tag: { vi: 'Khoá lặp', en: 'Repeating key', ru: 'Повтор ключа' },
            desc: {
                vi: 'Vigenère với từ khoá lặp lại theo chu kỳ',
                en: 'Vigenère with a periodically repeated keyword',
                ru: 'Шифр Виженера с периодически повторяемым ключом',
            },
            keywords: 'bellaso белазо vigenere виженер key',
        },
        {
            id: 'gronsfeld', cat: 'poly', icon: 'fa-hashtag', color: 'rose',
            name: { vi: 'Mã Gronsfeld', en: 'Gronsfeld cipher', ru: 'Шифр Гронсфельда' },
            tag: { vi: 'Khoá số', en: 'Numeric key', ru: 'Числовой ключ' },
            desc: {
                vi: 'Giống Vigenère nhưng khoá là dãy chữ số 0–9',
                en: 'Like Vigenère, but the key is a string of digits 0–9',
                ru: 'Как шифр Виженера, но ключ — последовательность цифр 0–9',
            },
            keywords: 'gronsfeld гронсфельд digits numeric so',
        },
        {
            id: 'beaufort', cat: 'poly', icon: 'fa-compass', color: 'sky',
            name: { vi: 'Mã Beaufort', en: 'Beaufort cipher', ru: 'Шифр Бофора' },
            tag: { vi: 'Tự nghịch đảo', en: 'Reciprocal', ru: 'Взаимный' },
            desc: {
                vi: '$C = (K - P) \\bmod 32$ — mã hoá và giải mã giống hệt nhau',
                en: '$C = (K - P) \\bmod 32$ — encryption equals decryption',
                ru: '$C = (K - P) \\bmod 32$ — зашифрование совпадает с расшифрованием',
            },
            keywords: 'beaufort бофор reciprocal',
        },
        {
            id: 'vigenere-autokey', cat: 'poly', icon: 'fa-lock', color: 'orange',
            name: { vi: 'Mã Vigenère tự khoá (bản rõ)', en: 'Vigenère autokey cipher (plaintext)', ru: 'Шифр Виженера с самоключом (по открытому тексту)' },
            tag: { vi: 'Autokey', en: 'Autokey', ru: 'Самоключ' },
            desc: {
                vi: 'Gamma = Khoá + Văn bản gốc (tự động)',
                en: 'Gamma = Key + Plaintext (automatic)',
                ru: 'Гамма = ключ + открытый текст',
            },
            keywords: 'vigenere виженер autokey самоключ gamma гамма',
        },
        {
            id: 'vigenere-ctkey', cat: 'poly', icon: 'fa-lock-open', color: 'cyan',
            name: { vi: 'Mã Vigenère tự khoá (bản mã)', en: 'Vigenère autokey cipher (ciphertext)', ru: 'Шифр Виженера с самоключом (по шифртексту)' },
            tag: { vi: 'Ciphertext key', en: 'Ciphertext key', ru: 'Ключ-шифртекст' },
            desc: {
                vi: 'Gamma = Khoá + Bản mã (tự động)',
                en: 'Gamma = Key + Ciphertext (automatic)',
                ru: 'Гамма = ключ + шифртекст',
            },
            keywords: 'vigenere виженер ciphertext шифртекст gamma гамма',
        },

        // ---------- Thay thế theo khối ----------
        {
            id: 'playfair', cat: 'polygraphic', icon: 'fa-clone', color: 'purple',
            name: { vi: 'Mã Playfair', en: 'Playfair cipher', ru: 'Шифр Плейфера' },
            tag: { vi: 'Cặp ký tự', en: 'Digraphs', ru: 'Биграммы' },
            desc: {
                vi: 'Mã hoá từng cặp ký tự trên lưới $5 \\times 6$ — bỏ Ё, Й, Ъ',
                en: 'Encrypt letter pairs on a $5 \\times 6$ grid — without Ё, Й, Ъ',
                ru: 'Шифрование биграмм в таблице $5 \\times 6$ — без Ё, Й, Ъ',
            },
            keywords: 'playfair плейфер digraph биграмма',
        },
        {
            id: 'hill', cat: 'polygraphic', icon: 'fa-calculator', color: 'lime',
            name: { vi: 'Mã Hill', en: 'Hill cipher', ru: 'Шифр Хилла' },
            tag: { vi: 'Ma trận $2 \\times 2$', en: '$2 \\times 2$ matrix', ru: 'Матрица $2 \\times 2$' },
            desc: {
                vi: 'Nhân từng cặp chữ cái với ma trận khoá $2 \\times 2$ $\\pmod{32}$',
                en: 'Multiply letter pairs by a $2 \\times 2$ key matrix $\\pmod{32}$',
                ru: 'Умножение пар букв на ключевую матрицу $2 \\times 2$ $\\pmod{32}$',
            },
            keywords: 'hill хилл matrix матрица ma tran',
        },
        {
            id: 'matrix', cat: 'polygraphic', icon: 'fa-table-cells', color: 'stone',
            name: { vi: 'Mã ma trận', en: 'Matrix cipher', ru: 'Матричный шифр' },
            tag: { vi: 'Ma trận $3 \\times 3$', en: '$3 \\times 3$ matrix', ru: 'Матрица $3 \\times 3$' },
            desc: {
                vi: 'Nhân khối 3 chữ với ma trận khoá, bản mã là dãy số',
                en: 'Multiply 3-letter blocks by a key matrix; the ciphertext is numbers',
                ru: 'Умножение блоков из 3 букв на ключевую матрицу, шифртекст — числа',
            },
            keywords: 'matrix матричный шифр матрица ma tran',
        },

        // ---------- Hoán vị ----------
        {
            id: 'scytale', cat: 'transposition', icon: 'fa-scroll', color: 'amber',
            name: { vi: 'Mã Scytale', en: 'Scytale cipher', ru: 'Шифр Скитала' },
            tag: { vi: 'Quấn gậy', en: 'Rod', ru: 'Жезл' },
            desc: {
                vi: 'Viết theo hàng quanh cây gậy, đọc theo cột',
                en: 'Write in rows around a rod, read down the columns',
                ru: 'Запись по строкам вокруг жезла, чтение по столбцам',
            },
            keywords: 'scytale скитала rod gay',
        },
        {
            id: 'rail-fence', cat: 'transposition', icon: 'fa-wave-square', color: 'red',
            name: { vi: 'Mã hàng rào (Rail Fence)', en: 'Rail fence cipher', ru: 'Шифр «Железнодорожная изгородь»' },
            tag: { vi: 'Zigzag', en: 'Zigzag', ru: 'Зигзаг' },
            desc: {
                vi: 'Viết theo đường zigzag trên n hàng rào, đọc từng hàng',
                en: 'Write in a zigzag over n rails, read rail by rail',
                ru: 'Запись зигзагом по n строкам, чтение построчно',
            },
            keywords: 'rail fence изгородь zigzag зигзаг hang rao',
        },
        {
            id: 'columnar', cat: 'transposition', icon: 'fa-table-columns', color: 'slate',
            name: { vi: 'Mã hoán vị cột', en: 'Columnar transposition cipher', ru: 'Шифр вертикальной перестановки' },
            tag: { vi: 'Theo khoá', en: 'Keyed', ru: 'По ключу' },
            desc: {
                vi: 'Viết theo hàng dưới từ khoá, đọc cột theo thứ tự chữ cái của khoá',
                en: 'Write rows under a keyword, read columns in key order',
                ru: 'Запись по строкам под ключом, чтение столбцов в порядке букв ключа',
            },
            keywords: 'columnar transposition перестановка вертикальная hoan vi cot',
        },
        {
            id: 'route', cat: 'transposition', icon: 'fa-route', color: 'zinc',
            name: { vi: 'Mã hoán vị theo tuyến', en: 'Route cipher', ru: 'Шифр маршрутной перестановки' },
            tag: { vi: 'Đường rắn', en: 'Snake route', ru: 'Змейкой' },
            desc: {
                vi: 'Ghi theo hàng kiểu rắn, đọc theo cột từ góc trên bên phải',
                en: 'Write rows in a snake, read columns from the top-right corner',
                ru: 'Запись строк змейкой, чтение столбцов с правого верхнего угла',
            },
            keywords: 'route маршрутная перестановка змейка tuyen ran',
        },
        {
            id: 'cardano', cat: 'transposition', icon: 'fa-border-all', color: 'violet',
            name: { vi: 'Lưới Cardano (vuông)', en: 'Cardan grille (square)', ru: 'Решётка Кардано (квадратная)' },
            tag: { vi: 'Xoay lưới', en: 'Rotating', ru: 'Поворот' },
            desc: {
                vi: 'Lưới khoét xoay 4 vị trí',
                en: 'A perforated grille rotated through 4 positions',
                ru: 'Трафарет с прорезями, 4 поворота',
            },
            keywords: 'cardano cardan кардано решетка grille',
        },
        {
            id: 'cardano-rect', cat: 'transposition', icon: 'fa-table-cells-large', color: 'emerald',
            name: { vi: 'Lưới Cardano (chữ nhật)', en: 'Cardan grille (rectangular)', ru: 'Решётка Кардано (прямоугольная)' },
            tag: { vi: 'Chữ nhật', en: 'Rectangle', ru: 'Прямоугольник' },
            desc: {
                vi: 'Lưới chữ nhật $4 \\times 6$, $6 \\times 8$, $6 \\times 10$ — 4 phép biến đổi',
                en: 'Rectangular grids $4 \\times 6$, $6 \\times 8$, $6 \\times 10$ — 4 transformations',
                ru: 'Прямоугольные решётки $4 \\times 6$, $6 \\times 8$, $6 \\times 10$ — 4 преобразования',
            },
            keywords: 'cardano cardan кардано решетка grille rectangle прямоугольник',
        },

        // ---------- Gamma ----------
        {
            id: 'gamma', cat: 'gamma', icon: 'fa-wave-square', color: 'yellow',
            name: { vi: 'Mã dòng LCG (gamma)', en: 'LCG stream cipher (gamma)', ru: 'Шифр гаммирования (ЛКГ)' },
            tag: { vi: '$T_i = aT_{i-1} + c$', en: '$T_i = aT_{i-1} + c$', ru: '$T_i = aT_{i-1} + c$' },
            desc: {
                vi: 'Cộng gamma sinh bởi bộ sinh đồng dư tuyến tính $\\pmod{32}$',
                en: 'Add a keystream from a linear congruential generator $\\pmod{32}$',
                ru: 'Наложение гаммы линейного конгруэнтного генератора $\\pmod{32}$',
            },
            keywords: 'gamma гаммирование одноразовый блокнот shannon шеннон lcg vernam вернам',
        },
    ];

    // Đường dẫn tương đối theo vị trí trang hiện tại
    function basePrefix() {
        return window.location.pathname.includes('/pages/') ? '../' : '';
    }

    function urlOf(c) {
        return basePrefix() + 'pages/' + c.id + '.html';
    }

    function byId(id) {
        return CIPHERS.find(c => c.id === id);
    }

    window.GrassCiphers = { CIPHERS, CATEGORIES, urlOf, byId, basePrefix };
})();
