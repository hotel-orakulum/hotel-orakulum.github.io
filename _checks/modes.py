"""Navigation, automatic playback and audio language presets on narrow screens."""
import browser as b

def test(p,base):
 p.add_init_script("""window.played=[];window.Audio=class extends Audio{constructor(){super();window.testAudio=this;this.addEventListener('playing',()=>played.push(this.currentSrc))}}""")
 p.set_viewport_size(dict(width=360,height=800))
 p.goto(base+'?lang=sk')
 def open_panel():
  p.locator('.sound-toggle:visible').first.click()
 def close():
  p.click('dialog .dismiss')
 def played():
  b.wait_until(p,'played.length>0')
  return p.evaluate('played.at(-1)')
 for code in b.LANGS:
  p.select_option('#home [data-language]',code)
  open_panel()
  assert p.evaluate('document.querySelector("dialog").scrollWidth<=document.querySelector("dialog").clientWidth+1'),code
  default=code if code in ('sk','es') else 'en'
  assert p.input_value('dialog .track select')==default
  p.select_option('dialog .track select','en' if default=='sk' else 'sk')
  close()
  p.evaluate('played.length=0')
  p.click('#sound-demo button')
  assert ('/en/' if default=='sk' else '/sk/') in played()
  open_panel()
  assert p.evaluate('testAudio.paused')
  p.select_option('dialog .track select',default)
  close()
 print('22 UI languages: defaults, manual switching, stop and dialog width OK',flush=True)
 for lang in ['sk','en','es']:
  p.goto(base+'?lang='+lang)
  open_panel()
  p.check('input[name=listening][value="3"]')
  close()
  p.click('[data-floor="11"]')
  assert 'floors.11.title' in played()
  p.select_option('#view [data-language]','cs')
  assert p.evaluate('testAudio.paused')
  p.click('#view [data-home]')
  p.select_option('#home [data-language]',lang)
  p.evaluate('played.length=0')
  p.click('[data-go="meeting"]')
  assert '.claim' in played()
  p.evaluate('played.length=0')
  p.click('[data-meet="1"]')
  assert 'ui.is' in played()
  b.wait_until(p,'played.length>=2')
  assert '.explanation' in played()
  p.click('#view [data-home]')
  open_panel()
  p.check('input[name=listening][value="2"]')
  close()
  p.evaluate('played.length=0')
  p.click('[data-floor="1"]')
  assert p.evaluate('testAudio.paused')
  p.click('[data-start="1"]')
  assert '/terms.' in played()
  p.click('#view [data-home]')
  open_panel()
  p.check('input[name=listening][value="0"]')
  close()
  p.click('[data-floor="1"]')
  p.click('[data-start="1"]')
  assert p.evaluate('testAudio.paused')
  p.click('#view [data-home]')
  print(lang,'automatic, learning, mute, interruptions and meeting sequence OK',flush=True)
 # Start one answer before the key. A muted player can still finish, and a
 # player listening to the lessons hears the line only after reading feedback.
 p.evaluate("""() => {
    const now=Date.now(), ids=HOTEL.floors.flatMap(f=>f.ids);
    const P=Object.fromEntries(ids.map(id=>[id,[3,now+86400000,now,0]]));
    P[ids.at(-1)][0]=2;
    localStorage.setItem('orakulum-v1',JSON.stringify({P,M:{days:[],journey:1}}));
 }""")
 p.goto(base+'?lang=sk')
 open_panel()
 p.check('input[name=listening][value="2"]')
 close()
 p.click('#go')
 p.click('[data-opt="'+p.evaluate('HOTEL.floors.at(-1).ids.at(-1)')+'"]')
 assert not p.locator('.finale').count()
 p.click('#view [data-k="next"]')
 assert played().endswith('/sk/ui.finale.mp3')
 assert p.locator('.finale-window').count()==149
 p.click('#view [data-home]')
 p.wait_for_selector('#view',state='hidden')
 assert p.evaluate('testAudio.paused')
 open_panel()
 p.check('input[name=listening][value="0"]')
 close()
 p.evaluate('played.length=0')
 p.click('#replay button')
 assert p.locator('.finale q').is_visible()
 assert p.evaluate('testAudio.paused && !played.length')
 print('Voiced master key, stop and muted replay OK',flush=True)
if __name__=='__main__':b.run(test)
