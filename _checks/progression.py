"""Play through floor, key and course boundaries in browser.py's disposable profile."""
import json


def check_floors(p, code, complete):
    # Use the normal click and history handlers without waiting for 484 animations.
    error = p.evaluate("""async complete => {
      const view = document.querySelector('#view');
      const fits = el => el.scrollWidth <= el.clientWidth + 1;
      for (const f of HOTEL.floors) {
        const row = document.querySelector('#house [data-floor="'+f.n+'"]');
        const locked = !complete && f.n > 1;
        const state = locked ? 'is-locked' : complete ? 'is-complete' : 'is-current';
        if (!row.classList.contains(state)) return [f.n, state];
        row.click();
        if (view.hidden || view.innerText.includes('undefined')) return [f.n, 'content'];
        if (![view, ...view.querySelectorAll('.body, .act')].every(fits)) return [f.n, 'overflow'];
        const start = view.querySelector('[data-start="'+f.n+'"]');
        const terms = [...view.querySelectorAll('[data-term]')].map(el => el.dataset.term);
        if (locked) {
          if (!view.querySelector('.locked-floor') || start || terms.length) return [f.n, 'preview'];
        } else if (!start || terms.length !== f.ids.length || !f.ids.every(id => terms.includes(id))) {
          return [f.n, 'detail'];
        }
        await new Promise(resolve => {
          window.addEventListener('popstate', resolve, {once:true});
          view.querySelector('[data-home]').click();
        });
      }
    }""", complete)
    assert not error, (code, error)
    if complete:
        print(code, '11 floors OK', flush=True)


def check_certificate(p, code, index, earned):
    # Save is enabled only after a successful PNG export, including the SVG scene.
    p.locator('#view [data-save]:enabled').wait_for()
    assert not p.locator('#view [data-share-game]').count()
    assert p.locator('.aw-canvas').evaluate("""(canvas, [code, index, earned]) => {
        const label = canvas.getAttribute('aria-label'), u = HOTEL.awards[code];
        const n = Math.min(index + 1, 5);
        if (canvas.width !== 2400 || canvas.height !== 1260 || !u.of ||
            !label.includes(u.t[index]) || !label.includes(u.k[n - 1]) ||
            !label.includes([n, u.of, 5].join(' ')) || label.includes('hotel-orakulum.eu')) return false;
        // Sample the plain shaft between the decorative bands and the teeth.
        const c = canvas.getContext('2d');
        const pixel = x => c.getImageData(2 * x, 2 * 565, 1, 1).data.join();
        return earned.every((has, i) => (pixel(590 + i * 131) !== pixel(505)) === has);
    }""", [code, index, earned]), (code, index, earned)


def check_progression(p, languages):
    floors = p.evaluate('HOTEL.floors.map(f => f.ids)')
    ids = [term for floor in floors for term in floor]
    saved = "localStorage.getItem('orakulum-v1')"

    def seed(lit, pending=(), previously_lit=(), *, legacy=False):
        # Even a future review date must not leave the last unlit window unreachable.
        now = p.evaluate('Date.now()')
        rows = {term: [3, now + 86400000, now, 0] for term in lit}
        rows.update({term: [2, now + 86400000, now, 0] for term in pending})
        settings = {'days': [], 'tempo': 5}
        if not legacy:
            settings['journey'] = 1
        raw = json.dumps({'P': rows, 'M': settings, 'A': previously_lit})
        p.evaluate("raw => localStorage.setItem('orakulum-v1', raw)", raw)
        p.reload()
        assert p.evaluate(saved) == raw, 'Loading a v1 save must not rewrite it'

    def close():
        p.click('#view [data-home]')
        p.wait_for_selector('#view', state='hidden')

    def finish_last(term):
        p.click('#go')
        p.click(f'#view [data-opt="{term}"]')
        assert p.locator(f'[data-opt="{term}"].ok').count() == 1
        p.click('#view [data-k="next"]')

    p.click('[data-awards="keys"]')
    p.click('#view [data-floor="2"]')
    p.select_option('#view [data-language]', 'sk')
    assert p.locator('#view .locked-floor').is_visible()
    assert not p.locator('#view [data-term], #view [data-start="2"]').count()
    close()
    assert p.evaluate(saved) is None

    assert len(floors[0]) == 21 and len(floors[1]) == 15
    seed(ids[:20], [ids[20]])
    assert p.locator('.floor.is-locked[data-floor="2"]').count() == 1
    finish_last(ids[20])
    p.click('#view [data-floor="2"]')
    assert p.locator('#view [data-start="2"]').is_visible()
    close()
    assert p.locator('.floor.is-current[data-floor="2"]').count() == 1
    assert set(json.loads(p.evaluate(saved))['P']) == set(floors[0])

    # A previously lit window that dimmed on review still counts for access and keys.
    seed(ids[1:35], [ids[0], ids[35]], [ids[0]])
    assert p.locator('.floor.is-complete[data-floor="1"]').count() == 1
    finish_last(ids[35])
    p.click('#view [data-awards="0"]')
    assert p.locator('[data-stage="0"][data-locked="false"]').is_visible()
    close()
    assert p.locator('.floor.is-current[data-floor="3"]').count() == 1

    seed([], [floors[7][0]], legacy=True)
    p.click('.floor[data-floor="8"]')
    assert p.locator('#view [data-start="8"]').is_visible()
    close()

    # Old players keep the fifth key for floors 10–11. Only 149 lights finish the course.
    for legacy in (True, False):
        seed(floors[9] + floors[10], legacy=legacy)
        assert not p.locator('[data-k="finale"]').count()
        p.click('[data-awards="keys"]')
        locked = p.get_attribute('[data-stage="4"]', 'data-locked')
        assert locked == ('false' if legacy else 'true'), (legacy, locked)
        if legacy:
            check_certificate(p, 'sk', 4, [False] * 4 + [True])
        p.click('#view [data-full]')
        assert p.locator('#view .aw-locked').is_visible()
        assert not p.locator('#view [data-save]').count()
        close()

    seed(ids[:-1], [ids[-1]])
    assert not p.locator('[data-k="finale"]').count()
    p.click('[data-awards="keys"]')
    assert p.locator('[data-stage="4"][data-locked="true"]').is_visible()
    close()
    finish_last(ids[-1])
    assert p.locator('#view .finale').is_visible()
    p.click('#view [data-awards="5"]')
    assert p.locator('#view [data-full][aria-pressed="true"]').is_visible()
    assert p.locator('#view .aw-editor').is_visible()
    close()
    p.reload()
    p.click('[data-k="finale"]')
    assert p.locator('#view .finale').is_visible()
    close()
    for code in languages:
        p.locator('#home [data-language]').first.select_option(code)
        assert p.locator('html').get_attribute('lang') == code
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth+1'), code
        assert p.evaluate("""code => Object.entries(HOTEL.journey.sk).every(([key, text]) => {
            const local = HOTEL.journey[code][key];
            const fields = value => (value.match(/[{][a-z]+[}]/g) || []).sort().join();
            return local && local.trim() && fields(local) === fields(text);
        })""", code), code
        p.click('#replay button')
        assert p.locator('.finale q').text_content() == p.evaluate('code => HOTEL.journey[code].finale', code)
        assert p.locator('.finale-window').count() == len(ids)
        close()
        p.click('[data-awards="keys"]')
        check_certificate(p, code, 5, [True] * 5)
        p.fill('#aw-name', 'Ž' * 64)
        for i in range(5):
            p.click(f'#view [data-stage="{i}"]')
            check_certificate(p, code, i, [j <= i for j in range(5)])
            assert 'Ž' * 64 in p.get_attribute('.aw-canvas', 'aria-label')
        close()
        assert 'Ž' * 64 not in p.evaluate(saved)
        check_floors(p, code, complete=True)
    p.click('[data-reset]')
    p.click('[data-wipe]')
    p.reload()
    assert p.locator('.floor.is-locked').count() == 10
    assert not p.locator('[data-k="finale"]').count()
    assert not json.loads(p.evaluate(saved))['P']
    print('Locked previews, first lights, keys, legacy saves, finale and reset OK', flush=True)
