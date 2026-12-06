(function() {
    'use strict';
    
    // Detect language from URL
    const isEnglish = window.location.pathname.startsWith('/en/');
    const lang = isEnglish ? 'en' : 'bg';
    
    // Translations
    const t = {
        bg: {
            home: 'Начало',
            about: 'За нас',
            services: 'Услуги',
            portfolio: 'Портфолио',
            blog: 'Блог',
            contact: 'Контакти',
            langFlag: '/assets/images/flags/gb.svg',
            langAlt: 'English',
            langCode: 'EN',
            langLink: '/en/'
        },
        en: {
            home: 'Home',
            about: 'About',
            services: 'Services',
            portfolio: 'Portfolio',
            blog: 'Blog',
            contact: 'Contacts',
            langFlag: '/assets/images/flags/bg.svg',
            langAlt: 'Български',
            langCode: 'БГ',
            langLink: '/'
        }
    };
    
    const translations = t[lang];
    const basePath = isEnglish ? '/en' : '';
    
    // Create navigation HTML
    const navHTML = `
        <nav class="navbar">
            <div class="container">
                <div class="nav-wrapper">
                    <a href="${basePath}/" class="logo">
                        <img src="/assets/images/logo.svg" width="40px" height="auto" alt="LifeHack Software Logo">
                        <span>LifeHack Software</span>
                    </a>
                    <button class="mobile-menu-toggle" aria-label="Toggle menu">
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                    <ul class="nav-menu">
                        <li><a href="${basePath}/" data-page="index">${translations.home}</a></li>
                        <li><a href="${basePath}/about/" data-page="about">${translations.about}</a></li>
                        <li><a href="${basePath}/services/" data-page="services">${translations.services}</a></li>
                        <li><a href="${basePath}/blog/" data-page="blog">${translations.blog}</a></li>
                        <li><a href="${basePath}/contact/" data-page="contact">${translations.contact}</a></li>
                        <li class="lang-switch">
                            <a href="${translations.langLink}" id="lang-switch-link">
                                <img src="${translations.langFlag}" alt="${translations.langAlt}" class="flag-icon">
                                <span>${translations.langCode}</span>
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    `;
    
    // Initialize navigation
    function initNav() {
        if (!document.querySelector('nav.navbar')) document.body.insertAdjacentHTML('afterbegin', navHTML); // Jekyll include renders it
        setActivePage();
        setLanguageLink();
        initLanguageSwitchScrollPreservation(); // НОВО: Добавяме функцията
        restoreScrollPosition(); // НОВО: Възстановяваме позицията
    }
    
    function setActivePage() {
        const currentPath = window.location.pathname.replace(/\/$/, '') || basePath;
        const navLinks = document.querySelectorAll('.nav-menu a[data-page]');
        
        navLinks.forEach(link => {
            const linkHref = link.getAttribute('href').replace(/\/$/, '');
            link.classList.remove('active');
            
            const isHome = link.getAttribute('data-page') === 'index';
            // Exact page, or a sub page of the section (blog articles, service pages)
            if (currentPath === linkHref ||
                (!isHome && linkHref && currentPath.startsWith(linkHref + '/')) ||
                (currentPath === basePath && isHome)) {
                link.classList.add('active');
            }
        });
    }
    
    function setLanguageLink() {
        const langLink = document.getElementById('lang-switch-link');
        if (!langLink) return;

        // 1) Best source: the hreflang alternate in <head> (every page has it)
        const target = isEnglish ? 'bg' : 'en';
        const alt = document.querySelector('link[rel="alternate"][hreflang="' + target + '"]');
        if (alt && alt.href) {
            try {
                const u = new URL(alt.href, window.location.origin);
                langLink.setAttribute('href', u.pathname);
                return;
            } catch (e) { /* fall through */ }
        }

        // 2) Keep a link the server already rendered (not just the language home)
        const current = langLink.getAttribute('href');
        if (current && current !== '/' && current !== '/en/') return;

        // 3) Fallback: mirror the path between /en/ and /
        const p = window.location.pathname;
        const switchTo = isEnglish ? (p.replace(/^\/en(\/|$)/, '/') || '/') : '/en' + (p.startsWith('/') ? p : '/' + p);
        langLink.setAttribute('href', switchTo);
    }

    // Keep the reading position when switching language.
    // Texts have different length in BG and EN, so we save the position
    // relative to the nearest heading (pages have the same structure in both
    // languages), plus the page percentage as a fallback.
    const SCROLL_KEY = 'lhs_scroll_position';

    function contentHeadings() {
        return Array.from(document.querySelectorAll('main h2, main h3, section h2, section h3, article h2, article h3'));
    }

    function initLanguageSwitchScrollPreservation() {
        const langLink = document.getElementById('lang-switch-link');
        if (!langLink) return;
        langLink.addEventListener('click', function() {
            const y = window.scrollY;
            const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
            const hs = contentHeadings();
            let idx = -1;
            for (let i = 0; i < hs.length; i++) {
                if (hs[i].getBoundingClientRect().top + y <= y + 100) idx = i; else break;
            }
            const data = { pct: y / max, idx: idx, count: hs.length, top: y < 50 };
            if (idx >= 0) {
                const hTop = hs[idx].getBoundingClientRect().top + y;
                const next = hs[idx + 1] ? hs[idx + 1].getBoundingClientRect().top + y : hTop + window.innerHeight;
                data.within = Math.min(1, Math.max(0, (y - hTop) / Math.max(1, next - hTop)));
            }
            try { sessionStorage.setItem(SCROLL_KEY, JSON.stringify(data)); } catch (e) { /* storage blocked */ }
        });
    }

    function restoreScrollPosition() {
        let raw = null;
        try { raw = sessionStorage.getItem(SCROLL_KEY); sessionStorage.removeItem(SCROLL_KEY); } catch (e) { return; }
        if (!raw) return;
        let data;
        try { data = JSON.parse(raw); } catch (e) { data = { pct: 0, top: true, legacy: parseInt(raw, 10) }; }
        if (data.top) return;

        function go() {
            const hs = contentHeadings();
            let y;
            if (data.idx >= 0 && hs.length === data.count && hs[data.idx]) {
                const hTop = hs[data.idx].getBoundingClientRect().top + window.scrollY;
                const next = hs[data.idx + 1] ? hs[data.idx + 1].getBoundingClientRect().top + window.scrollY : hTop + window.innerHeight;
                y = data.within > 0 ? hTop + data.within * (next - hTop) : hTop - 90;
            } else {
                const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
                y = (data.pct || 0) * max;
            }
            window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
        }
        if (document.readyState === 'complete') { setTimeout(go, 50); }
        else { window.addEventListener('load', function() { setTimeout(go, 50); }); }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initNav);
    } else {
        initNav();
    }
})();
