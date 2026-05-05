/**
 * Homepage Promotions / Announcements Loader
 * Fetches active promotions from backend and renders them on the homepage
 */

document.addEventListener('DOMContentLoaded', () => {
    loadPromotions();
});

const PROMO_TYPE_LABELS = {
    new_launch:   { label: 'NEW LAUNCH', color: '#d4af37', icon: 'fa-star' },
    offer:        { label: 'LIMITED OFFER', color: '#e74c3c', icon: 'fa-tag' },
    giveaway:     { label: 'GIVEAWAY', color: '#2ecc71', icon: 'fa-gift' },
    announcement: { label: 'ANNOUNCEMENT', color: '#3498db', icon: 'fa-bullhorn' }
};

async function loadPromotions() {
    const section = document.getElementById('promotions-section');
    if (!section) return;

    try {
        const baseUrl = '';

        const res = await fetch(`${baseUrl}/api/promotions`);
        if (!res.ok) return;

        const promos = await res.json();
        if (!promos || promos.length === 0) return;

        // Show section and render each promo
        section.style.display = 'block';
        section.innerHTML = promos.map((promo, i) => renderPromo(promo, i)).join('');

        // Trigger reveal animations
        setTimeout(() => {
            section.querySelectorAll('.promo-banner').forEach(el => el.classList.add('promo-visible'));
        }, 100);

    } catch (e) {
        console.log('Promotions not loaded:', e.message);
    }
}

function renderPromo(promo, index) {
    const typeInfo = PROMO_TYPE_LABELS[promo.type] || PROMO_TYPE_LABELS.announcement;
    const isEven = index % 2 === 0;

    const badgeText = promo.badge_text || typeInfo.label;
    const badgeColor = typeInfo.color;

    const imageSection = promo.image ? `
        <div class="promo-image-wrap">
            <img src="${promo.image}" alt="${promo.title}" class="promo-img" onerror="this.parentElement.style.display='none'">
        </div>
    ` : `
        <div class="promo-image-wrap promo-no-img">
            <i class="fa-solid ${typeInfo.icon}" style="font-size:4rem; color:${badgeColor}; opacity:0.5;"></i>
        </div>
    `;

    const ctaBtn = (promo.cta_text && promo.cta_link) ? `
        <a href="${promo.cta_link}" class="promo-cta-btn" style="border-color:${badgeColor}; color:${badgeColor};">
            ${promo.cta_text} <i class="fa-solid fa-arrow-right ms-2"></i>
        </a>
    ` : '';

    const subtitleHtml = promo.subtitle ? `<p class="promo-subtitle">${promo.subtitle}</p>` : '';
    const descHtml = promo.description ? `<p class="promo-desc">${promo.description}</p>` : '';

    return `
        <div class="promo-banner ${isEven ? 'promo-ltr' : 'promo-rtl'}">
            <div class="promo-glow" style="background: radial-gradient(circle, ${badgeColor}22 0%, transparent 70%);"></div>
            <div class="container">
                <div class="promo-inner ${isEven ? '' : 'promo-reverse'}">
                    ${imageSection}
                    <div class="promo-content">
                        <span class="promo-badge" style="background: ${badgeColor}22; border-color: ${badgeColor}; color: ${badgeColor};">
                            <i class="fa-solid ${typeInfo.icon} me-2"></i>${badgeText}
                        </span>
                        <h2 class="promo-title brand-font">${promo.title}</h2>
                        ${subtitleHtml}
                        ${descHtml}
                        ${ctaBtn}
                    </div>
                </div>
            </div>
            <div class="promo-line"></div>
        </div>
    `;
}
