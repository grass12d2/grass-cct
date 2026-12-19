// ==================== TRANG THÔNG TIN — từ điển riêng ====================
I18N.add({
    vi: {
        'about.title': 'Thông tin',
        'about.name': 'Lường Văn Đức',
        'about.role': 'Sinh viên yêu thích mật mã học cổ điển.',
        'about.bio': 'Grass CCT là bộ công cụ mã hoá &amp; giải mã các thuật toán cổ điển (Caesar, Atbash, Polybius, Vigenère, Hill, Cardano, …) cho văn bản tiếng Nga, kèm bảng chi tiết và hoạt ảnh trực quan giúp việc học trở nên dễ hiểu hơn.',
        'about.contact': 'Liên hệ',
        'about.repo': 'Mã nguồn mở của bộ công cụ mã hoá cổ điển này.',
        'about.avatar': 'Ảnh đại diện của Lường Văn Đức',
    },
    en: {
        'about.title': 'About',
        'about.name': 'Luong Van Duc',
        'about.role': 'A student who loves classical cryptography.',
        'about.bio': 'Grass CCT is a toolkit for encrypting &amp; decrypting Russian text with classical ciphers (Caesar, Atbash, Polybius, Vigenère, Hill, Cardan grille, …), with step-by-step tables and animations that make them easier to learn.',
        'about.contact': 'Contact',
        'about.repo': 'Source code of this classical cryptography toolkit.',
        'about.avatar': 'Avatar of Luong Van Duc',
    },
    ru: {
        'about.title': 'О проекте',
        'about.name': 'Лыонг Ван Дык',
        'about.role': 'Студент, увлекающийся классической криптографией.',
        'about.bio': 'Grass CCT — набор инструментов для зашифрования и расшифрования русского текста классическими шифрами (Цезарь, Атбаш, Полибий, Виженер, Хилл, решётка Кардано, …) с пошаговыми таблицами и анимацией, которые помогают в изучении.',
        'about.contact': 'Контакты',
        'about.repo': 'Исходный код этого набора классических шифров.',
        'about.avatar': 'Аватар Лыонг Ван Дыка',
    },
});

function setAboutTitle() { document.title = I18N.t('about.title') + ' – Grass CCT'; }
document.addEventListener('langchange', setAboutTitle);
setAboutTitle();
