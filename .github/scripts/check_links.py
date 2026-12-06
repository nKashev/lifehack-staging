import os, re, sys
from html.parser import HTMLParser
from urllib.parse import urlparse, unquote

root = sys.argv[1]

class P(HTMLParser):
    def __init__(self):
        super().__init__(); self.links = []; self.ids = set()
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a: self.ids.add(a['id'])
        for k in ('href', 'src'):
            if k in a and a[k]: self.links.append((tag, a[k]))
        if tag == 'img' and not a.get('alt') and a.get('alt') != '':
            self.links.append(('img-noalt', a.get('src', '')))

pages = {}
for d, _, files in os.walk(root):
    for f in files:
        if f.endswith('.html'):
            path = os.path.join(d, f)
            p = P(); p.feed(open(path, encoding='utf-8', errors='ignore').read())
            url = '/' + os.path.relpath(path, root).replace(os.sep, '/')
            pages[url] = p

def resolve(u):
    u = unquote(u.split('?')[0])
    fp = os.path.join(root, u.lstrip('/'))
    if os.path.isdir(fp): fp = os.path.join(fp, 'index.html')
    if os.path.exists(fp): return fp
    if os.path.exists(fp + '.html'): return fp + '.html'
    return None

errors = 0
external = set()
for url, p in sorted(pages.items()):
    for tag, link in p.links:
        if tag == 'img-noalt':
            print(f'NO ALT  {url}  {link}'); errors += 1; continue
        if link.startswith(('mailto:', 'tel:', 'viber:', 'data:', 'javascript:')): continue
        if link.startswith('//'): link = 'https:' + link
        pr = urlparse(link)
        if pr.scheme in ('http', 'https'):
            if pr.netloc in ('lifehacksoftware.com', 'www.lifehacksoftware.com') and tag == 'a':
                link = pr.path + (('#' + pr.fragment) if pr.fragment else '')
            else:
                external.add(link); continue
        if link.startswith('#'):
            frag = link[1:]
            if frag and frag not in p.ids:
                print(f'BAD ANCHOR  {url}  {link}'); errors += 1
            continue
        path, _, frag = link.partition('#')
        if not path.startswith('/'):
            base = url.rsplit('/', 1)[0] + '/'
            path = base + path
        target = resolve(path)
        if not target:
            print(f'BROKEN  {url}  ->  {link}'); errors += 1; continue
        if frag and target.endswith('.html'):
            tp = '/' + os.path.relpath(target, root).replace(os.sep, '/')
            if tp in pages and frag not in pages[tp].ids:
                print(f'BAD ANCHOR  {url}  ->  {link}'); errors += 1

print(f'\nPages: {len(pages)}  Errors: {errors}')
print('External links:')
for e in sorted(external): print('  ', e)
