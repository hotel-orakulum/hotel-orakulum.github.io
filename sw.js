const VERSION = 'orakulum-1.8.1';
const PREVIOUS = 'orakulum-1.8.0';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'catalogue.js', 'sk.js', 'en.js', 'cs.js',
  'journey-i18n.js', 'finale.js', 'finale.css',
  'speech.css', 'speech-i18n.js', 'speech-index.js', 'speech.js',
  'awards.css', 'awards-i18n.js', 'awards-art.js', 'awards.js',
  'de.js', 'pl.js', 'fr.js', 'es.js', 'hu.js', 'it.js', 'el.js',
  'bg.js', 'da.js', 'et.js', 'fi.js', 'hr.js', 'lt.js',
  'lv.js', 'nl.js', 'pt.js', 'ro.js', 'sl.js', 'sv.js',
  'manifest.webmanifest', 'manifest-en.webmanifest', 'manifest-cs.webmanifest',
  'manifest-de.webmanifest', 'manifest-pl.webmanifest', 'manifest-fr.webmanifest',
  'manifest-es.webmanifest', 'manifest-hu.webmanifest', 'manifest-it.webmanifest',
  'manifest-el.webmanifest',
  'manifest-bg.webmanifest', 'manifest-da.webmanifest', 'manifest-et.webmanifest',
  'manifest-fi.webmanifest', 'manifest-hr.webmanifest',
  'manifest-lt.webmanifest', 'manifest-lv.webmanifest',
  'manifest-nl.webmanifest', 'manifest-pt.webmanifest', 'manifest-ro.webmanifest',
  'manifest-sl.webmanifest', 'manifest-sv.webmanifest',
  'fonts/jost-latin-wght-normal.woff2', 'fonts/jost-latin-ext-wght-normal.woff2',
  'fonts/limelight-latin-400-normal.woff2', 'fonts/limelight-latin-ext-400-normal.woff2',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png'];

// The hotel guide is available offline in the same languages as the game.
const guide = ['about/', 'about/about.css', 'about/hotel.svg', 'about/about.js', 'about/breakfast.mp3', 'about/breakfast-sk.mp3', 'about/breakfast-es.mp3',
  ...FILES.filter(f => /^[a-z]{2}\.js$/.test(f) && f !== 'sw.js').map(f => 'about/' + f.slice(0, 2) + '/')];
FILES.push(...guide);
const samples = new Set(guide.filter(f => f.endsWith('.mp3')).map(f => new URL(f, self.registration.scope).pathname));

// Reject a mixed release while a CDN is still serving an older file.
const UPDATED_SCRIPTS = {
  "journey-i18n.js": "053b6840f9c2d36700f771fd1c9ac41242977403f285915ec2209b242a8ae88d",
  "finale.js": "360be7d464906144db2a090a2adde6b236553903e16fbf89f07d650651262c58",
  "finale.css": "bb2ecb1d0c820759ac1ab4a9798267934cbdc2d21db7644f90fac5d42705cd83",
  "awards.css": "ede635c2eb88e373b0a3912c2cf323db42536f7db23288224d93faf899127fbf",
  "awards-art.js": "f2cfb643013794370fc1aac8ec29c0971dba55c3747ad5fbb1a5660e677706d1",
  "about/hotel.svg": "a15f27769dd9835cd54b9979862825969961d835632927d8eed14c1c77307d6f",
  "awards.js": "5d4da2c14cc83de689ddf6e29ed2f30bd4588d25fc801dc033f08bb21e5cb63d",
  "app.js": "1525f47fa100c4ab36261487ed31c266e971dc1ea2c13251c6a7a9ed07e73787",
  "speech.js": "c176633e7d2dd986734a2834ac7688b62e49365ca2cffcb5aea8a70e7f0c10de",
  "speech-index.js": "5f8c79cf3ca2f26e713be527cd96071a46b1084a52da45b2c235a261605eb747",
  "style.css": "f57b150c904d49e0dd764c21aa7e8e93ac5574a463166d656c7f37c8c484ca00",
  "bg.js": "2bdf89769598f2f077942fbae6a06af4aa6bb659ee30b35337a56b4211c4cae6",
  "cs.js": "c055977a12592db581863cb76fa49131d9641223a9bfb848a65be836dc156b54",
  "da.js": "d6b44e8247744e3568ccd4eb969de3d9607b4143772b8072131e344ef97a8fdc",
  "de.js": "13bf8047f59a33efcb1dd8dddbff0919d00405777a1cf150dea268ed541f44e2",
  "el.js": "ae8c49f42dcdf5e858b8f99c6da68acb6ddcc42d1e48d51c01660a16f0de36c8",
  "en.js": "5b08843e40da4758e55d0f29098d7ae93f30c948ffbc499e0a0f5052c25a727b",
  "es.js": "e81065fee2e352d280703d05258423b920399db29bbee230cfd5ad36ea44ab5a",
  "et.js": "87a7fdfe604c24ec44ff0938f529ad226ad51d3a6034e8a6fd655367a47a94ce",
  "fi.js": "dae52322f34a8c73dabf2c92d622d233049b1dcf5a23225ea8a2f0e1f529d2f1",
  "fr.js": "c797f08516e0f7dd3d019d3316f089eb07eb45b7b4856d3d7324c4a863135d5c",
  "hr.js": "945b12b8459f72e1762d2aeb2f05bad0ffb0f637b81ba146834038fd59f7a803",
  "hu.js": "5fae577a060ce2ae1f3964bf80c247ef134a1b378568f8073e8aab194bb0eae8",
  "it.js": "24ea55f2dfaa22202ff6d47ae057cbc3e64772d177939c2f85a27bf6abd4ceca",
  "lt.js": "400d49d54f4feaab891a879132f0aa9c41b8b1a21d5f16708e8de4f7ae3820d5",
  "lv.js": "5f7241511eb15678bce5d8195f123c62dd78e7b1200be5080ab9b96ccfe5369c",
  "nl.js": "362c8d06208d92ad4e273fd4d43c8e724aeafb5f8aaf5dad409ab823b689e09e",
  "pl.js": "3a1bcb0f4b3070c2ce949562c55f490709e9e7d637f5481ba38b16c0ae198db9",
  "pt.js": "b70541eb2a98f662b40ee91a3bad1c3f9d81bfe32da1307494808c4197f6bc79",
  "ro.js": "939959e83604e68c2c6ffbbac799aee1e79337c59907644fa3a51bca5286817f",
  "sk.js": "6f11bd8296d06ad37b84f1ae68bf7825fd9a6daddf47ca8dd665403ddd01d8b1",
  "sl.js": "858b168fef62747fe680e17a0bca3a3b704b23b96437047cb56869d3aff08a43",
  "sv.js": "c89704856c3313ff86cb10611f1a1151e518c38261bc934af04790307424c4ad",
  "awards-i18n.js": "2bcb91f5d86dd778339046d5059bdafc7b89ebd47cc5ee7f0e6313c892dd8f67",
  "speech-i18n.js": "2be9281d82849b6b52e6d6e4d0e790373c5e45c5fd961fd5e47c4d11963c27bf",
  "about/es/": "bd623d673ccdc1a63c2aa4513e217ca4990b90a89114ba37b0e69b0c0a496e13",
  "index.html": "77ac257499ad0dfaef0da943428dc76d0652033ef8e53c77bd54afc899d3fb19",
  "./": "77ac257499ad0dfaef0da943428dc76d0652033ef8e53c77bd54afc899d3fb19",
  "about/": "34975eef9b56b1d50e6db9bd6f5bf737cbaea61c13525d79b7b6f27bdde50176",
  "about/about.js": "d8285d5a640c804931951812e1709ea53bbba9a4ebc880c6b8d3c13bdd3d2f76",
  "about/breakfast-es.mp3": "9493d0b7bed660e9c7c46e2790081c5e95c9df99c91a4305e41ce234a82c2e57",
  "speech.css": "4c1913e1f2d052ae4f57d7455f20dbbb2c5d8550fb9ca5055ed0c2dfa3f7a02d",
  "about/sk/": "51b870e4fe3997bb8efb5625fee382adbfaeb63b572951d4ccfbc251ed1c6f6b",
  "about/pt/": "9b4364d4391fea02473d0f02392ec96715d89ee6b5b76e805924216ce25b2663",
  "about/nl/": "d8d67f739a2ee0dbcf55716c00ac0e1f8906dd9c81b88f7eca30c71b7d11e96d",
  "about/lt/": "e69fb95c099cb78c2952c6d5441dbca60a50b727a70af963275053bd90978bac",
  "about/bg/": "53cd7bc7294bd3b9ba9ea206dd24ebf1e725bdaaa1e1c89eb4e5a765320e5a23",
  "about/sv/": "ab833738f434be68bd5e49f325d5c5aa05b558b032c4cbc44dc605edf2134c80",
  "about/hu/": "2869b9ffcfcb75e037bb4f006de955ba995bdde756e27c03683c470abc463e71",
  "about/it/": "0a254ac0014633d8fdd5c3038475fc14417b35e1dc141f2fac120c425ae7d1b5",
  "about/fr/": "82d8b60292bb5aeb00d8940089d566ad350d60dde53a75f2817d5ba8286e4d3d",
  "about/sl/": "cbf5a992fae292b819ebb7c8212bad0bd24681f9a668c96dcdd8208b51615a7b",
  "about/en/": "64cfe21d9972b79c68f450c32dd54fe1a34acaf954037ededb9c46eaa50b5242",
  "about/da/": "f7d2d9e857ccf46ec317c293f4360e5751d9355bd84c9eeccebb2253cec17605",
  "about/el/": "4ac546b3f81f03f22d185cc09d7d4ed7395e5ed5d26c10a1c9abb30277d6650e",
  "about/pl/": "64f54da1a06b2f7aee147e6437ad4077cc0555ac1a691f4191acde9b910904e3",
  "about/ro/": "202b3724964a8d1fc3b2df06bda036bf41ce216b7ec003c46192b21e05211a87",
  "about/hr/": "4a6463c7fd3e4398b3ecbd64f3e99a77a347c3da9654c26387b15b9fc849d3ca",
  "about/de/": "753e0106a9c8159a52cf8f95d7da454b3417b01c141cb04a81eebeedda90e0a2",
  "about/fi/": "29404161c0ded067ced37ee1deab84ac85a71e6f5c352d7c0169e5fe502fa256",
  "about/cs/": "4ae866ce9c1f7b3d99d7c688dc555b6e878228bd59919a4ed8f753de57070d67",
  "about/et/": "71c4d740697fc4b7a42196429dc3b4e52fe9f21f5ffa59fc1f7069e02c91cd5d",
  "about/lv/": "1a42db33f5247782b18bb4a319fa9ffa2ec4ee94a1e59414d1666de77568c8e2"
};
const AUDIO_UPDATES = [
  // Add the finale only to tracks with the corresponding greeting pack.
  ["b75ce4fb3c04012e0870", "6a8cd986526e05a14784c01c8adf6a3d56dac4899073a1145ea3d74eb6894f54", 54189],
  ["304be6baf4516d7a6d3b", "23b62d2fc68cacde28baf18690fdecc402da478519a7264b3df5b06890907964", 55341],
  ["0c8c188b95dbe0c4df6e", "c1f332af7e2962ef575d94bc5fb42ad0c40d60e81d32a25fa2a190cd5f34f579", 52845],
  ["8e7e83f742370900b2ba", "2d486bf35083f46c277e0b56887c1119c4d967f22b8b977b9ac2678b92dc880a", 310668],
  ["e81905271dfe867b197d", "70eade178cf59cc6df7dc1b227ec9032639a50c02a9a82c17cdbae0c0d9fae67", 399904],
  ["52eef1eebbb6705f20fb", "4fb7a24cb0a16795668df87732ce702b6abfefc56cb1d18c4ca9e1d449e0ad90", 414540],
  ["4dc57d5272d137af5ff6", "f1f9664c0bfd93114ba9e3f79cd4fa93c9ec21074bcc1543e85fc1a752d86702", 327240],
  ["149ef4f1a9cef8403e5c", "f3983e66c06080f9a2e2ed6aadbef585e793b59f52e495ee9158d42781621344", 380364],
  ["51799a917d212bfd7101", "3bf66eacf9f14b655ea69b55fa4f9469422e0fe3ce3cf5b46d9cef97ff1497b8", 371060],
  ["ff7f97106f48ac8f0708", "9a31d4ee3e81b2ac94bdcf534005c7880a8cab27d8a63a621885434543f3faf1", 344816],
  ["abde847b224d43def1f2", "483655103659192562138c101eab51d012cb7c5487b817908254501372b8f70a", 424688],
  ["bdec7f7f528b9f6dd19d", "009a31f6043d7d04c58487757f3f5cc54b20a0c392ba214bcc15ade014ef9fa4", 342556],
  ["20b64f0ef036ed084ee2", "d94504e7f7b7a70bf70a81da8171e93783a3f3048c32356e8ec4badd88696c10", 322012],
  ["610c80c9df6fb714b863", "4167ee748233d4eb4a1e57f8613d7cb6998db3d359955adcc8e17294eebfd18f", 380764],
  ["48dbf8333afaccc21973", "ea9c240f62bfb8b3cf184085b88473005a77e76dfa7e6eacd79ddffd4b2736c1", 376776],
  ["c6e7d993b57fae760627", "67c9da2633a0e156508febdc1cad8318e50a73c6de32d64a3e55f74984fbe906", 343220],
  ["459aa6d295541a1a0bd5", "e58e1af9e8efece2547de2143c2d76562698e1391e8348d8e4bcb4bf9c940b20", 358876],
  ["67b119c0033833ca49d1", "fac4f8c739aa7a81006eea65c3f3b8dadc68f22ef878689a82b3b24313365dee", 402208],
  ["02d3a622e1fd2591a744", "c8979558df1325f5dde298908164fbee0ba62bda2ce7b5ef17d586f1f5f84aec", 409948]
];

async function digest(data) {
  const hash = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hash), x => x.toString(16).padStart(2,'0')).join('');
}

async function refreshNarration(signal) {
  const key = 'hotel-speech:' + new URL(self.registration.scope).pathname;
  if (!await caches.has(key)) return;
  const audio = await caches.open(key);
  const url = hash => new URL('speech/' + hash.slice(0,20) + '.bin', self.registration.scope).href;
  const stored = new Set((await audio.keys()).map(req => req.url));
  // Download only successors of packs this player already has. Keep the older
  // packs available to running tabs and a possible rollback.
  const queue = AUDIO_UPDATES.filter(([old]) => stored.has(url(old)));
  async function worker() {
    while (queue.length) {
      const [old, hash, size] = queue.shift();
      const next = url(hash);
      const valid = async data => data.byteLength === size && await digest(data) === hash;
      const hit = await audio.match(next);
      if (hit && await valid(await hit.arrayBuffer())) continue;
      const response = await fetch(next, { cache: 'no-store', signal });
      if (!response.ok) throw Error('Narration download failed');
      const data = await response.arrayBuffer();
      if (!await valid(data)) throw Error('Incomplete narration');
      if (await audio.match(url(old))) await audio.put(next, new Response(data));
    }
  }
  await Promise.all([worker(), worker()]);
}

async function installRelease() {
  const cache = await caches.open(VERSION);
  await cache.addAll(FILES.map(f => new Request(f, { cache: 'reload' })));
  await Promise.all(Object.entries(UPDATED_SCRIPTS).map(async ([file, sha]) => {
    const response = await cache.match(file);
    if (!response || await digest(await response.arrayBuffer()) !== sha) throw Error('Stale ' + file);
  }));
  await refreshNarration();
}

self.addEventListener('install', e => e.waitUntil((async () => {
  const created = !await caches.has(VERSION);
  try {
    await installRelease();
  } catch (error) {
    // WebKit can miss entries when addAll retries into a partial cache.
    // Only discard the shell created by this installation attempt.
    if (created) await caches.delete(VERSION);
    throw error;
  }
})()));

// The old page can finish another download *after* installation and discard
// packs it doesn't recognise. In that case keep a complete working release
// until a navigation with connectivity can finish the switch.
let selected;
async function activateRelease() {
  if (await caches.has(PREVIOUS)) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    try {
      await refreshNarration(controller.signal);
    } catch {
      return PREVIOUS;
    } finally {
      clearTimeout(timeout);
    }
  }
  await caches.keys().then(keys => Promise.all(keys.filter(k =>
    k !== VERSION && /^orakulum-\d+(?:\.\d+){1,3}$/.test(k)
  ).map(k => caches.delete(k))));
  return VERSION;
}

self.addEventListener('activate', e => {
  selected = activateRelease();
  e.waitUntil(selected.then(() => self.clients.claim()));
});

async function releaseFor(navigate) {
  selected ??= caches.has(PREVIOUS).then(kept => kept ? PREVIOUS : VERSION);
  const current = selected;
  if (navigate && await current === PREVIOUS && selected === current) selected = activateRelease();
  return selected;
}

self.addEventListener('message', e => {
  if (e.data !== 'skip') return;
  // A second tab may still show the update button after the first activated us.
  // Refresh only the window that explicitly asked, never an in-progress round elsewhere.
  if (self.serviceWorker?.state === 'activated' && e.source?.type === 'window') {
    const target = new URL(e.source.url);
    if (!target.href.startsWith(self.registration.scope)) return;
    target.searchParams.delete('lang');
    target.searchParams.delete('awards');
    e.waitUntil(e.source.navigate(target.href));
  } else {
    e.waitUntil(self.skipWaiting());
  }
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  // A shared page has its own localized content and must never return the game shell.
  if (url.href.startsWith(new URL('share/', self.registration.scope).href)) return;
  if (url.href.startsWith(new URL('speech/', self.registration.scope).href)) return;
  const about = new URL('about/', self.registration.scope);
  const isGuide = url.href.startsWith(about.href) || url.pathname === about.pathname.slice(0, -1);
  const want = e.request.mode === 'navigate' && !isGuide ? './' : e.request;
  // Pages varies by Accept-Encoding. Only the three fixed guide MP3s have
  // identical decoded bytes for the precache fetch and the player's range request.
  const options = { ignoreSearch: true, ignoreVary: samples.has(url.pathname) };
  e.respondWith(releaseFor(e.request.mode === 'navigate').then(v => caches.open(v)).then(c => c.match(want, options)).then(hit => hit || fetch(e.request)));
});
