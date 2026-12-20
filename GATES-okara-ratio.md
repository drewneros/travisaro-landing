# GATES: Okara "text to HTML ratio" fix on travisaro.app homepage (20 Dec 2026)
Baseline measured 20 Dec: 245,572 bytes, 10,589 visible, 4.31% (Okara reports 5.0%).

- [x] G1: visible-text ratio >= 15% (measured by okara-ratio.mjs)
  CHECK: node okara-ratio.mjs index.html | node -e "const r=JSON.parse(require('fs').readFileSync(0,'utf8'));if(r.ratio<15)process.exit(1);console.log('RATIO_OK',r.ratio)"
  EXPECT: RATIO_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/drewneros/Travisaro/landing-page; path=8674c1c338b3/20 entries; output=RATIO_OK 15.56
- [x] G2: no inline script or style block over 5 lines (JSON-LD excluded)
  CHECK: node okara-ratio.mjs index.html | node -e "const r=JSON.parse(require('fs').readFileSync(0,'utf8'));if(r.inlineBlocks.some(n=>n>5))process.exit(1);console.log('INLINE_OK')"
  EXPECT: INLINE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/drewneros/Travisaro/landing-page; path=8674c1c338b3/20 entries; output=INLINE_OK
- [x] G3: css/main.min.css linked and js/app.min.js loaded with defer, both files exist
  CHECK: node -e "const fs=require('fs');const s=fs.readFileSync('index.html','utf8');if(!/<link[^>]+css\/main\.min\.css/.test(s)||!/<script defer src=\"js\/app\.min\.js/.test(s)||!fs.existsSync('css/main.min.css')||!fs.existsSync('js/app.min.js'))process.exit(1);console.log('FILES_OK')"
  EXPECT: FILES_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/drewneros/Travisaro/landing-page; path=8674c1c338b3/20 entries; output=FILES_OK
- [x] G4: copy sections in HTML (what it does + who, how it works 3-4 steps, key features, FAQ), no em dashes anywhere, no injected copy
  CHECK: node -e "const s=require('fs').readFileSync('index.html','utf8');const ids=['about','how-it-works','key-features','faq'];if(!ids.every(i=>s.includes('id=\"seo-'+i+'\"')))process.exit(1);if(s.includes('\u2014'))process.exit(2);console.log('COPY_OK')"
  EXPECT: COPY_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/drewneros/Travisaro/landing-page; path=8674c1c338b3/20 entries; output=COPY_OK
- [x] G5: H1 kicker, 4 Schengen calculator links, cookie banner ids, GATES-okara-seo G1-G3 and G5 still hold
  CHECK: node -e "const s=require('fs').readFileSync('index.html','utf8');const h=s.slice(s.indexOf('<body')).match(/<h1>([\s\S]*?)<\/h1>/)[1];if(!/visa tracker/i.test(h)||(s.match(/online\.travisaro\.app\/schengen-calculator/g)||[]).length<4||!s.includes('id=\"cookie-accept\"')||!s.includes('id=\"cookie-decline\"')||(require('fs').readFileSync('css/main.min.css','utf8').match(/font-display: ?swap/g)||[]).length!==8)process.exit(1);console.log('KEEP_OK')"
  EXPECT: KEEP_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/drewneros/Travisaro/landing-page; path=8674c1c338b3/20 entries; output=KEEP_OK
- [x] G6: Lighthouse mobile a11y >= 95 (no real failures), LCP < 2.5 s
  CHECK: node /tmp/lh/gate-lh.mjs
  EXPECT: LH_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/drewneros/Travisaro/landing-page; path=8674c1c338b3/20 entries; output=real a11y failures [] lcp 1503 | LH_OK
- [x] G7: screenshots before/after, 8 scroll positions x mobile+desktop, mean pixel diff < 2% per frame
  CHECK: node /tmp/okara/diff.mjs
  EXPECT: SHOTS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/drewneros/Travisaro/landing-page; path=8674c1c338b3/20 entries; output=m0:0.0 m1:0.1 m2:0.0 m3:0.0 m4:0.4 m5:0.1 m6:0.0 m7:0.1 d0:0.0 d1:0.0 d2:0.0 d3:0.0 d4:0.0 d5:0.0 d6:0.0 d7:0.0 | SHOTS_OK

NOTE: JS is split in 3 files, not 1, because Lighthouse LCP went to 5.0 s when the cookie banner waited behind the ConvertKit script: js/consent.min.js (sync, 1 KB, banner), js/early.min.js (defer), js/app.min.js (defer, GSAP modules). Dev-only localhost toolbar (esm.sh) dropped.
