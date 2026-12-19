#!/usr/bin/env python3
"""Sinh trang HTML cho mọi thuật toán (pages/<id>.html) và gắn phiên bản tài nguyên.
Chạy: python3 tools/make-pages.py"""
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent

KIT_PAGES = {
    'caesar': 'Caesar cipher',
    'atbash': 'Atbash cipher',
    'affine': 'Affine cipher',
    'polybius': 'Polybius square',
    'trithemius': 'Trithemius cipher',
    'bellaso': 'Bellaso cipher',
    'gronsfeld': 'Gronsfeld cipher',
    'beaufort': 'Beaufort cipher',
    'vigenere-autokey': 'Vigenère autokey cipher (plaintext)',
    'vigenere-ctkey': 'Vigenère autokey cipher (ciphertext)',
    'hill': 'Hill cipher',
    'scytale': 'Scytale cipher',
    'rail-fence': 'Rail fence cipher',
    'columnar': 'Columnar transposition cipher',
    'matrix': 'Matrix cipher',
    'route': 'Route cipher',
    'gamma': 'LCG stream cipher (gamma)',
}

HEAD = '''<!DOCTYPE html>
<html lang="vi" class="i18n-pending">

<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <title>{title} – Grass CCT</title>
    <script>
        // Áp dụng theme + ngôn ngữ trước khi vẽ để tránh nháy
        (function () {{
            var d = document.documentElement;
            try {{
                var s = localStorage.getItem('theme');
                if (s === 'dark' || (!s && window.matchMedia('(prefers-color-scheme: dark)').matches)) d.classList.add('dark');
                var l = localStorage.getItem('lang');
                if (l) d.lang = l;
                if (localStorage.getItem('sidebar') === 'collapsed') d.classList.add('sidebar-collapsed');
            }} catch (e) {{ }}
            setTimeout(function () {{ d.classList.remove('i18n-pending'); }}, 1500);
        }})();
    </script>
    <link rel="icon" type="image/svg+xml" href="{base}favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600;700&display=swap" />
    <link rel="stylesheet" href="{base}css/output.css" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />
</head>
'''

# KaTeX + js/math.js nạp trên mọi trang: mọi công thức ($…$) đều được dựng bằng KaTeX
SCRIPTS = '''    <script src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
    <script src="{base}js/i18n.js"></script>
    <script src="{base}js/main.js"></script>
    <script src="{base}js/math.js"></script>
    <script src="{base}js/ciphers.js"></script>
    <script src="{base}js/layout.js"></script>
'''


# Màu icon của từng thuật toán (lấy từ js/ciphers.js) → <html data-accent="…">: màu chủ đạo của trang
def accent_of(cid):
    import re
    src = (ROOT / 'js' / 'ciphers.js').read_text(encoding='utf-8')
    m = re.search(r"id: '" + re.escape(cid) + r"',[^\n]*?color: '(\w+)'", src)
    return m.group(1) if m else None


def with_accent(html, cid):
    color = accent_of(cid)
    if not color:
        return html
    return html.replace('<html lang="vi" class="i18n-pending">', f'<html lang="vi" class="i18n-pending" data-accent="{color}">', 1)


def kit_page(cid, title):
    return (with_accent(HEAD.format(title=title, base='../'), cid) +
            '\n<body>\n    <main id="app" class="page"></main>\n\n' +
            SCRIPTS.format(base='../') +
            '    <script src="../js/cipher-kit.js"></script>\n'
            f'    <script src="../js/{cid}.js"></script>\n'
            '</body>\n\n</html>\n')




# ==================== TRANG RIÊNG (Playfair, Cardano) ====================
# Giữ khối <style> riêng của trang (lưới, hoạt ảnh), dựng lại phần thân theo style chung.

def rules_block(cid):
    return f'''        <details class="rules">
            <summary><i class="fas fa-circle-info"></i><span data-i18n="rules.title"></span><i class="fas fa-chevron-down rules-chevron"></i></summary>
            <div class="rules-body" data-rules="{cid}"></div>
        </details>
'''


MODE_SEG = '''                <div class="seg self-start" role="group" data-i18n-attr="aria-label:mode.label">
                    <button type="button" id="mode-encrypt" aria-pressed="true"><i class="fas fa-lock text-xs"></i><span data-i18n="mode.encrypt"></span></button>
                    <button type="button" id="mode-decrypt" aria-pressed="false"><i class="fas fa-lock-open text-xs"></i><span data-i18n="mode.decrypt"></span></button>
                </div>
'''


def io_block(in_id, out_id):
    btn = lambda bid, cls, icon, key: (f'<button type="button" id="{bid}" class="btn {cls} btn-sm" data-i18n-attr="title:{key}">'
                                      f'<i class="fas {icon}"></i><span class="btn-label" data-i18n="{key}"></span></button>')
    return f'''            <div class="io-grid">
                <div>
                    <div class="io-head">
                        <label for="{in_id}" id="input-label" class="io-label" data-i18n="io.plain"></label>
                        <div class="io-actions">
                            {btn('paste-btn', 'btn-ghost', 'fa-paste', 'io.paste')}
                            {btn('copy-input-btn', 'btn-ghost', 'fa-copy', 'io.copy')}
                            {btn('clear-btn', 'btn-danger', 'fa-trash-can', 'io.clear')}
                        </div>
                    </div>
                    <textarea id="{in_id}" class="input-area" spellcheck="false" autocorrect="off" autocapitalize="characters" autocomplete="off"></textarea>
                </div>
                <div>
                    <div class="io-head">
                        <label for="{out_id}" id="output-label" class="io-label" data-i18n="io.cipher"></label>
                        <div class="io-actions">
                            {btn('copy-output-btn', 'btn-primary', 'fa-copy', 'io.copy')}
                        </div>
                    </div>
                    <textarea id="{out_id}" class="input-area" readonly spellcheck="false" data-i18n-attr="placeholder:io.phResult"></textarea>
                </div>
            </div>
'''


def panel_head(icon, title_key, extra='', sub_key=None):
    sub = f' <span class="panel-sub" data-i18n-html="{sub_key}"></span>' if sub_key else ''
    return f'''            <div class="panel-head">
                <h2 class="panel-title"><i class="fas {icon}"></i><span data-i18n-html="{title_key}"></span>{sub}</h2>
                {extra}
            </div>
'''


def custom_editor(help_key):
    b = lambda bid, cls, icon, key: f'<button id="{bid}" type="button" class="btn {cls} btn-sm"><i class="fas {icon}"></i><span data-i18n="{key}"></span></button>'
    return f'''                <div id="custom-editor" class="hidden mt-6 rounded-2xl border-2 border-dashed border-line-strong p-4">
                    <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
                        <h3 class="panel-title !text-base"><i class="fas fa-pen-ruler"></i><span data-i18n="tpl.editor"></span></h3>
                        <div class="flex flex-wrap items-center gap-2">
                            {b('custom-random', 'btn-soft', 'fa-dice', 'tpl.random')}
                            {b('custom-clear', 'btn-soft', 'fa-eraser', 'tpl.clearAll')}
                            {b('custom-apply', 'btn-primary', 'fa-check', 'tpl.apply')}
                            {b('custom-cancel', 'btn-danger', 'fa-times', 'tpl.cancel')}
                        </div>
                    </div>
                    <p class="text-sm text-muted mb-3">
                        <span data-i18n-html="{help_key}"></span>
                        <span class="whitespace-nowrap"><span data-i18n="tpl.required"></span>: <strong id="custom-required" class="text-brand-ink">9</strong></span>
                        · <span class="whitespace-nowrap"><span data-i18n="tpl.selected"></span>: <strong id="custom-count" class="text-brand-ink">0</strong></span>
                    </p>
                    <div id="custom-grid" class="scroll-x"></div>
                </div>
'''


def anim_steps(rect=False):
    angles = ['0°', '90°', '180°', '270°']
    out = '                <div id="anim-progress" class="flex items-center justify-between gap-2 mb-5">\n'
    for i in range(4):
        ang = '<span class="anim-step-angle" data-pos-label>—</span>' if rect else f'<span class="anim-step-angle">{angles[i]}</span>'
        out += f'''                    <div class="anim-step" data-step="{i}"><span class="anim-step-dot"></span><span class="anim-step-label" data-i18n="anim.step{i + 1}"></span>{ang}</div>\n'''
    return out + '                </div>\n'


def anim_panel(title_key, rect=False):
    extra = '''<div class="flex items-center gap-2">
                    <button id="anim-play" type="button" class="btn btn-primary"><i class="fas fa-play"></i><span data-i18n="anim.play"></span></button>
                    <button id="anim-reset" type="button" class="btn btn-soft"><i class="fas fa-rotate-left"></i><span class="btn-label" data-i18n="anim.reset"></span></button>
                </div>'''
    return f'''        <section class="panel">
{panel_head('fa-circle-play', title_key, extra)}            <div class="panel-body">
{anim_steps(rect)}                <div id="anim-stage" class="mb-4"></div>
                <div id="anim-nav" style="display:none;" class="items-center justify-center gap-3 mt-4">
                    <button id="anim-prev" type="button" class="btn btn-soft"><i class="fas fa-arrow-left"></i><span data-i18n="anim.prev"></span></button>
                    <button id="anim-next" type="button" class="btn btn-primary"><span data-i18n="anim.next"></span><i class="fas fa-arrow-right"></i></button>
                </div>
                <div id="anim-status" class="text-center text-sm text-muted min-h-[24px] mt-3 font-medium"></div>
                <div id="anim-result" class="hidden mt-3"></div>
            </div>
        </section>
'''


def grid_select(options, selected):
    opts = ''.join(f'<option value="{v}"{" selected" if v == selected else ""}>{label}</option>' for v, label in options)
    return f'''                    <div class="field"><label class="field-label" for="grid-size" data-i18n="cd.grid"></label>
                        <select id="grid-size" class="input !w-auto">{opts}</select></div>
                    <button id="new-template" type="button" class="btn btn-soft"><i class="fas fa-dice"></i><span data-i18n="tpl.new"></span></button>
                    <button id="custom-template" type="button" class="btn btn-soft"><i class="fas fa-pen-ruler"></i><span data-i18n="tpl.custom"></span></button>
'''


def playfair_body():
    anim_btn = lambda bid, icon, key, label='': (f'<button id="{bid}" type="button" class="btn btn-soft btn-sm" data-i18n-attr="title:{key};aria-label:{key}">'
                                                f'<i class="fas {icon}"></i>{label}</button>')
    return f'''    <main class="page">
        <header data-page-header="playfair"></header>
{rules_block('playfair')}
        <section class="panel panel-body space-y-4 sm:space-y-5">
            <div class="toolbar">
{MODE_SEG}                <div class="params">
                    <div class="field flex-1 min-w-[220px]">
                        <label class="field-label" for="key-input" data-i18n="param.key"></label>
                        <input type="text" id="key-input" class="input input-key" spellcheck="false" autocorrect="off" autocapitalize="characters" autocomplete="off" placeholder="ТРАВА" />
                    </div>
                    <div class="inline-flex items-center gap-2">
                        <label class="inline-flex items-center gap-3 cursor-pointer select-none">
                            <input type="checkbox" id="modern-filler-toggle" class="sr-only peer" />
                            <div class="relative w-11 h-6 bg-gray-200 dark:bg-gray-700 rounded-full transition-colors peer-checked:bg-amber-500 peer-focus-visible:ring-2 peer-focus-visible:ring-amber-300 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
                            <span class="text-sm font-medium text-fg-2" data-i18n="pf.modern"></span>
                        </label>
                        <div class="relative inline-flex items-center">
                            <button type="button" id="modern-filler-info" aria-describedby="modern-filler-tooltip" data-i18n-attr="aria-label:pf.modern"
                                class="w-6 h-6 inline-flex items-center justify-center text-brand-ink text-sm rounded-full hover:bg-hover">
                                <i class="fas fa-circle-info"></i>
                            </button>
                            <div id="modern-filler-tooltip" role="tooltip" class="hidden absolute bottom-full right-0 mb-2 px-3 py-2 text-xs text-white bg-gray-900 dark:bg-gray-700 rounded-lg shadow-xl w-64 max-w-[calc(100vw-32px)] z-50">
                                <div class="font-bold mb-1 text-amber-300" data-i18n="pf.modernTitle"></div>
                                <div class="font-normal opacity-90 leading-relaxed" data-i18n-html="pf.modernInfo"></div>
                                <div id="modern-filler-tooltip-arrow" class="absolute top-full right-2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-transparent border-t-gray-900 dark:border-t-gray-700"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
{io_block('playfair-input', 'playfair-output')}        </section>

        <section class="panel">
{panel_head('fa-table-cells', 'pf.grid', sub_key='pf.gridSub')}            <div class="panel-body"><div class="scroll-x"><div id="playfair-grid-display"></div></div></div>
        </section>

        <section class="panel">
{panel_head('fa-circle-play', 'pf.anim', '<button id="anim-reset" type="button" class="btn btn-soft" data-i18n-attr="title:pf.reset;aria-label:pf.reset"><i class="fas fa-rotate-left"></i><span class="btn-label" data-i18n="pf.reset"></span></button>')}            <div class="panel-body">
                <div class="mb-4">
                    <div class="flex items-center justify-between mb-2">
                        <span class="text-sm font-medium text-muted"><i class="fas fa-bars-progress mr-1"></i><span data-i18n="pf.progress"></span></span>
                        <span id="progress-text" class="text-sm font-mono font-bold text-brand-ink">0 / 0</span>
                    </div>
                    <input type="range" id="anim-progress" min="-1" max="0" value="-1" step="1" />
                </div>
                <div class="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 mb-4">
                    <div class="flex items-center gap-1.5">
                        {anim_btn('anim-back-10', 'fa-backward-fast', 'pf.back10')}
                        {anim_btn('anim-back-1', 'fa-backward-step', 'pf.back1')}
                        <button id="anim-play-pause" type="button" class="btn btn-primary min-w-[52px]" data-i18n-attr="title:pf.playPause;aria-label:pf.playPause"><i class="fas fa-play"></i></button>
                        {anim_btn('anim-forward-1', 'fa-forward-step', 'pf.fwd1')}
                        {anim_btn('anim-forward-10', 'fa-forward-fast', 'pf.fwd10')}
                    </div>
                    <div class="flex items-center gap-1.5">
                        <span class="text-sm font-medium text-muted mr-1" data-i18n="pf.speed"></span>
                        {anim_btn('anim-speed-down', 'fa-minus', 'pf.speedDown')}
                        <span id="anim-speed-display" class="px-2 text-sm font-mono font-bold text-brand-ink min-w-[48px] text-center">1x</span>
                        {anim_btn('anim-speed-up', 'fa-plus', 'pf.speedUp')}
                    </div>
                </div>
                <div id="playfair-stage" class="mb-4"></div>
                <div id="playfair-status" class="text-center text-sm text-muted min-h-[24px] font-medium mb-3"></div>
                <div id="playfair-result" class="text-center mb-3"></div>
                <div id="playfair-digraph-list" class="pt-3 border-t border-line"></div>
            </div>
        </section>
    </main>
'''


def cardano_body():
    return f'''    <main class="page">
        <header data-page-header="cardano"></header>
{rules_block('cardano')}
        <section class="panel panel-body space-y-4 sm:space-y-5">
            <div class="toolbar">
{MODE_SEG}                <div class="params">
{grid_select([('4', '4 × 4'), ('6', '6 × 6'), ('8', '8 × 8'), ('10', '10 × 10')], '6')}                </div>
            </div>
{io_block('cardano-input', 'cardano-output')}        </section>

        <section class="panel">
{panel_head('fa-border-all', 'tpl.title')}            <div class="panel-body">
                <div id="cardano-template" class="scroll-x"></div>
{custom_editor('cs.editorHelp')}            </div>
        </section>

{anim_panel('cs.anim')}    </main>
'''


def cardano_rect_body():
    return f'''    <main class="page">
        <header data-page-header="cardano-rect"></header>
{rules_block('cardano-rect')}
        <section class="panel panel-body space-y-4 sm:space-y-5">
            <div class="toolbar">
{MODE_SEG}                <div class="params">
{grid_select([('4x6', '4 × 6'), ('6x8', '6 × 8'), ('6x10', '6 × 10')], '6x10')}                </div>
            </div>
            <div class="flex flex-wrap items-center gap-3 p-3 rounded-xl bg-subtle border border-line">
                <div class="flex items-center gap-2">
                    <button id="order-prev" type="button" class="btn btn-soft btn-icon" data-i18n-attr="aria-label:cr.orderPrev;title:cr.orderPrev"><i class="fas fa-chevron-left text-sm"></i></button>
                    <div class="px-3 py-1.5 rounded-xl bg-surface border border-line-strong min-w-[100px] text-center">
                        <div class="text-xs text-brand-ink font-bold leading-none mb-1" data-i18n="cr.order"></div>
                        <div class="font-mono font-bold text-fg leading-none"><span id="order-index">1</span><span class="text-muted text-sm">/24</span></div>
                    </div>
                    <button id="order-next" type="button" class="btn btn-soft btn-icon" data-i18n-attr="aria-label:cr.orderNext;title:cr.orderNext"><i class="fas fa-chevron-right text-sm"></i></button>
                </div>
                <div id="order-visual" class="flex items-center gap-1"></div>
                <button id="order-reset" type="button" class="btn btn-ghost btn-sm ml-auto"><i class="fas fa-rotate-left"></i><span data-i18n="cr.orderReset"></span></button>
            </div>
{io_block('cardano-input', 'cardano-output')}        </section>

        <section class="panel">
{panel_head('fa-table-cells-large', 'tpl.title')}            <div class="panel-body">
                <div id="cardano-template" class="scroll-x"></div>
{custom_editor('cr.editorHelp')}            </div>
        </section>

{anim_panel('cr.anim', rect=True)}    </main>
'''


BESPOKE = {
    'playfair': ('Playfair', playfair_body, ['playfair.js']),
    'cardano': ('Cardan grille (square)', cardano_body, ['cardano-i18n.js', 'cardano.js']),
    'cardano-rect': ('Cardan grille (rectangular)', cardano_rect_body, ['cardano-i18n.js', 'cardano-rect.js']),
}


def bespoke_page(cid):
    import re
    title, body, scripts = BESPOKE[cid]
    path = ROOT / 'pages' / f'{cid}.html'
    old = path.read_text(encoding='utf-8')
    m = re.search(r'\n(\s*<style>.*?</style>)\n', old, re.S)
    style = (m.group(1) + '\n') if m else ''
    head = with_accent(HEAD.format(title=title, base='../'), cid).replace('</head>', style + '</head>')
    return (head + '\n<body>\n' + body() + '\n' + SCRIPTS.format(base='../') +
            ''.join(f'    <script src="../js/{s}"></script>\n' for s in scripts) +
            '</body>\n\n</html>\n')


# ==================== CACHE-BUSTING ====================
# Gắn ?v=<hash nội dung js/css> vào mọi link js/ và css/ cục bộ, để trình duyệt
# tải bản mới sau mỗi lần cập nhật (không phải xoá cache thủ công).

def asset_version():
    import hashlib
    h = hashlib.md5()
    for f in sorted([*ROOT.glob('js/*.js'), ROOT / 'css' / 'output.css']):
        h.update(f.read_bytes())
    return h.hexdigest()[:8]


# ==================== THỬ TẤT CẢ: một câu với mọi thuật toán ====================
def try_page():
    body = '''    <main class="page">
        <header class="page-header">
            <span class="page-header-icon accent-sky"><i class="fas fa-flask"></i></span>
            <div class="min-w-0 flex-1">
                <h1 class="page-title" data-i18n="try.title"></h1>
                <p id="try-subtitle" class="page-subtitle"></p>
            </div>
        </header>

        <section class="panel">
            <div class="panel-body space-y-2">
                <div class="flex items-center justify-between gap-3">
                    <label for="try-input" class="field-label" data-i18n="try.inputLabel"></label>
                    <button id="try-reset" type="button" class="btn btn-ghost btn-sm"><i class="fas fa-rotate-left" aria-hidden="true"></i><span data-i18n="try.reset"></span></button>
                </div>
                <input id="try-input" type="text" spellcheck="false" autocorrect="off" autocapitalize="characters" autocomplete="off" maxlength="200"
                    class="input h-14 px-4 font-mono text-xl tracking-wider" />
                <p class="text-xs text-muted" data-i18n="try.note"></p>
            </div>
        </section>

        <div id="try-list" class="space-y-6" aria-live="polite"></div>
    </main>
'''
    return (HEAD.format(title='Try', base='../') + '\n<body>\n' + body + '\n' +
            SCRIPTS.format(base='../') +
            '    <script src="../js/cipher-kit.js"></script>\n'
            '    <script src="../js/try.js"></script>\n'
            '</body>\n\n</html>\n')


def bust(html, version):
    import re
    return re.sub(r'((?:src|href)="(?:\.\./)?(?:js|css)/[^"?]+)(\?v=[^"]*)?"', rf'\1?v={version}"', html)


if __name__ == '__main__':
    for cid, title in KIT_PAGES.items():
        (ROOT / 'pages' / f'{cid}.html').write_text(kit_page(cid, title), encoding='utf-8')
    for cid in BESPOKE:
        (ROOT / 'pages' / f'{cid}.html').write_text(bespoke_page(cid), encoding='utf-8')
    (ROOT / 'pages' / 'try.html').write_text(try_page(), encoding='utf-8')
    version = asset_version()
    files = [ROOT / 'index.html', ROOT / 'about.html', *sorted(ROOT.glob('pages/*.html'))]
    for f in files:
        f.write_text(bust(f.read_text(encoding='utf-8'), version), encoding='utf-8')
    print(f'wrote {len(KIT_PAGES) + len(BESPOKE) + 1} pages, asset version {version} -> {len(files)} files')
