// ==================== I18N — Việt / English / Русский ====================
// Cách dùng:
//   HTML tĩnh:  <span data-i18n="nav.home"></span>
//               <p data-i18n-html="about.bio"></p>              (cho phép thẻ HTML)
//               <input data-i18n-attr="placeholder:io.placeholder;title:nav.search">
//   JS:         I18N.t('msg.copied'), I18N.t('msg.invalidChar', { c: 'Q' })
//   Đổi ngôn ngữ: I18N.setLang('en') → phát sự kiện 'langchange' trên document.
//   Thêm từ điển riêng cho từng trang: I18N.add({ vi: {...}, en: {...}, ru: {...} })
(function () {
    'use strict';

    const LANGS = ['vi', 'en', 'ru'];
    const LANG_META = {
        vi: { label: 'Tiếng Việt', short: 'VI' },
        en: { label: 'English', short: 'EN' },
        ru: { label: 'Русский', short: 'RU' },
    };

    const dict = { vi: {}, en: {}, ru: {} };

    function detectLang() {
        try {
            const saved = localStorage.getItem('lang');
            if (LANGS.includes(saved)) return saved;
        } catch (e) { }
        const nav = (navigator.language || 'vi').slice(0, 2).toLowerCase();
        return LANGS.includes(nav) ? nav : 'vi';
    }

    let current = detectLang();
    document.documentElement.lang = current;

    function add(pack) {
        for (const l of LANGS) {
            if (pack[l]) Object.assign(dict[l], pack[l]);
        }
    }

    // Tra từ: ngôn ngữ hiện tại → tiếng Việt → chính key
    function t(key, vars) {
        let s = dict[current][key];
        if (s === undefined) s = dict.vi[key];
        if (s === undefined) s = dict.en[key];
        if (s === undefined) return key;
        if (vars) {
            s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
        }
        return s;
    }

    // Chọn theo ngôn ngữ từ object { vi, en, ru }
    function pick(obj) {
        if (obj == null) return '';
        if (typeof obj === 'string') return obj;
        return obj[current] ?? obj.vi ?? obj.en ?? '';
    }

    function apply(root) {
        root = root || document;
        root.querySelectorAll('[data-i18n]').forEach(el => {
            el.textContent = t(el.getAttribute('data-i18n'));
        });
        root.querySelectorAll('[data-i18n-html]').forEach(el => {
            const html = t(el.getAttribute('data-i18n-html'));
            el.innerHTML = window.I18N && I18N.htmlFilter ? I18N.htmlFilter(html) : html; // math.js: dựng công thức $…$
        });
        root.querySelectorAll('[data-i18n-attr]').forEach(el => {
            el.getAttribute('data-i18n-attr').split(';').forEach(pair => {
                const [attr, key] = pair.split(':').map(s => s && s.trim());
                if (attr && key) el.setAttribute(attr, t(key));
            });
        });
        document.documentElement.classList.remove('i18n-pending');
    }

    function setLang(lang) {
        if (!LANGS.includes(lang) || lang === current) return;
        current = lang;
        try { localStorage.setItem('lang', lang); } catch (e) { }
        document.documentElement.lang = lang;
        apply(document);
        document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
    }

    // ==================== TỪ ĐIỂN DÙNG CHUNG ====================
    add({
        vi: {
            'brand.full': 'Classical Cryptography Tools',
            'brand.tagline': 'Mã hoá cổ điển cho tiếng Nga',

            'nav.home': 'Trang chủ',
            'nav.algorithms': 'Thuật toán',
            'nav.conventions': 'Quy ước',
            'nav.about': 'Thông tin',
            'nav.menu': 'Mở menu',
            'nav.search': 'Tìm kiếm',
            'nav.searchHint': 'Tìm thuật toán...',
            'nav.searchPlaceholder': 'Tìm thuật toán mã hoá…',
            'nav.theme': 'Đổi giao diện sáng/tối',
            'nav.language': 'Ngôn ngữ',
            'nav.close': 'Đóng menu',
            'nav.general': 'Chung',
            'nav.collapse': 'Thu gọn / mở rộng thanh bên',

            'search.move': 'Di chuyển',
            'search.open': 'Mở',
            'search.none': 'Không tìm thấy kết quả cho "{q}"',
            'search.try': 'Thử: "caesar", "vigenere", "hill", ...',
            'search.count': '{n} kết quả',
            'search.clear': 'Xoá',

            'conv.yo': 'Ё tự động chuyển thành Е',
            'conv.groups': 'Kết quả chia cụm 5 ký tự',
            'conv.letters': 'Chỉ chấp nhận chữ cái А–Я',
            'conv.spaces': 'Dấu cách được bỏ qua',
            'conv.yoShort': 'Ё → Е',
            'conv.groupsShort': 'Cụm 5 ký tự',
            'conv.lettersShort': 'Chỉ А–Я và dấu cách',

            'cat.all': 'Tất cả',
            'cat.mono': 'Thay thế đơn bảng',
            'cat.poly': 'Thay thế đa bảng',
            'cat.polygraphic': 'Thay thế theo khối',
            'cat.transposition': 'Hoán vị',
            'cat.gamma': 'Mã dòng (gamma)',

            'mode.encrypt': 'Mã hoá',
            'mode.decrypt': 'Giải mã',
            'mode.label': 'Chế độ',

            'io.plain': 'Văn bản gốc',
            'io.cipher': 'Văn bản mã hoá',
            'io.paste': 'Dán',
            'io.copy': 'Sao chép',
            'io.clear': 'Xoá',
            'io.swap': 'Đảo',
            'io.swapTitle': 'Đưa kết quả lên ô nhập và đổi chế độ',
            'io.phPlain': 'Nhập văn bản tiếng Nga (ví dụ: ПРИВЕТ)',
            'io.phCipher': 'Nhập văn bản đã mã hoá',
            'io.phResult': 'Kết quả sẽ hiển thị ở đây',
            'io.count': '{n} chữ cái',

            'msg.copied': 'Sao chép thành công!',
            'msg.nothingToCopy': 'Không có nội dung để sao chép!',
            'msg.copyFail': 'Không thể sao chép! Vui lòng thử lại.',
            'msg.pasted': 'Đã dán văn bản từ bảng nhớ tạm!',
            'msg.clipboardEmpty': 'Bảng nhớ tạm trống!',
            'msg.pasteManual': 'Vui lòng dán thủ công bằng Ctrl+V (hoặc Cmd+V)',
            'msg.noPasteData': 'Không có dữ liệu để dán!',
            'msg.cleared': 'Đã xoá nội dung!',
            'msg.noTextarea': 'Không tìm thấy ô nhập văn bản!',
            'msg.invalidChar': 'Ký tự "{c}" không hợp lệ! Chỉ chấp nhận chữ cái А–Я và dấu cách',
            'msg.invalidKey': 'Ký tự không hợp lệ trong khoá: {c}. Chỉ chấp nhận chữ cái А–Я',
            'msg.invalidKeyDigits': 'Ký tự không hợp lệ trong khoá: {c}. Chỉ chấp nhận chữ số 0–9',
            'msg.close': 'Đóng',
            'msg.normalized': 'Giá trị đã được chuẩn hoá thành {v}',

            'rules.title': 'Quy tắc',
            'rules.example': 'Ví dụ',
            'math.formulas': 'Công thức',
            'math.vars': 'Ký hiệu',
            'math.cond': 'Điều kiện',
            'math.idxNote': 'Mỗi chữ cái được thay bằng chỉ số của nó: А = 0, Б = 1, …, Я = 31 (bảng 32 chữ, Ё viết thành Е).',
            'sym.P': 'chỉ số của chữ cái thứ $i$ trong bản rõ',
            'sym.C': 'chỉ số của chữ cái thứ $i$ trong bản mã',
            'sym.i': 'vị trí của chữ cái trong văn bản, đếm từ 0',
            'sym.K': 'chỉ số của chữ cái thứ $j$ trong khoá, $j$ đếm từ 0',
            'sym.m': 'độ dài khoá; khoá được lặp lại theo chu kỳ',
            'sym.x': 'chỉ số của chữ cái (А = 0, …, Я = 31)',
            'sym.L': 'số chữ cái của văn bản',
            'sym.G': 'chỉ số của chữ cái thứ $i$ trong gamma (dãy khoá)',
            'sym.mod': 'phần dư khi chia $a$ cho 32, luôn nằm trong $0 \\dots 31$',

            'detail.title': 'Chi tiết từng bước',
            'detail.h': 'Ngang',
            'detail.v': 'Dọc',
            'detail.toV': 'Xem dọc',
            'detail.toH': 'Xem ngang',
            'detail.pos': 'Vị trí',
            'detail.empty': 'Nhập văn bản để xem chi tiết từng ký tự',
            'detail.note0': 'Số nhỏ là chỉ số trong bảng chữ cái (А=0, Б=1, …, Я=31)',
            'detail.truncated': 'Chỉ hiển thị {n} bước đầu tiên',

            'row.plain': 'Gốc',
            'row.cipher': 'Mã',
            'row.key': 'Khoá',
            'row.shift': 'Shift',
            'row.gamma': 'Gamma',
            'row.coords': 'Toạ độ',

            'param.key': 'Khoá',
            'param.shift': 'Shift',
            'param.keyLen': '{n} ký tự',

            'ref.title': 'Bảng tham chiếu',
            'ref.tabula': 'Bảng dịch chuyển',
            'ref.tabulaNote': 'Mỗi hàng ứng với một bước; ô tô màu là ký tự kết quả',

            'home.title': 'Chọn phương pháp mã hoá',
            'home.subtitle': 'Mã hoá và giải mã văn bản tiếng Nga bằng các thuật toán cổ điển, kèm bảng chi tiết từng bước',
            'nav.try': 'Thử tất cả',
            'try.title': 'Thử một câu với mọi thuật toán',
            'try.subtitle': 'Gõ một câu để xem kết quả của cả {n} thuật toán. Bấm vào một dòng để đổi khoá và xem bảng từng bước.',
            'try.inputLabel': 'Văn bản thử',
            'try.sample': 'ПРИВЕТ МИР',
            'try.note': 'Ё được đổi thành Е, chỉ giữ chữ А–Я. Kết quả chia cụm 5 ký tự, dùng khoá mặc định của từng thuật toán.',
            'try.grille': 'Lưới',
            'try.random': 'ngẫu nhiên',
            'try.capacity': 'tối đa {n} chữ cái',
            'try.empty': 'Nhập ít nhất một chữ cái tiếng Nga.',
            'try.reset': 'Câu mẫu',
            'home.open': 'Sử dụng',
            'home.count': '{n} thuật toán',

            'footer.made': 'Được làm',
            'footer.by': 'bởi Grass',
            'footer.rights': 'Bảo lưu mọi quyền.',

            'common.loading': 'Đang tải…',
        },

        en: {
            'brand.full': 'Classical Cryptography Tools',
            'brand.tagline': 'Classical ciphers for Russian text',

            'nav.home': 'Home',
            'nav.algorithms': 'Algorithms',
            'nav.conventions': 'Conventions',
            'nav.about': 'About',
            'nav.menu': 'Open menu',
            'nav.search': 'Search',
            'nav.searchHint': 'Search algorithms...',
            'nav.searchPlaceholder': 'Search ciphers…',
            'nav.theme': 'Toggle light/dark theme',
            'nav.language': 'Language',
            'nav.close': 'Close menu',
            'nav.general': 'General',
            'nav.collapse': 'Collapse / expand sidebar',

            'search.move': 'Navigate',
            'search.open': 'Open',
            'search.none': 'No results for "{q}"',
            'search.try': 'Try: "caesar", "vigenere", "hill", ...',
            'search.count': '{n} results',
            'search.clear': 'Clear',

            'conv.yo': 'Ё is converted to Е automatically',
            'conv.groups': 'Output is split into groups of 5',
            'conv.letters': 'Only letters А–Я are accepted',
            'conv.spaces': 'Spaces are ignored',
            'conv.yoShort': 'Ё → Е',
            'conv.groupsShort': 'Groups of 5',
            'conv.lettersShort': 'Only А–Я and spaces',

            'cat.all': 'All',
            'cat.mono': 'Monoalphabetic',
            'cat.poly': 'Polyalphabetic',
            'cat.polygraphic': 'Polygraphic',
            'cat.transposition': 'Transposition',
            'cat.gamma': 'Stream ciphers (gamma)',

            'mode.encrypt': 'Encrypt',
            'mode.decrypt': 'Decrypt',
            'mode.label': 'Mode',

            'io.plain': 'Plaintext',
            'io.cipher': 'Ciphertext',
            'io.paste': 'Paste',
            'io.copy': 'Copy',
            'io.clear': 'Clear',
            'io.swap': 'Swap',
            'io.swapTitle': 'Move the result into the input and switch mode',
            'io.phPlain': 'Enter Russian text (e.g. ПРИВЕТ)',
            'io.phCipher': 'Enter the ciphertext',
            'io.phResult': 'The result will appear here',
            'io.count': '{n} letters',

            'msg.copied': 'Copied!',
            'msg.nothingToCopy': 'Nothing to copy!',
            'msg.copyFail': 'Could not copy. Please try again.',
            'msg.pasted': 'Pasted from clipboard!',
            'msg.clipboardEmpty': 'Clipboard is empty!',
            'msg.pasteManual': 'Please paste manually with Ctrl+V (or Cmd+V)',
            'msg.noPasteData': 'Nothing to paste!',
            'msg.cleared': 'Cleared!',
            'msg.noTextarea': 'Input field not found!',
            'msg.invalidChar': 'Invalid character "{c}"! Only letters А–Я and spaces are accepted',
            'msg.invalidKey': 'Invalid key characters: {c}. Only letters А–Я are accepted',
            'msg.invalidKeyDigits': 'Invalid key characters: {c}. Only digits 0–9 are accepted',
            'msg.close': 'Close',
            'msg.normalized': 'Value normalized to {v}',

            'rules.title': 'Rules',
            'rules.example': 'Example',
            'math.formulas': 'Formulas',
            'math.vars': 'Notation',
            'math.cond': 'Condition',
            'math.idxNote': 'Each letter is replaced by its index: А = 0, Б = 1, …, Я = 31 (32-letter alphabet, Ё written as Е).',
            'sym.P': 'index of the $i$-th plaintext letter',
            'sym.C': 'index of the $i$-th ciphertext letter',
            'sym.i': 'position of the letter in the text, counted from 0',
            'sym.K': 'index of the $j$-th key letter, $j$ counted from 0',
            'sym.m': 'key length; the key repeats periodically',
            'sym.x': 'index of a letter (А = 0, …, Я = 31)',
            'sym.L': 'number of letters in the text',
            'sym.G': 'index of the $i$-th gamma (keystream) letter',
            'sym.mod': 'remainder of $a$ divided by 32, always in $0 \\dots 31$',

            'detail.title': 'Step-by-step details',
            'detail.h': 'Horizontal',
            'detail.v': 'Vertical',
            'detail.toV': 'Vertical view',
            'detail.toH': 'Horizontal view',
            'detail.pos': 'Pos.',
            'detail.empty': 'Enter some text to see each character in detail',
            'detail.note0': 'Small numbers are alphabet indices (А=0, Б=1, …, Я=31)',
            'detail.truncated': 'Only the first {n} steps are shown',

            'row.plain': 'Plain',
            'row.cipher': 'Cipher',
            'row.key': 'Key',
            'row.shift': 'Shift',
            'row.gamma': 'Gamma',
            'row.coords': 'Coords',

            'param.key': 'Key',
            'param.shift': 'Shift',
            'param.keyLen': '{n} chars',

            'ref.title': 'Reference table',
            'ref.tabula': 'Shift table',
            'ref.tabulaNote': 'Each row is one step; the highlighted cell is the resulting letter',

            'home.title': 'Choose a cipher',
            'home.subtitle': 'Encrypt and decrypt Russian text with classical ciphers, with step-by-step tables',
            'nav.try': 'Try them all',
            'try.title': 'Try one phrase with every cipher',
            'try.subtitle': 'Type a phrase to see what each of the {n} ciphers makes of it. Click a row to change the key and follow every step.',
            'try.inputLabel': 'Sample text',
            'try.sample': 'ПРИВЕТ МИР',
            'try.note': 'Ё becomes Е and only А–Я are kept. Output comes in groups of 5, using each cipher’s default key.',
            'try.grille': 'Grille',
            'try.random': 'random',
            'try.capacity': 'up to {n} letters',
            'try.empty': 'Type at least one Russian letter.',
            'try.reset': 'Sample',
            'home.open': 'Open',
            'home.count': '{n} ciphers',

            'footer.made': 'Made with',
            'footer.by': 'by Grass',
            'footer.rights': 'All rights reserved.',

            'common.loading': 'Loading…',
        },

        ru: {
            'brand.full': 'Classical Cryptography Tools',
            'brand.tagline': 'Классические шифры для русского текста',

            'nav.home': 'Главная',
            'nav.algorithms': 'Алгоритмы',
            'nav.conventions': 'Соглашения',
            'nav.about': 'О проекте',
            'nav.menu': 'Открыть меню',
            'nav.search': 'Поиск',
            'nav.searchHint': 'Поиск алгоритма...',
            'nav.searchPlaceholder': 'Найти шифр…',
            'nav.theme': 'Светлая/тёмная тема',
            'nav.language': 'Язык',
            'nav.close': 'Закрыть меню',
            'nav.general': 'Общее',
            'nav.collapse': 'Свернуть / развернуть панель',

            'search.move': 'Перемещение',
            'search.open': 'Открыть',
            'search.none': 'Ничего не найдено по запросу «{q}»',
            'search.try': 'Попробуйте: «цезарь», «виженер», «хилл», ...',
            'search.count': 'Найдено: {n}',
            'search.clear': 'Очистить',

            'conv.yo': 'Ё автоматически заменяется на Е',
            'conv.groups': 'Результат делится на группы по 5 символов',
            'conv.letters': 'Допускаются только буквы А–Я',
            'conv.spaces': 'Пробелы игнорируются',
            'conv.yoShort': 'Ё → Е',
            'conv.groupsShort': 'Группы по 5',
            'conv.lettersShort': 'Только А–Я и пробел',

            'cat.all': 'Все',
            'cat.mono': 'Моноалфавитная замена',
            'cat.poly': 'Полиалфавитная замена',
            'cat.polygraphic': 'Блочная замена',
            'cat.transposition': 'Перестановка',
            'cat.gamma': 'Гаммирование',

            'mode.encrypt': 'Зашифровать',
            'mode.decrypt': 'Расшифровать',
            'mode.label': 'Режим',

            'io.plain': 'Открытый текст',
            'io.cipher': 'Шифртекст',
            'io.paste': 'Вставить',
            'io.copy': 'Копировать',
            'io.clear': 'Очистить',
            'io.swap': 'Обменять',
            'io.swapTitle': 'Перенести результат в поле ввода и сменить режим',
            'io.phPlain': 'Введите русский текст (например: ПРИВЕТ)',
            'io.phCipher': 'Введите шифртекст',
            'io.phResult': 'Здесь появится результат',
            'io.count': 'Букв: {n}',

            'msg.copied': 'Скопировано!',
            'msg.nothingToCopy': 'Нечего копировать!',
            'msg.copyFail': 'Не удалось скопировать. Попробуйте ещё раз.',
            'msg.pasted': 'Текст вставлен из буфера обмена!',
            'msg.clipboardEmpty': 'Буфер обмена пуст!',
            'msg.pasteManual': 'Вставьте вручную с помощью Ctrl+V (или Cmd+V)',
            'msg.noPasteData': 'Нет данных для вставки!',
            'msg.cleared': 'Очищено!',
            'msg.noTextarea': 'Поле ввода не найдено!',
            'msg.invalidChar': 'Недопустимый символ «{c}»! Допускаются только буквы А–Я и пробел',
            'msg.invalidKey': 'Недопустимые символы в ключе: {c}. Допускаются только буквы А–Я',
            'msg.invalidKeyDigits': 'Недопустимые символы в ключе: {c}. Допускаются только цифры 0–9',
            'msg.close': 'Закрыть',
            'msg.normalized': 'Значение приведено к {v}',

            'rules.title': 'Правила',
            'rules.example': 'Пример',
            'math.formulas': 'Формулы',
            'math.vars': 'Обозначения',
            'math.cond': 'Условие',
            'math.idxNote': 'Каждая буква заменяется своим номером: А = 0, Б = 1, …, Я = 31 (алфавит из 32 букв, Ё записывается как Е).',
            'sym.P': 'номер $i$-й буквы открытого текста',
            'sym.C': 'номер $i$-й буквы шифртекста',
            'sym.i': 'позиция буквы в тексте, считая с 0',
            'sym.K': 'номер $j$-й буквы ключа, $j$ считается с 0',
            'sym.m': 'длина ключа; ключ повторяется периодически',
            'sym.x': 'номер буквы (А = 0, …, Я = 31)',
            'sym.L': 'число букв в тексте',
            'sym.G': 'номер $i$-й буквы гаммы',
            'sym.mod': 'остаток от деления $a$ на 32, всегда от $0$ до $31$',

            'detail.title': 'Пошаговая таблица',
            'detail.h': 'По горизонтали',
            'detail.v': 'По вертикали',
            'detail.toV': 'Вертикально',
            'detail.toH': 'Горизонтально',
            'detail.pos': '№',
            'detail.empty': 'Введите текст, чтобы увидеть преобразование каждой буквы',
            'detail.note0': 'Маленькие числа — индекс буквы в алфавите (А=0, Б=1, …, Я=31)',
            'detail.truncated': 'Показаны только первые {n} шагов',

            'row.plain': 'Откр.',
            'row.cipher': 'Шифр',
            'row.key': 'Ключ',
            'row.shift': 'Сдвиг',
            'row.gamma': 'Гамма',
            'row.coords': 'Коорд.',

            'param.key': 'Ключ',
            'param.shift': 'Сдвиг',
            'param.keyLen': 'символов: {n}',

            'ref.title': 'Справочная таблица',
            'ref.tabula': 'Таблица сдвигов',
            'ref.tabulaNote': 'Каждая строка — один шаг; выделенная ячейка — полученная буква',

            'home.title': 'Выберите шифр',
            'home.subtitle': 'Шифрование и расшифрование русского текста классическими шифрами с пошаговыми таблицами',
            'nav.try': 'Проверить все',
            'try.title': 'Одна фраза — все шифры',
            'try.subtitle': 'Введите фразу и посмотрите результат всех шифров ({n}). Нажмите на строку, чтобы сменить ключ и пройти каждый шаг.',
            'try.inputLabel': 'Пробный текст',
            'try.sample': 'ПРИВЕТ МИР',
            'try.note': 'Ё заменяется на Е, остаются только буквы А–Я. Результат выводится группами по 5, с ключом по умолчанию для каждого шифра.',
            'try.grille': 'Решётка',
            'try.random': 'случайная',
            'try.capacity': 'до {n} букв',
            'try.empty': 'Введите хотя бы одну русскую букву.',
            'try.reset': 'Пример',
            'home.open': 'Открыть',
            'home.count': 'Шифров: {n}',

            'footer.made': 'Сделано с',
            'footer.by': '— Grass',
            'footer.rights': 'Все права защищены.',

            'common.loading': 'Загрузка…',
        },
    });

    window.I18N = {
        LANGS,
        LANG_META,
        add,
        t,
        pick,
        apply,
        setLang,
        get lang() { return current; },
    };

    // Dịch các phần tử tĩnh khi DOM sẵn sàng
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => apply(document));
    } else {
        apply(document);
    }
})();
