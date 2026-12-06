import os
from playwright.sync_api import sync_playwright

pages = ['/', '/about/', '/services/', '/services/izrabotka-na-sait/', '/services/google-ads/',
         '/blog/', '/blog/zashto-reklamite-pokazvat-0-konversii/', '/blog/wordpress-ili-statichen-sait/', '/blog/kak-da-vi-preporachva-chatgpt/', '/blog/cheklist-predi-puskane-na-sait/', '/contact/',
         '/en/', '/en/services/qa-testing/', '/en/blog/']
os.makedirs('shots', exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    for name, w in [('desktop', 1366), ('mobile', 390)]:
        ctx = b.new_context(viewport={'width': w, 'height': 900}, device_scale_factor=1)
        pg = ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        for u in pages:
            pg.goto('http://localhost:8080' + u, wait_until='networkidle')
            pg.evaluate("document.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager')")
            pg.evaluate("document.getElementById('lh-notice') && (document.getElementById('lh-notice').style.display='none')")
            pg.wait_for_timeout(600)
            overflow = pg.evaluate("document.documentElement.scrollWidth > window.innerWidth")
            fn = f"shots/{name}_{u.strip('/').replace('/', '_') or 'home'}.jpg"
            pg.screenshot(path=fn, full_page=True, type='jpeg', quality=55)
            print(name, u, 'H-OVERFLOW' if overflow else 'ok')
        print('JS errors:', errs)
        ctx.close()
    b.close()
