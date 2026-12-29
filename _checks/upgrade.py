"""Run from the repo root with python _checks/upgrade.py [previous-checkout]."""
import io
import json
import os
import re
import sys
from pathlib import Path
from threading import Thread

import browser as b
from playwright.sync_api import sync_playwright


class Handler(b.Handler):
    def __init__(self, request, address, server):
        super().__init__(request, address, server, directory=str(server.root))

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        if self.path.startswith('/about/') and self.path.endswith('.mp3'):
            # Pages varies by encoding. A media request can differ from cache.addAll.
            self.send_header('Vary', 'Accept-Encoding')
            self.send_header('Accept-Ranges', 'bytes')
        super().end_headers()

    def send_head(self):
        # A same-version rehearsal changes only the old worker in memory.
        if self.server.simulate and self.path == '/sw.js':
            data = self.server.synthetic_worker
            self.send_response(200)
            self.send_header('Content-Type', 'text/javascript')
            self.send_header('Content-Length', str(len(data)))
            self.end_headers()
            return io.BytesIO(data)
        return super().send_head()


def version(root):
    worker = (root / 'sw.js').read_text()
    return re.search(r"""const VERSION\s*=\s*['"]([^'"]+)['"]""", worker)[1]


def verify(page, context, server, before, after):
    old, new = version(before), version(after)
    server.root = before
    server.simulate = old == new
    if server.simulate:
        assert (before / 'sw.js').read_bytes() == (after / 'sw.js').read_bytes(), 'Bump VERSION in sw.js'
        old = new + '.0'
        server.synthetic_worker = (before / 'sw.js').read_text().replace(new, old, 1).encode()
        print('Same version. Rehearsing a worker replacement on loopback only.')
    print('Upgrade', old, 'to', new, flush=True)
    url = f'http://127.0.0.1:{server.server_port}/'
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    context.route(re.compile(r'^https?://(?!127\.0\.0\.1:' + str(server.server_port) + '/)'), lambda r: r.abort())
    page.goto(url + '?lang=es')
    b.wait_until(page, '!!navigator.serviceWorker.controller')
    assert old in page.evaluate('caches.keys()')
    if server.simulate:
        # A documentation-only PR is fine. A changed cached asset needs a new version.
        paths = page.evaluate('async id => (await (await caches.open(id)).keys()).map(r => new URL(r.url).pathname)', old)
        for path in paths:
            asset = path.lstrip('/') + ('index.html' if path.endswith('/') else '')
            assert (before / asset).read_bytes() == (after / asset).read_bytes(), f'Bump VERSION for {path}'

    page.click('[data-floor="1"]')
    page.click('[data-start="1"]')
    for _ in range(40):
        if page.locator('[data-opt]').count():
            break
        page.locator('[data-k="open"],[data-k="next"]').first.click()
    page.locator('[data-opt]').first.click()
    page.wait_for_selector('[data-opt].ok')
    key = "localStorage.getItem('orakulum-v1')"
    saved = page.evaluate(key)
    assert json.loads(saved)['P']
    page.click('#view [data-home]')
    page.wait_for_selector('#go')
    server.simulate = False
    server.root = after
    page.evaluate('async () => { await (await navigator.serviceWorker.ready).update() }')
    page.wait_for_selector('#update')
    with page.expect_event('load'):
        page.click('#update')
    for offline in (False, True):
        if offline:
            context.set_offline(True)
            page.reload()
        page.wait_for_selector('#go')
        assert page.evaluate(key) == saved, 'A saved answer changed after the update'
        assert page.locator('html').get_attribute('lang') == 'es'
        versions = page.evaluate('caches.keys()')
        assert new in versions and old not in versions, versions
        assert page.locator('#list [data-term]').count() == 149
    for lang in ('es', 'sk', 'en'):
        response = page.goto(url + 'about/' + lang + '/')
        assert response.from_service_worker
        page.click('.listen')
        b.wait_until(page, "document.querySelector('.recording audio').currentTime > 0.1")
        page.click('.listen')
        assert page.evaluate(key) == saved
    print('All three guide samples played offline with Pages response headers.')
    assert not errors, errors[:5]
    print('Saved answer and language retained after update and offline reload.')


if __name__ == '__main__':
    candidate = Path(__file__).resolve().parents[1]
    previous = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else candidate
    with b.Server(('127.0.0.1', 0), Handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None)
        try:
            ctx = browser.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
            verify(ctx.new_page(), ctx, server, previous, candidate)
        finally:
            browser.close()
            server.shutdown()
