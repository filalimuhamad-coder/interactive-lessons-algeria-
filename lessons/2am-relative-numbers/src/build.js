
const fs = require('fs');
const L = '/workspace/lessons/';
let h = fs.readFileSync(L + 'algeria-2am-relative-numbers-lesson.html', 'utf8');
const P = L + 'pro-src/';
function rep(from, to){ const i = h.indexOf(from); if(i < 0) throw new Error('NOT FOUND: ' + from.slice(0,80)); h = h.slice(0,i) + to + h.slice(i + from.length); }
function repSection(startTag, html){ const i = h.indexOf(startTag); if(i<0) throw new Error('no section ' + startTag); const e = h.indexOf('</section>', i) + '</section>'.length; h = h.slice(0,i) + html + h.slice(e); }
const b64 = n => fs.readFileSync(L + 'art-pro/' + n).toString('base64');
const vars = '<style>:root{' +
  '--img-cover:url("data:image/jpeg;base64,' + b64('bg_cover_opt.jpg') + '");' +
  '--img-hero:url("data:image/jpeg;base64,' + b64('char_boy_robot_opt.jpg') + '");' +
  '--img-map:url("data:image/jpeg;base64,' + b64('bg_map_opt.jpg') + '");' +
  '--img-chrea:url("data:image/jpeg;base64,' + b64('bg_chrea_opt.jpg') + '");' +
  '--img-arena:url("data:image/jpeg;base64,' + b64('bg_arena_opt.jpg') + '");' +
  '--img-shields:url("data:image/jpeg;base64,' + b64('bg_shields_opt.jpg') + '");' +
  '}</style>\n';
// CSS
rep('</style>', fs.readFileSync(P + 'overrides.css','utf8') + '\n</style>\n' + vars);
// cover
repSection('<section class="screen active" id="cover">', fs.readFileSync(P + 'cover.html','utf8'));
// map
const NODES = JSON.parse(fs.readFileSync(P + 'nodes.json','utf8'));
const pts = [[NODES.start[0]*12.8, NODES.start[1]*7.2]].concat(NODES.pos.map(p => [p[0]*12.8, p[1]*7.2]));
let d = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1);
for(let i=0;i<pts.length-1;i++){
  const p0 = pts[Math.max(0,i-1)], p1 = pts[i], p2 = pts[i+1], p3 = pts[Math.min(pts.length-1,i+2)];
  const c1 = [p1[0] + (p2[0]-p0[0])/6, p1[1] + (p2[1]-p0[1])/6], c2 = [p2[0] - (p3[0]-p1[0])/6, p2[1] - (p3[1]-p1[1])/6];
  d += ' C' + c1.map(v=>v.toFixed(1)).join(' ') + ', ' + c2.map(v=>v.toFixed(1)).join(' ') + ', ' + p2.map(v=>v.toFixed(1)).join(' ');
}
const stars = [[7,24,0],[93,18,-1.2],[14,80,-2],[90,74,-.6],[27,14,-1.7],[80,40,-2.6]].map(s => '<div class="fstar" style="left:' + s[0] + '%;top:' + s[1] + '%;animation-delay:' + s[2] + 's">⭐</div>').join('');
const mapHtml = '<section class="screen bgx" id="map">\n' +
 '  <div class="map-layer" id="mapLayer"><div class="mshade"></div>' +
 '<svg class="trail" viewBox="0 0 1280 720" preserveAspectRatio="none"><path class="tglow" d="' + d + '"/><path class="tdots" d="' + d + '"/></svg>' + stars +
 '<div class="map-nodes" id="mapArea"></div></div>\n' +
 '  <div class="sparkles"></div>\n' +
 '  <div class="map-top"><div class="ribbon map-title">🗺️ خريطة المهمة: مغامرة الأعداد النسبية</div></div>\n' +
 '  <div class="map-hint">انقر على أي محطة للانتقال إليها مباشرة • تُمنح نجوم عند إكمال كل محطة</div>\n' +
 '</section>';
repSection('<section class="screen" id="map">', mapHtml);
// station backgrounds
const bg = { s1:['var(--img-chrea)',''], s2:['var(--img-cover)',''], s3:['var(--img-arena)',''], s4:['var(--img-shields)',''], closing:['var(--img-cover)',' kb'] };
for(const id in bg){ rep('<section class="screen" id="' + id + '">', '<section class="screen bgx" id="' + id + '">\n  <div class="bgimg' + bg[id][1] + '" style="background-image:' + bg[id][0] + '"></div><div class="bgshade"></div>'); }
// guides
const guide = t => '<div class="guide"><div class="gmed" role="img" aria-label="المرشد"></div><div class="gsay">' + t + '</div></div>';
rep('<div class="ribbon">🚪 المحطة 1: بوابة الاكتشاف</div>', '<div class="ribbon">🚪 المحطة 1: بوابة الاكتشاف</div>' + guide('هيا نكتشف معاً في الشريعة! ❄️'));
rep('<div class="ribbon">📘 المحطة 2: محطة الشرح التفاعلي</div>', '<div class="ribbon">📘 المحطة 2: محطة الشرح التفاعلي</div>' + guide('تابعوا الخطوات الصفراء معي! ✨'));
rep('<div class="ribbon">🛡️ المحطة 4: دروع المجموعات المتمايزة</div>', '<div class="ribbon">🛡️ المحطة 4: دروع المجموعات المتمايزة</div>' + guide('اختر درع مجموعتك! 🛡️'));
// certificate
rep('<h2>🏆 أحسنتم يا أبطال! — بطاقة إنجاز الحصة</h2>', '<i class="cstar" style="top:14px;right:22px">🌟</i><i class="cstar" style="top:14px;left:22px;animation-delay:-1.4s">🌟</i><h2><span class="hmed"></span>🏆 أحسنتم يا أبطال! — بطاقة إنجاز الحصة</h2>');
// JS
rep("function fmt(n){ return (n < 0 ? MINUS : '+') + Math.abs(n); }", "function fmt(n){ return n === 0 ? '0' : (n < 0 ? MINUS : '+') + Math.abs(n); }");
rep("$('#charStudent').innerHTML = studentSVG(240);\n$('#charRobot').innerHTML = robotSVG(230);", "/* pro: 3D hero medallion replaces SVG characters */");
const i0 = h.indexOf('const nodePos = '); const i1 = h.indexOf(';', i0);
h = h.slice(0,i0) + 'const nodePos = ' + JSON.stringify(NODES.pos) + h.slice(i1);
rep("b.innerHTML = '<div style=\"position:relative\"><div class=\"disc\">' + (done ? '✔' : s.icon) + '</div><div class=\"num\">' + (i+1) + '</div></div>' +\n      '<div class=\"lbl\">' + s.label + '</div><div class=\"stars\">' + (done ? '⭐⭐⭐' : '☆☆☆') + '</div>';",
    "b.classList.add(nodePos[i][2] === 'l' ? 'sl' : 'sr');\n    b.innerHTML = '<div class=\"orb\"><div class=\"disc\">' + (done ? '✔' : s.icon) + '</div><div class=\"num\">' + (i+1) + '</div></div>' +\n      '<div class=\"tag\"><div class=\"lbl\">' + s.label + '</div><div class=\"stars\">' + (done ? '⭐⭐⭐' : '☆☆☆') + '</div></div>';");
rep("'<g transform=\"translate(-21,' + (NL.y-66) + ') scale(.35)\">' + inner + '</g>' +",
    "'<g class=\"rbob\"><g transform=\"translate(-21,' + (NL.y-66) + ') scale(.35)\">' + inner + '</g></g>' + '<circle class=\"land\" cx=\"0\" cy=\"' + NL.y + '\" r=\"10\" fill=\"none\" stroke=\"#f6c343\" stroke-width=\"3\"/>' +");
rep("burst(r.left + r.width/2, r.top + r.height/2);\n    sfx.good();", "burst(r.left + r.width/2, r.top + r.height/2); goldConfetti(r.left + r.width/2, r.top + r.height/2);\n    sfx.good(); sfx.chime();");
rep("(v<0?MINUS+Math.abs(v):'+'+v)", "(v<0?MINUS+Math.abs(v):(v===0?'0':'+'+v))");
const extra = fs.readFileSync(P + 'extra.js','utf8');
rep('/* ---------- init & QA hooks ---------- */', extra + '\n/* ---------- init & QA hooks ---------- */');
if(/https?:\/\//.test(h.replace(/http:\/\/www\.w3\.org\/2000\/svg/g,''))) console.log('WARNING external URL present');
fs.writeFileSync(L + 'algeria-2am-relative-numbers-lesson-pro.html', h);
console.log('written', h.length);
