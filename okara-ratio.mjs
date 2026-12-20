import fs from 'node:fs';
const f=process.argv[2]||'/Users/drewneros/Travisaro/landing-page/index.html';
const s=fs.readFileSync(f,'utf8');
let t=s.replace(/<(script|style|svg|noscript|template)\b[\s\S]*?<\/\1>/gi,'').replace(/<!--[\s\S]*?-->/g,'');
const body=t.slice(t.search(/<body/i));
let txt=body.replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim();
const total=Buffer.byteLength(s);const vis=Buffer.byteLength(txt);
const inl=[...s.matchAll(/<(script|style)\b(?![^>]*\bsrc=)(?![^>]*ld\+json)[^>]*>([\s\S]*?)<\/\1>/gi)].map(m=>m[2].split('\n').length);
console.log(JSON.stringify({total,vis,ratio:+(100*vis/total).toFixed(2),inlineBlocks:inl}));
