#!/usr/bin/env node
/**
 * build-film-sheets.mjs — one-screen press sheets for curators and festivals.
 *
 * Writes public/aifilmstudio/<slug>/index.html for every film in FILMS. Every fact here comes
 * from the film's own record in cto-aipa (docs/atuona/FILM7_PARADISE_IS_COMPILED.md,
 * docs/atuona/FILM8_2026-09-22.md) and the published file itself (ffprobe duration). Stills are
 * frames of the published film, chosen by hand: implied, never explicit.
 *
 * Authorship line, on purpose: the poems, the direction and the edit are the artist's; AI renders
 * the image, the motion and the voice. Keep the credits saying exactly that.
 *
 * Usage: node scripts/build-film-sheets.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const SITE = 'https://atuona.xyz';
const FILMS_BASE = 'https://webhook.aideazz.xyz/cto/films/';

const FILMS = [
  {
    slug: 'dolls-postmortems',
    mood: 'For adults only (18+): nudity and desire, shown as art.',
    english: ' The English was written with AI help and approved by the poet. Each fragment opens in the vault.',
    poemsHeading: 'Fragments in the film',
    title: 'Dolls’ Postmortems',
    file: 'dolls-postmortems-2026-12-20T18-06-41.mp4',
    seconds: 244,
    released: '2026-12-17',
    number: 11,
    logline: 'A doll learns to dance, and one long night follows her: a staircase, a fire, a kiss in a museum, a salon on a fish’s fin, until four bodies run into the ocean and the world ends in a painting.',
    synopsis: [
      'It opens on the letter A, the artist’s own drawing, and a doll on a pole. Kira, Mila, Ule and Jean-Marc pass through a spiral staircase, a fire that will not burn out, a kiss in a museum under her drawing Wallland, a window over the sea and her painting of hooks, into a private salon whose sofa ends in a fish’s fin.',
      'The night closes on a pole dance, a run into the ocean and her painting Apocalipsed: “Apocalypse, in a brand-new deal. Smoke without fire — it happens!” Then every stanza returns in Russian, typed on black, each with the number of its fragment in the vault.',
    ],
    poems: [
      ['#082', 'Landing', 'ATUONA'],
      ['#012', 'Ветлицкой', 'ATUONA'],
      ['#017', 'Guest', 'ATUONA'],
      ['#031', 'Сам собою', 'ATUONA'],
      ['#039', 'Когда застенье', 'ATUONA'],
      ['#003', 'Atuona', 'ATUONA'],
      ['#036', 'Азимут', 'ATUONA'],
      ['#047', 'Лабиринты зрачков', 'ATUONA'],
      ['#019', 'Апокалипсис', 'ATUONA'],
    ],
    credits: [
      ['Fragments, direction, edit', 'Elena Revicheva (pen name Kira Velerevich)'],
      ['Her artworks in the film', 'The letter A, Wallland, the hooks, Apocalipsed: never redrawn by an engine; every glitch, double, rack focus and light on them is pixel math'],
      ['Characters', 'Kira, Mila, Ule and Jean-Marc'],
      ['Image', 'Stills: Seedream v5 Pro (Venice, Replicate)'],
      ['Motion', 'Seedance 2.5 and Kling'],
      ['Voice', 'OpenAI tts-1 (onyx), the studio’s narrator'],
      ['Music', 'Four original tracks built for the film from CC0 recordings of human musicians (strings, voices, duduk, hand drums, metal) with synthesized drums and bass: a trip-hop confession, an electro-house staircase, a heartbeat ritual and an Afro-house tide'],
      ['Text and glitch', 'Every stanza in English, typed into a PowerShell session with the voice; at the end every stanza in Russian, each with its fragment number'],
    ],
    specs: 'English voice · English and Russian text · 16:9 · stereo · 1080p master',
    stills: [],
  },
  {
    slug: 'mortal-kombat',
    english: ' The English was revised with AI help and approved by the poet. The fragment opens in the vault.',
    poemsHeading: 'Fragment in the film',
    title: 'Mortal Kombat',
    file: 'mortal-kombat-2026-12-14T23-55-00.mp4',
    seconds: 448,
    released: '2026-12-11',
    number: 10,
    logline: 'A birthday in a Panama downpour: a woman at war with herself, with memory and with one man, until she simply rises.',
    synopsis: [
      'Kira walks under the rain in Panama and wants to be a child in her mother’s arms again. The fragment moves from “you” to “I” to “we”: the flight, the closed door, the club, the hotel room, the oncoming lane, and a crash that breaks the screen itself.',
      'It ends on Gauguin’s Nevermore: the painting’s story, then the whole fragment in Russian, typed across the canvas line by line.',
    ],
    poems: [
      ['#101', 'МОРТАЛ КОМБАТ', 'ATUONA'],
    ],
    credits: [
      ['Fragment, direction, edit', 'Elena Revicheva (pen name Kira Velerevich)'],
      ['Characters', 'Kira; her mother; Ule, a Norwegian collector; Mila and Jean-Marc'],
      ['Image', 'Keyframes from the cast’s reference portraits: Seedream v5 Pro, some edits by Nano Banana (Venice)'],
      ['Motion', 'Kling O3 Pro · a few shots by Seedance 2.5 and Wan 3.0 (Venice)'],
      ['Voice', 'OpenAI tts-1 (onyx), the studio’s narrator'],
      ['Music', 'An original track built for the film from CC0 recordings of human musicians (cellos, voices, duduk, hand drums, metal) with a synthesized kick and bass'],
      ['Text and glitch', 'Every stanza in English, typed into a PowerShell session with the voice (Get-Content .\\fragments\\101.txt); at the end Gauguin’s Nevermore story and the whole Russian fragment, typed over the painting'],
    ],
    specs: 'English voice · English and Russian text · 16:9 · stereo · 1080p master',
    stills: [],
  },
  {
    "slug": "arearea",
    "poemsHeading": "Fragments in the film",
    "title": "Arearea",
    "file": "arearea-2026-10-11T20-16-33.mp4",
    "seconds": 169,
    "released": "2026-10-10",
    "number": 9,
    "logline": "A woman who will not whiten, a witness who is not a lover, and an island that sells everything, even a tear, by the lot.",
    "synopsis": [
      "Kira and Ule stand apart before a gallery wall where Gauguin’s Arearea surfaces like a ghost. She kisses the frost on a window, floats on black water and goes under, wakes, and finds her reflection living a different hour in the mirror.",
      "On the jetty Jean-Marc Dupont walks in with Mila, the face of a Saint Laurent campaign, his palm on her waist like a lot with a pre-sale estimate. A storm, an emerald clasp, a cage built for two, a tear that falls and becomes an auction lot. Salt on Ule’s skin like maps of countries that don’t exist. Not a lover. A witness. It ends on black volcanic sand: “I will not whiten.”"
    ],
    "poems": [
      [
        "#092",
        "Hungry Earth",
        "ATUONA"
      ],
      [
        "#072",
        "Vanilla Network",
        "ATUONA"
      ],
      [
        "#048",
        "The Meeting",
        "ATUONA"
      ],
      [
        "#054",
        "I'll Drown",
        "ATUONA"
      ],
      [
        "#049",
        "French Snow",
        "ATUONA"
      ],
      [
        "#068",
        "Digital Exile",
        "ATUONA"
      ],
      [
        "#093",
        "Алгоритм голода",
        "ATUONA"
      ],
      [
        "#078",
        "Atuona Morning",
        "ATUONA"
      ],
      [
        "#082",
        "Landing",
        "ATUONA"
      ],
      [
        "#064",
        "Code Paradise",
        "ATUONA"
      ],
      [
        "#096",
        "Nocturnal Silence",
        "ATUONA"
      ],
      [
        "#083",
        "Ultramarine Absence",
        "ATUONA"
      ],
      [
        "#047",
        "Лабиринты зрачков",
        "ATUONA"
      ],
      [
        "#073",
        "Desert Blooms",
        "ATUONA"
      ],
      [
        "#076",
        "Composing",
        "ATUONA"
      ],
      [
        "#088",
        "Three Notes",
        "ATUONA"
      ],
      [
        "#097",
        "The Yellow Christ",
        "ATUONA"
      ],
      [
        "#091",
        "Код и Холст",
        "ATUONA"
      ],
      [
        "#095",
        "The Secret Exhibition",
        "ATUONA"
      ]
    ],
    "credits": [
      [
        "Fragments, direction, edit",
        "Elena Revicheva (pen name Kira Velerevich)"
      ],
      [
        "Characters",
        "Kira; Ule, a Norwegian collector; Mila and Jean-Marc"
      ],
      [
        "Image",
        "Keyframes from the cast’s reference portraits: Seedream v5 Pro, GPT Image, Nano Banana Pro, Grok Imagine (Venice)"
      ],
      [
        "Motion",
        "Kling O3 Pro (Venice) · one shot by Luma"
      ],
      [
        "Voice",
        "OpenAI tts-1 (onyx), the studio’s narrator"
      ],
      [
        "Music",
        "“Basement” — an original track generated for the film with ElevenLabs Music"
      ],
      [
        "Text and glitch",
        "Every stanza whole, in the poet’s words, typed into a PowerShell session with the voice (Get-Content .\\fragments\\NNN.txt, the number of the fragment it comes from); a glitch that tears across every shot"
      ]
    ],
    "specs": "25 shots · English · 16:9 · stereo · 1080p master",
    "stills": []
  },
  {
    slug: 'crimson-escape',
    title: 'Crimson Escape',
    file: 'crimson-escape-2026-09-22T16-32-00.mp4',
    seconds: 216,
    released: '2026-09-22',
    number: 8,
    logline: 'An island that eats its guests, a crimson room at 3 AM, and one line that will not be bleached.',
    synopsis: [
      'Kira lands on Hiva Oa, an island that does not accept guests. It eats them. At 3 AM, in a crimson room, she becomes Manet’s Olympia, staring straight back the way her code stares at her.',
      'She sinks through a velvet looking-glass, crosses a checkerboard from pawn to queen, and faces herself in a dungeon mirror. The film ends where Gauguin carved insults into wood, on black volcanic sand the Pacific keeps trying to bleach: “I will not whiten.”',
    ],
    poems: [
      ['#092', 'Hungry Earth', 'ATUONA'],
      ['#071', 'Crimson Escape', 'ATUONA'],
      ['#007', 'To Dad (Папе)', 'LITPROM'],
      ['#039', 'Beyond the Wall (Когда застенье)', 'LITPROM'],
      ['#095', 'The Secret Exhibition', 'ATUONA'],
    ],
    credits: [
      ['Poems, direction, edit', 'Elena Revicheva (pen name Kira Velerevich)'],
      ['Characters', 'Kira, and Ule, a Norwegian collector'],
      ['Image', 'Flux 2 Max keyframes, from two character reference portraits'],
      ['Motion', 'Wan 2.7 (close shots) · Grok Imagine Video 1.5 (wide shots)'],
      ['Voices', 'OpenAI gpt-4o-mini-tts, directed per line'],
      ['Music', '“The Ritual” — Saturn-3-Music (Pixabay)'],
    ],
    specs: '16 shots · English · 16:9 · stereo · HD master available',
    stills: [
      'The jet drops into the airstrip cut into Hiva Oa. “Hiva Oa doesn’t accept guests. It eats them.”',
      'Olympia, after Manet: the hibiscus, the black ribbon, the stare.',
      'The carved doorframe of the Maison du Jouir, by torchlight.',
    ],
  },
  {
    slug: 'could-not-generate-content',
    title: 'Could not generate content.',
    file: 'could-not-generate-content-2026-09-22T10-50-15.mp4',
    seconds: 188,
    released: '2026-09-22',
    number: 7,
    logline: 'The machine refuses. The film begins inside the refusal.',
    synopsis: [
      'A man sits at a monitor that says: Could not generate content. The title is the first shot, and the poem it comes from kept that refusal as its name.',
      'A woman writhes in a torn net in a riverbed, runs up a stairwell skipping every floor, shakes smoky incense out of feathers at dawn, and waits alone against a rusted tunnel wall in the smoke of a Sobranie. It ends on a girl with a laptop at night, “in a hotel on an island where a man died looking for paradise.”',
    ],
    poems: [
      ['#099', 'Could not generate content.', 'ATUONA'],
      ['#015', 'Frozen (Застывшее)', 'LITPROM'],
      ['#024', 'Burned Out (Сгоревший)', 'LITPROM'],
      ['#037', 'From the Hurt (От обиды)', 'LITPROM'],
      ['#022', 'Wild Tales Curl (Вьются шальные повести)', 'LITPROM'],
      ['#020', 'Nobody’s (Ничья)', 'LITPROM'],
      ['#066', 'The Threshold', 'ATUONA'],
      ['#091', 'Code and Canvas', 'ATUONA'],
    ],
    credits: [
      ['Poems, direction, edit', 'Elena Revicheva (pen name Kira Velerevich)'],
      ['Material', '19 video renders and 20 stills from the artist’s own sessions, all used, nothing added'],
      ['Image', 'Flux 2 Pro stills'],
      ['Motion', 'Luma, Kling, Veo, Seedance · stills set in motion with a depth-based 2.5D camera (Depth Anything V2)'],
      ['Voice', 'OpenAI tts-1'],
      ['Music', '“Red Lips (Sensual Noir Lo-Fi Beat)” — WBM Studio (Pixabay)'],
    ],
    specs: 'English · 16:9 · stereo · HD master available',
    stills: [
      'The first shot, and the title: the machine’s refusal on the screen.',
      '“As if everyone, waking at dawn, were shaking smoky incense out of their feathers.”',
      '“Soon we’ll be over again, and there’s no way back in the deep pool of loneliness …”',
    ],
  },
];

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const iso = (s) => `PT${Math.floor(s / 60)}M${s % 60}S`;

function page(f) {
  const url = `${SITE}/aifilmstudio/${f.slug}/`;
  const video = FILMS_BASE + f.file;
  const year = f.released.slice(0, 4);
  const desc = `${f.title} (${year}, ${mmss(f.seconds)}) — a poem-film by Elena Revicheva (pen name Kira Velerevich) from the ATUONA Arthouse Studio. ${f.logline}`;
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Movie',
    '@id': `${url}#film`,
    name: f.title,
    url,
    description: f.synopsis.join(' '),
    duration: iso(f.seconds),
    dateCreated: f.released,
    inLanguage: 'en',
    genre: ['Poetry film', 'Experimental', 'AI cinema'],
    image: (f.stills.length ? f.stills.map((_, i) => i + 1) : [1]).map((i) => `${url}still-${i}.jpg`),
    director: { '@type': 'Person', name: 'Elena Revicheva', alternateName: 'Kira Velerevich', url: `${SITE}/` },
    author: { '@type': 'Person', name: 'Elena Revicheva', alternateName: 'Kira Velerevich' },
    productionCompany: { '@type': 'Organization', name: 'ATUONA Arthouse Studio', url: `${SITE}/aifilmstudio/` },
    trailer: { '@type': 'VideoObject', name: f.title, contentUrl: video, thumbnailUrl: `${url}still-1.jpg`, uploadDate: f.released, duration: iso(f.seconds) },
  };
  const poems = f.poems
    .map(([n, t, ch]) => `<li><a class="pl" href="/#p${esc(n.replace('#', ''))}"><span class="n">${esc(n)}</span> ${esc(t)}</a> <span class="ch">${esc(ch)}</span></li>`)
    .join('');
  const credits = f.credits.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
  const stills = f.stills
    .map((cap, i) => `<figure><img src="still-${i + 1}.jpg" alt="${esc(cap)}" loading="lazy" width="1280" height="720"><figcaption>${esc(cap)}</figcaption></figure>`)
    .join('');
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(f.title)} · ATUONA Arthouse Studio</title>
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="video.movie">
<meta property="og:site_name" content="ATUONA">
<meta property="og:title" content="${esc(f.title)} — a poem-film by Elena Revicheva (pen name Kira Velerevich)">
<meta property="og:description" content="${esc(f.logline)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${url}still-1.jpg">
<meta property="og:video" content="${video}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<style>
  :root{--red:#e0144c;--bg:#070708;--ink:#ededed;--muted:#8a8a90}
  *{box-sizing:border-box}
  body{margin:0;background:var(--bg);color:var(--ink);font-family:-apple-system,'Segoe UI',Roboto,sans-serif}
  header{padding:22px 18px;text-align:center;border-bottom:1px solid #1a1a1e;position:relative}
  .brand{font-weight:300;font-size:22px;letter-spacing:.35em;color:#eee;text-decoration:none}
  .tag{color:#eee;font-size:11px;letter-spacing:.4em;margin-top:8px;font-family:'Courier New',monospace;text-transform:uppercase}
  .back{position:absolute;left:18px;top:26px;color:var(--muted);text-decoration:none;font-size:12px;letter-spacing:.2em}
  .back:hover,a:hover{color:var(--red)}
  .wrap{max-width:980px;margin:0 auto;padding:22px 16px 48px}
  h1{font-family:Georgia,'Times New Roman',serif;font-weight:400;font-size:34px;margin:0 0 6px;color:#fff;letter-spacing:.01em}
  .meta{font-family:'Courier New',monospace;color:var(--muted);font-size:12px;letter-spacing:.14em;text-transform:uppercase;margin-bottom:14px}
  .log{font-family:Georgia,serif;font-style:italic;color:#cfcfd4;font-size:17px;margin:0 0 16px}
  video{width:100%;border-radius:6px;background:#000;display:block}
  .grid{display:grid;grid-template-columns:1.25fr 1fr;gap:26px;margin-top:22px}
  .syn p{font-family:Georgia,serif;font-size:16px;line-height:1.6;margin:0 0 12px;color:#e4e4e8}
  h2{font-family:'Courier New',monospace;font-weight:400;font-size:11px;letter-spacing:.35em;text-transform:uppercase;color:var(--muted);margin:0 0 10px}
  ul{list-style:none;padding:0;margin:0 0 18px}
  li{font-family:Georgia,serif;font-size:15px;padding:3px 0;border-bottom:1px solid #141418}
  .pl{color:inherit;text-decoration:none}.pl:hover{color:var(--red)}
  .n{font-family:'Courier New',monospace;color:var(--red);font-size:12px;margin-right:6px}
  .ch{font-family:'Courier New',monospace;color:var(--muted);font-size:10px;letter-spacing:.2em;float:right;margin-top:4px}
  dl{margin:0;font-size:13px;line-height:1.5}
  dt{font-family:'Courier New',monospace;color:var(--muted);font-size:10px;letter-spacing:.2em;text-transform:uppercase;margin-top:8px}
  dd{margin:0;color:#e4e4e8}
  .stills{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:22px}
  figure{margin:0}img{width:100%;height:auto;border-radius:4px;display:block}
  figcaption{font-size:11px;color:var(--muted);margin-top:5px;line-height:1.4}
  .links{margin-top:20px;font-size:13px;letter-spacing:.06em}
  .links a{color:var(--red);text-decoration:none;margin-right:18px}
  footer{text-align:center;color:var(--muted);font-size:11px;letter-spacing:.08em;line-height:2;padding:26px 16px 40px;border-top:1px solid #16161a}
  footer a{color:#9a9aa0;text-decoration:none}
  .grid>*{min-width:0}body{overflow-wrap:anywhere}
  @media(max-width:760px){.grid{grid-template-columns:1fr}.stills{grid-template-columns:1fr}h1{font-size:28px}}
</style>
<!-- analytics:ga4 (same property as aideazz.xyz; reports split by hostname) --><script async src="https://www.googletagmanager.com/gtag/js?id=G-TL5S8V23LT"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-TL5S8V23LT');</script>
</head>
<body>
<header>
  <a class="back" href="/aifilmstudio/">&larr; FILMS</a>
  <a class="brand" href="/">ATUONA</a>
  <div class="tag">Arthouse Studio &middot; Film sheet</div>
</header>
<main class="wrap">
  <h1>${esc(f.title)}</h1>
  <div class="meta">Film #${f.number} &middot; ${mmss(f.seconds)} &middot; ${year} &middot; ${esc(f.specs)}</div>
  <p class="log">${esc(f.logline)}</p>
  <video controls preload="metadata" playsinline poster="still-1.jpg" src="${esc(video)}"></video>
  <div class="grid">
    <section class="syn"><h2>Synopsis</h2>${f.synopsis.map((p) => `<p>${esc(p)}</p>`).join('')}
      <p style="font-size:14px;color:var(--muted)">${f.mood || 'Adult in mood, never explicit.'} On screen and in the voice: English.${f.poems.some((p) => p[2] === 'LITPROM') ? ' The LITPROM poems exist only in Russian and were translated line for line for the film.' : (f.english || ' Every stanza is the poet\u2019s own English, unchanged. Each fragment opens in the vault.')}</p>
    </section>
    <section><h2>${esc(f.poemsHeading || 'Poems in the film')}</h2><ul>${poems}</ul><h2>Credits</h2><dl>${credits}</dl></section>
  </div>
  ${f.stills.length ? `<div class="stills">${stills}</div>` : ''}
  <div class="links"><a href="${esc(video)}">Watch the film</a><a href="/">The vault: 99 fragments</a><a href="https://aideazz.xyz/portfolio">Artist portfolio</a></div>
</main>
<footer>ATUONA Arthouse Studio &middot; <a href="https://atuona.xyz">atuona.xyz</a> &middot; A project of <strong>AIdeazz</strong> AI Lab &middot; <a href="https://aideazz.xyz/portfolio">aideazz.xyz/portfolio</a><br>Screenings, festivals, press: Elena Revicheva (pen name Kira Velerevich) &middot; &copy; ${year}</footer>
</body>
</html>
`;
}

for (const f of FILMS) {
  const out = path.join(ROOT, 'public', 'aifilmstudio', f.slug, 'index.html');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, page(f), 'utf8');
  console.log('wrote', path.relative(ROOT, out));
}
