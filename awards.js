window.HotelAwards = function createAwards({
  view, show, elemir, escapeHtml: esc, context, active,
  journey, stages, master, journeyText
}) {
  const brand = 'hotel-orakulum.eu';
  const shareRoot = new URL('https://hotel-orakulum.eu/about/');
  const metals = ['#ca8959','#9cabb8','#d59f2a','#b0cdd1','#f0c66c'];
  const roman = ['I', 'II', 'III', 'IV', 'V'];
  const copy = () => HOTEL.awards[context().language];
  const key = color => `<svg class="aw-key" viewBox="0 0 30 58" fill="none" stroke="${color}" stroke-width="4" aria-hidden="true">
    <circle cx="15" cy="14" r="10"/><path d="M15 24V56M15 43H26M15 53H23"/></svg>`;
  const icon = path => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  const send = icon('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4"/>');
  const lock = icon('<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/>');
  const download = icon('<path d="M4 16v4h16v-4M12 3v12m-5-5 5 5 5-5"/>');
  const $ = sel => view.querySelector(sel);
  function entry({keys}) {
    const u = copy(), count = keys.filter(Boolean).length;
    return `<button data-awards="keys">${key(metals[keys.lastIndexOf(true)] || 'currentColor')}<span>${u.heading}</span><b>${count}/5</b></button>
      <button data-awards="game" aria-label="${u.game}" title="${u.game}">${send}</button>`;
  }

  function result(before, {keys, complete}) {
    if (!before) return '';
    const u = copy();
    const won = keys.flatMap((ok,i) => ok && !before[i] ? [i] : []);
    if (!won.length) return '';
    return `<button class="aw-won" data-awards="${complete ? 5 : won[0]}">
      ${key(metals[won[0]])}<span>${u.newKey}<strong>${won.map(i => u.k[i]).join(' · ')}</strong>
      ${complete ? u.t[5] + ' · ' : ''}${u.open}</span><span aria-hidden="true">›</span></button>`;
  }

  function initial(mode) {
    const {keys, complete} = journey();
    const stage = /^[0-5]$/.test(mode) ? +mode :
      complete ? 5 : Math.max(0, keys.lastIndexOf(true));
    return { k: 'awards', kind: mode === 'game' ? 'game' : 'cert', stage, previous: stage === 5 ? 4 : stage,
      name: '', date: new Date() };
  }

  function syllabus(group, u) {
    const { terms, FLOORS, language } = context();
    const selection = group === 5 ? [0,1,2,3,4] : [group];
    return `<details class="aw-index" data-group="aw-index"><summary>${u.areas[0]}</summary>
      ${selection.map(i => `<section>
        <h3>${u.t[i]}</h3><p>${u.areas[i + 1]}</p>
        ${stages[i].map(n => {
          const f = FLOORS[n - 1];
          return `<details data-group="aw-${n}"><summary>${esc(f.sec)}</summary>
            <ul>${f.ids.map(id => {
              const {label, en} = terms[id];
              const local = language !== 'en' && label && label.toLowerCase() !== en.toLowerCase();
              return `<li>${local ? `<span>${esc(label)}</span>` : ''}<span lang="en">${esc(en)}</span></li>`;
            }).join('')}</ul></details>`;
        }).join('')}</section>`).join('')}</details>`;
  }

  function rack(s, u, {keys, complete}) {
    const i = s.stage, full = i === 5;
    return `<div class="aw-keys" role="group" aria-label="${esc(u.unlocked)}">
      ${keys.map((has, j) => `<button data-stage="${j}" data-locked="${!has}" aria-pressed="${j === i}"
        aria-label="${esc(`${u.stage} ${roman[j]} · ${u.k[j]} · ${has ? u.unlocked : u.locked}`)}">
        ${key(has ? metals[j] : 'currentColor')}
        <span>${u.k[j]}</span><b>${roman[j]}</b>${has ? '' : lock}</button>`).join('')}</div>
      <div class="aw-meta">
        <span>${full ? u.t[5] : `${u.stage} ${roman[i]} · ${u.k[i]}`}</span>
        <button data-full aria-pressed="${full}">${complete ? '' : lock}${u.all}</button>
      </div>`;
  }

  function locked(i, u, {keys, current, rows, milestones}) {
    const full = i === 5;
    const count = full ? keys.filter(Boolean).length : milestones[i].count;
    const total = full ? keys.length : milestones[i].total;
    const floors = full ? [] : stages[i].slice();
    if (i === master && !floors.includes(current.n)) floors.unshift(current.n);
    return `<section class="aw-locked">
      <div>${lock}${u.locked}</div><h3>${u.t[i]}</h3>
      <div class="aw-count"><progress max="${total}" value="${count}" aria-label="${esc(u.t[i])}"></progress><b>${count} / ${total}</b></div>
      <p>${full ? u.fullRule : i === master ? journeyText('needAll') : u.rule}</p>
      ${full ? '' : `<div class="aw-floors">${floors.map(n => {
        const f = context().FLOORS[n - 1];
        const row = rows[n - 1];
        return `<button data-floor="${n}"><span>${n}. ${esc(f.name)}</span><b>${row.open ? row.count + ' / ' + f.ids.length : journeyText('locked')}</b> ›</button>`;
      }).join('')}</div>`}
    </section>`;
  }

  function editor(game, u) {
    return `<div class="aw-editor">
      <canvas class="aw-canvas" role="img"></canvas>
      ${game ? '' : `<div class="aw-person">
        <input id="aw-name" type="text" autocomplete="off" dir="auto" maxlength="64" spellcheck="false"
          placeholder="${esc(u.who)}" aria-label="${esc(u.who)}" aria-describedby="aw-privacy">
        <small id="aw-privacy">${u.privacy}</small>
      </div>`}
      <div class="aw-actions">
        <button data-save disabled>${download}${u.save}</button>
        ${game ? `<button data-share-game>${send}${navigator.share ? u.linkShare : u.link}</button>` : ''}
      </div>
      <div class="aw-status" role="status"></div>
      ${game ? '<p class="aw-link" hidden></p>' : ''}
      <button data-retry hidden>${u.retry}</button>
    </div>`;
  }

  function render(focus) {
    const s = active(), u = copy(), game = s.kind === 'game', i = s.stage;
    const route = journey();
    const available = game || (i === 5 ? route.complete : route.keys[i]);
    const label = u.heading;
    show(`<span class="ti">${label}</span>`, `<div class="aw-panel">
      <div class="aw-tabs" role="group" aria-label="${esc(u.preview)}">
        <button data-kind="cert" aria-pressed="${!game}">${u.tab}</button>
        <button data-kind="game" aria-pressed="${game}">${u.game}</button>
      </div>
      ${game ? '' : rack(s, u, route)}
      ${available ? editor(game, u) : locked(i, u, route)}
      ${syllabus(game ? 5 : i, u)}
    </div>`);
    if (game) bindGameLink(u);
    if (available) bindImage(s, u, route.keys);
    if (focus) $(focus)?.focus({ preventScroll: true });
  }

  // This action never receives the certificate, the player's name or their progress.
  function bindGameLink(u) {
    const url = new URL(context().language + '/', shareRoot).href;
    const link = $('.aw-link'), status = $('.aw-status');
    $('[data-share-game]').onclick = async () => {
      link.hidden = true;
      status.textContent = '';
      try {
        if (navigator.share && (!navigator.canShare || navigator.canShare({url}))) {
          await navigator.share({url});
          return;
        }
      } catch (e) {
        if (e?.name === 'AbortError') return;
      }
      try {
        await navigator.clipboard.writeText(url);
        status.textContent = u.copied;
      } catch {
        if (!link.isConnected) return;
        link.textContent = url;
        link.hidden = false;
        const range = document.createRange();
        range.selectNodeContents(link);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
    };
  }

  function bindImage(s, u, keys) {
    const { language: lang, pack } = context();
    const {kind, stage: i} = s;
    const game = kind === 'game', full = i === 5, stage = Math.min(i + 1, 5);
    const canvas = $('.aw-canvas'), person = $('#aw-name'), save = $('[data-save]');
    const status = $('.aw-status'), retry = $('[data-retry]');
    const title = game ? 'Hotel Orákulum' : u.t[i];
    const date = new Intl.DateTimeFormat(pack.locale, {day:'numeric', month:'long', year:'numeric'}).format(s.date);
    const filename = game ? `hotel-orakulum-${lang}.png` :
      `hotel-orakulum-${i === 5 ? 'I-V' : roman[i]}-${lang}-cert.png`;
    const caption = full ? (u.fullCert || u.cert + ' · ' + u.all) : u.cert;
    const key = u.k[stage - 1];
    // Reopening an earlier award shows the collection up to that milestone.
    // Older saves can have gaps, so never infer earned keys from the number.
    const options = game ? {kind, ui:u, brand, character:elemir('key', 'ok')} :
      {kind, title, stage, full, caption, key, date, of:u.of, keys:keys.slice(0, stage)};
    let revision = 0, timer, image;
    function prepare(delay = 0) {
      const current = ++revision;
      clearTimeout(timer);
      image = undefined;
      save.disabled = true;
      retry.hidden = true;
      status.textContent = '';
      const name = game ? '' : s.name.trim().replace(/\s+/g,' ');
      const description = game ? [u.teaser, title] :
        ['Hotel Orákulum', caption, title, name, date, [stage, u.of, 5].join(' '), key];
      canvas.setAttribute('aria-label', description.filter(Boolean).join(' · '));
      timer = setTimeout(async () => {
        if (!canvas.isConnected) return;
        try {
          await window.HotelArt.draw(canvas, {...options, name});
          if (!canvas.isConnected || current !== revision) return;
          const png = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
          if (!canvas.isConnected || current !== revision) return;
          if (!png) throw Error('export');
          image = png;
          save.disabled = false;
        } catch {
          if (current !== revision) return;
          status.textContent = u.error;
          retry.hidden = false;
        }
      }, delay);
    }
    if (person) {
      person.value = s.name;
      person.oninput = () => { s.name = person.value; prepare(100); };
    }
    retry.onclick = () => prepare();
    save.onclick = () => {
      if (!image) return;
      const obj = URL.createObjectURL(image);
      const a = Object.assign(document.createElement('a'), {href:obj, download:filename});
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(obj), 60000);
    };
    prepare();
  }

  view.addEventListener('click', event => {
    const s = active();
    if (s?.k !== 'awards') return;
    const button = event.target.closest('button');
    if (!button) return;
    const d = button.dataset;
    if (d.kind) {
      if (s.kind === d.kind) return;
      s.kind = d.kind;
      render(`[data-kind="${s.kind}"]`);
    } else if (d.stage != null) {
      s.stage = Number(d.stage);
      render(`[data-stage="${s.stage}"]`);
    } else if (d.full != null) {
      if (s.stage === 5) s.stage = s.previous;
      else { s.previous = s.stage; s.stage = 5; }
      render('[data-full]');
    }
  });
  return { entry, result, initial, render };
};
