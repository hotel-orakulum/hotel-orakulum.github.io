// The final tableau is a view of the same floors as the lobby, from the street.
window.HotelFinale = function hotelFinale(elemir, floors, keyName, text, voiceMarkup = '') {
  const escape = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const rows = floors.map(({ ids }, i) => {
    const spacing = Math.min(24, 268 / ids.length);
    const windows = ids.map((_, j) => {
      const x = (j - (ids.length - 1) / 2) * spacing;
      return `<path class="finale-window" transform="translate(${x.toFixed(1)} 0)" d="M-5 0v-10a5 5 0 0 1 10 0V0Z"/>`;
    });
    return `<g transform="translate(165 ${270 - 21 * i})">
      <path fill="#d95f45" d="M-143 2h286v3h-286z"/>
      <g class="finale-light" style="--floor:${i}" fill="#ffe27a">${windows.join('')}</g>
    </g>`;
  }).join('');

  // The key moves independently from the tray so its bow stays clear of the face.
  return `<section class="finale">
    <h2>${escape(keyName)}</h2>
    <svg class="finale-art" viewBox="0 0 600 360" aria-hidden="true">
      <defs>
        <linearGradient id="finale-brass" x1="0" y1="0" x2="0.3" y2="1">
          <stop stop-color="#fff5bf"/><stop offset=".48" stop-color="#ffe27a"/>
          <stop offset="1" stop-color="#ffb63d"/>
        </linearGradient>
        <path id="finale-star" d="M0-12Q1-1 9 0Q1 1 0 12Q-1 1-9 0Q-1-1 0-12" fill="#fff5d9"/>
        <g id="finale-key">
          <path fill-rule="evenodd" d="M-26 0a26 26 0 1 1 52 0a26 26 0 1 1-52 0M-16 0a16 16 0 1 1 32 0a16 16 0 1 1-32 0"/>
          <path d="M23-6h9v-4h7v4h50v26H78V6h-9v10h-9V6H39v4h-7V6h-9Z"/>
        </g>
        <g id="finale-sconce">
          <path fill="#832e40" d="M-4 0h8v24h-8z"/><circle r="8" fill="#ffe27a"/><circle r="4" fill="#fff5e6"/>
        </g>
      </defs>
      <circle cx="500" cy="113" r="84" fill="#e6cfae"/>
      <circle cx="492" cy="105" r="76" fill="#f7e4c8"/>
      <use href="#finale-star" transform="translate(51 16) scale(.7)"/>
      <use href="#finale-star" transform="translate(359 67)"/>
      <use href="#finale-star" transform="translate(585 47) scale(.65)"/>
      <path stroke="#fff5e6" stroke-width="3" stroke-linecap="round" d="M19 30h0M307 10h0M391 26h0M332 114h0M570 20h0M580 200h0M598 96h0"/>
      <path fill="#d95f45" d="M22 44V33h43V23h53V12h94v11h53v10h43v11Z"/>
      <path stroke="#ffe27a" stroke-width="3" d="M31 34h27m14-10h39m14-11h80m14 11h39m14 10h27"/>
      <path fill="#f0785a" d="M22 41h286v305H22z"/>
      <path fill="#ab3b3e" d="M308 41l9 9v296h-9z"/>
      ${rows}
      <path fill="#ffe27a" d="M127 294h76v52h-76z"/>
      <path fill="#f9b734" d="M185 294h18v52h-18z"/>
      <path stroke="#d95f45" stroke-width="3" d="M165 295v51"/>
      <path fill="#fff5e6" d="M115 280h100l12 18H103z"/>
      <path fill="#8d2f4b" d="M126 280h16l-5 18h-19zM157 280h16l1 18h-18zM188 280h16l8 18h-19z"/>
      <path stroke="#592036" stroke-width="4" d="M103 298h124"/>
      <circle cx="158" cy="322" r="2.5" fill="#2b0f1d"/><circle cx="172" cy="322" r="2.5" fill="#2b0f1d"/>
      <use href="#finale-sconce" x="76" y="303"/><use href="#finale-sconce" x="254" y="303"/>
      <g transform="translate(334 26) scale(1.6)">${elemir('', 'ok')}</g>
      <g transform="translate(350 188)">
        <g class="finale-offer">
          <use href="#finale-key" y="4" fill="#b9702b"/>
          <use href="#finale-key" fill="url(#finale-brass)"/>
          <path d="M-20 1A20 20 0 0 1 0-20M45-2h38" stroke="#fff8d5" stroke-width="3" fill="none" stroke-linecap="round"/>
          <g class="finale-glint">
            <use href="#finale-star" x="-14" y="-17"/>
            <use href="#finale-star" transform="translate(71 -9) scale(.7)"/>
          </g>
        </g>
      </g>
      <path d="M7 346h586" stroke="#2b0f1d" stroke-width="7" stroke-linecap="round"/>
      <path d="M132 344h66l13 13h-92z" fill="#8d2f4b"/>
      <path d="M137 344l-11 13m67-13 11 13" stroke="#ffe27a" stroke-width="2"/>
    </svg>
    <p><q>${escape(text)}</q>${voiceMarkup}</p>
  </section>`;
};
