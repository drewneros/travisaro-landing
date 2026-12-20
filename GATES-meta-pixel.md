# GATES: Meta pixel 1937125737277708 on landing (20 Dec 2026)
## Gates
- [x] G1: pixel id and loader are only inside consent.min.js, not in index.html
  CHECK: node -e "const f=require('fs');if(!f.readFileSync('js/consent.min.js','utf8').includes('1937125737277708')||f.readFileSync('index.html','utf8').includes('fbevents'))process.exit(1);console.log('PIX_OK')"
  EXPECT: PIX_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/drewneros/Travisaro/landing-page; path=8674c1c338b3/20 entries; output=PIX_OK
- [x] G2: loadMeta only called from loadAnalytics (accept path)
  CHECK: node -e "const s=require('fs').readFileSync('js/consent.min.js','utf8');if((s.match(/loadMeta\(\)/g)||[]).length!==2)process.exit(1);console.log('GATE_OK')"
  EXPECT: GATE_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/drewneros/Travisaro/landing-page; path=8674c1c338b3/20 entries; output=GATE_OK
- [x] G3: banner no longer says "No advertising cookies"
  CHECK: node -e "if(require('fs').readFileSync('index.html','utf8').includes('No advertising cookies'))process.exit(1);console.log('TXT_OK')"
  EXPECT: TXT_OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/drewneros/Travisaro/landing-page; path=8674c1c338b3/20 entries; output=TXT_OK
