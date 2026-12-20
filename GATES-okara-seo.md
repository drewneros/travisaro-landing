# GATES: Okara SEO/GEO fixes on travisaro.app landing (19 Dec 2026)

## Gates
- [x] G1: llms.txt exists with a title and the calculator link
  CHECK: node -e "const s=require('fs').readFileSync('llms.txt','utf8');if(!s.startsWith('# Travisaro')||!s.includes('schengen-calculator'))process.exit(1);console.log('LLMS_OK')"
  EXPECT: LLMS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/drewneros/Travisaro/landing-page; path=8674c1c338b3/20 entries; output=LLMS_OK
- [x] G2: no h3 appears before the first h2 (heading order)
  CHECK: node -e "const s=require('fs').readFileSync('index.html','utf8');const b=s.slice(s.indexOf('<body>'));const a=b.search(/<h2/),c=b.search(/<h3/);if(a<0||c<a)process.exit(1);console.log('HEADINGS_OK')"
  EXPECT: HEADINGS_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/drewneros/Travisaro/landing-page; path=8674c1c338b3/20 entries; output=HEADINGS_OK
- [x] G3: no "Learn more" link text, contact link present, all 8 font-faces swap
  CHECK: node -e "const s=require('fs').readFileSync('index.html','utf8');const ok=!/>Learn more</.test(s)&&s.includes('mailto:hello@travisaro.app')&&(require('fs').readFileSync('css/main.min.css','utf8').match(/font-display: ?swap/g)||[]).length===8;if(!ok)process.exit(1);console.log('MISC_OK')"
  EXPECT: MISC_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/drewneros/Travisaro/landing-page; path=8674c1c338b3/20 entries; output=MISC_OK
- [x] G4: Lighthouse mobile on local copy: accessibility >= 95, LCP < 2.5 s, no link-text or heading-order failure
  CHECK: node /tmp/lh/gate-lh.mjs
  EXPECT: LH_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/drewneros/Travisaro/landing-page; path=8674c1c338b3/20 entries; output=real a11y failures [] lcp 1656 | LH_OK
ABANDON: G6 static asset cache lifetime and www host: GitHub Pages fixes both (10 min cache, DNS), nothing in the page can change them
- [x] G5: H1 contains "visa tracker" (Drew said fix it, 20 Dec; kicker line inside the H1, brand line kept)
  CHECK: node -e "const s=require('fs').readFileSync('index.html','utf8');const b=s.slice(s.indexOf('<body'));const h=b.match(/<h1>([\s\S]*?)<\/h1>/)[1];if(!/visa tracker/i.test(h)||!h.includes('The border has your exact number'))process.exit(1);console.log('H1_OK')"
  EXPECT: H1_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/drewneros/Travisaro/landing-page; path=8674c1c338b3/20 entries; output=H1_OK
- [ ] G6: static cache lifetime and www host (GitHub Pages controls both)
