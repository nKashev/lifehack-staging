# Checks that the language switch keeps the same page and the reading position.
from playwright.sync_api import sync_playwright

CASES = [
    ('/blog/zashto-reklamite-pokazvat-0-konversii/', '/en/blog/why-your-ads-show-zero-conversions/', 3),
    ('/en/blog/website-launch-checklist/', '/blog/cheklist-predi-puskane-na-sait/', 4),
    ('/services/google-ads/', '/en/services/google-ads/', 2),
    ('/blog/', '/en/blog/', None),
    ('/privacy/', '/en/privacy/', None),
    ('/contact/', '/en/contact/', None),
]
ok = True
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in (1366, 390):
        pg = b.new_page(viewport={'width': w, 'height': 800})
        for src, dst, hidx in CASES:
            pg.goto('http://localhost:8080' + src, wait_until='load')
            pg.wait_for_timeout(300)
            if hidx is not None:
                pg.evaluate(f"(() => {{ const h = document.querySelectorAll('article h2, section h2')[{hidx}]; window.scrollTo({{top: h.getBoundingClientRect().top + scrollY - 80, behavior: 'instant'}}); }})()")
                pg.wait_for_timeout(200)
                before = pg.evaluate(f"document.querySelectorAll('article h2, section h2')[{hidx}].textContent")
            if w < 900:
                pg.evaluate("document.querySelector('.mobile-menu-toggle') && document.querySelector('.mobile-menu-toggle').click()")
                pg.wait_for_timeout(300)
            href = pg.get_attribute('#lang-switch-link', 'href')
            pg.evaluate("document.getElementById('lang-switch-link').click()")
            pg.wait_for_load_state('load'); pg.wait_for_timeout(500)
            url = pg.url.replace('http://localhost:8080', '')
            res = 'OK' if url == dst else 'FAIL'
            extra = ''
            if hidx is not None:
                top = pg.evaluate(f"document.querySelectorAll('article h2, section h2')[{hidx}].getBoundingClientRect().top")
                after = pg.evaluate(f"document.querySelectorAll('article h2, section h2')[{hidx}].textContent")
                pos_ok = 0 <= top <= 300
                if not pos_ok: res = 'FAIL'
                extra = f" heading '{before[:30]}' -> '{after[:30]}' at {int(top)}px"
            if res != 'OK': ok = False
            print(f"{res} w={w} {src} href={href} -> {url}{extra}")
    b.close()
print('ALL OK' if ok else 'SOME FAILED')
