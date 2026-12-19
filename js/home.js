// ==================== TRANG CHỦ: lưới thuật toán theo nhóm + bộ lọc ====================
(function () {
    'use strict';
    const { t, pick } = I18N;
    const { CIPHERS, CATEGORIES, urlOf } = GrassCiphers;
    const esc = GrassCCT.escapeHtml;

    let filter = 'all';

    function cardHTML(c) {
        return `
            <a href="${urlOf(c)}" class="cipher-card group" data-accent="${c.color}">
                <div class="flex items-start justify-between gap-3 mb-3">
                    <span class="icon-badge accent-${c.color} text-lg"><i class="fas ${c.icon}"></i></span>
                    <div class="flex items-center gap-1.5">
                        <span class="chip !text-2xs">${GrassMath.text(pick(c.tag))}</span>
                    </div>
                </div>
                <h3 class="text-lg font-bold text-fg leading-snug">${esc(pick(c.name))}</h3>
                <p class="mt-1 text-sm text-muted flex-1">${GrassMath.text(pick(c.desc))}</p>
                <span class="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-ink">
                    ${esc(t('home.open'))}<i class="fas fa-arrow-right text-xs transition-transform group-hover:translate-x-1"></i>
                </span>
            </a>`;
    }

    function render() {
        document.title = 'Grass CCT – ' + t('brand.tagline');

        const chips = document.getElementById('home-filters');
        chips.innerHTML = ['all', ...CATEGORIES].map(cat => {
            const n = cat === 'all' ? CIPHERS.length : CIPHERS.filter(c => c.cat === cat).length;
            return `<button type="button" data-filter="${cat}" aria-pressed="${filter === cat}"
                class="btn btn-sm !rounded-full ${filter === cat ? 'btn-primary' : 'btn-soft'}">
                ${esc(t('cat.' + cat))}<span class="opacity-70 font-mono">${n}</span></button>`;
        }).join('');

        const cats = filter === 'all' ? CATEGORIES : [filter];
        document.getElementById('home-grid').innerHTML = cats.map(cat => {
            const list = CIPHERS.filter(c => c.cat === cat);
            return `
                <section>
                    <h2 class="flex items-center gap-3 mb-3 text-xs font-bold uppercase tracking-wider text-muted">
                        ${esc(t('cat.' + cat))}<span class="flex-1 h-px bg-line"></span>
                    </h2>
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${list.map(cardHTML).join('')}</div>
                </section>`;
        }).join('');

        document.getElementById('home-count').textContent = t('home.count', { n: CIPHERS.length });
    }

    document.addEventListener('click', e => {
        const b = e.target.closest('[data-filter]');
        if (!b) return;
        filter = b.dataset.filter;
        render();
    });

    document.addEventListener('langchange', render);

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render);
    else render();
})();
