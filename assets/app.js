/* الذكاء الإجباري — محرك الكورس */
(() => {
'use strict';
const DAYS = (window.DAYS || []).slice().sort((a, b) => a.n - b.n);
const ACTS = {
  0: ['البداية', ''],
  1: ['الفصل الأول: العقل', 'تفهم الآلة وتكلمها صح'],
  2: ['الفصل التاني: الإيد', 'تبني وتنشر موقعك'],
  3: ['الفصل التالت: الاستوديو', 'صورة وفيديو و3D وأدوات بتشتغل لوحدها'],
  4: ['الفصل الرابع: السوق', 'أول عميل']
};
const RANKS = [[0, 'مبتدئ'], [250, 'صبي ورشة'], [800, 'صنايعي'], [1600, 'أسطى'], [2500, 'معلّم']];
const XP = { learn: 5, visual: 10, quiz: 10, sort: 15, order: 15, spot: 20, code: 25, prompt: 20, task: 25 };
const KEY = 'ezz101-v1';

/* ---------- الحالة ---------- */
let S = { name: '', xp: 0, done: {}, pos: {}, solved: {}, bag: {}, days: [], track: 'mobile', open: false, started: '' };
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} paintStats(); };

const $ = (s, r = document) => r.querySelector(s);
const el = (tag, attrs = {}, html = '') => { const e = document.createElement(tag); for (const k in attrs) { if (k === 'on') for (const ev in attrs.on) e.addEventListener(ev, attrs.on[ev]); else if (k === 'class') e.className = attrs[k]; else e.setAttribute(k, attrs[k]); } if (html) e.innerHTML = html; return e; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200); };
const fill = (s) => String(s).replace(/\{name\}/g, esc(S.name || 'يا صاحبي'));

function streak() {
  const ds = [...new Set(S.days)].sort();
  if (!ds.length) return 0;
  let n = 0, d = new Date();
  const fmt = x => x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
  if (!ds.includes(fmt(d))) d.setDate(d.getDate() - 1);
  while (ds.includes(fmt(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
function addXP(n) { S.xp += n; const t = today(); if (!S.days.includes(t)) S.days.push(t); save(); }
function rank(xp = S.xp) { let r = RANKS[0], next = null; for (let i = 0; i < RANKS.length; i++) if (xp >= RANKS[i][0]) { r = RANKS[i]; next = RANKS[i + 1] || null; } return { name: r[1], from: r[0], next }; }
function paintStats() { $('#xp').textContent = S.xp; $('#streak').textContent = streak(); }
function unlocked(d) { if (S.open || d.n === 0) return true; const prev = DAYS.find(x => x.n === d.n - 1); return !prev || !!S.done[prev.id]; }
function bagPut(key, item) { S.bag[key] = Object.assign({ at: new Date().toISOString() }, S.bag[key] || {}, item); save(); }

/* ---------- التوجيه ---------- */
const app = $('#app');
function route() {
  const h = location.hash.slice(1) || 'home';
  document.querySelectorAll('.tabs a').forEach(a => a.classList.toggle('on', h.startsWith(a.dataset.tab) || (a.dataset.tab === 'home' && /^d\d/.test(h))));
  app.innerHTML = '';
  window.scrollTo(0, 0);
  if (!S.name && h !== 'guide') return renderWelcome();
  if (/^d\d+$/.test(h)) { const d = DAYS.find(x => x.id === h); if (d) return renderDayIntro(d); }
  if (/^d\d+-go$/.test(h)) { const d = DAYS.find(x => x.id === h.replace('-go', '')); if (d) return renderLesson(d); }
  if (h === 'bag') return renderBag();
  if (h === 'me') return renderMe();
  if (h === 'guide') return renderGuide();
  renderMap();
}
window.addEventListener('hashchange', route);

/* ---------- الترحيب ---------- */
function renderWelcome() {
  const w = el('div', { class: 'wrap' });
  w.innerHTML = `
  <div class="hero" style="padding-top:20px">
    <span class="pill">كورس شامل 101 · ببلاش · بالعامية</span>
    <h1 style="font-size:3rem;margin-top:10px">الذكاء الإجباري</h1>
    <p style="font-size:1.15rem">الذكاء الاصطناعي بقى زي القراية والكتابة: <mark>إجباري</mark>. الكورس ده هياخدك في 14 يوم من «بسأل ChatGPT أسئلة» لـ«بسلّم شغل لعميل وبقبض».</p>
  </div>
  <div class="card">
    <h3 style="margin-top:0">هتطلع بإيه؟</h3>
    <ul>
      <li>تفهم الـ AI بيفكر إزاي، وتعرف إمتى متصدقوش.</li>
      <li>تكتب طلبات محترفة لأي أداة: كلام، صور، فيديو، كود.</li>
      <li>تبني موقع بـ HTML وCSS وJavaScript وتنشره على GitHub.</li>
      <li>تعمل صور وفيديو ومشهد 3D، وSkills وإيجنتس بتشتغل لوحدها.</li>
      <li>تفتح حساب فريلانس، وتسعّر، وتسلّم أول مشروع.</li>
    </ul>
  </div>
  <div class="card">
    <label for="nm">نناديك بإيه؟ (هيتكتب على شهادتك)</label>
    <input type="text" id="nm" maxlength="40" autocomplete="name" placeholder="اسمك">
    <button class="btn hi full" id="go" style="margin-top:12px">يلا نبدأ</button>
    <p class="small mute" style="margin-bottom:0">مفيش حساب ولا تسجيل. تقدّمك بيتحفظ على جهازك ده بس.</p>
  </div>`;
  app.append(w);
  $('#go').onclick = () => { const v = $('#nm').value.trim(); if (!v) { $('#nm').focus(); $('#nm').classList.add('shake'); setTimeout(() => $('#nm').classList.remove('shake'), 400); return; } S.name = v; S.started = S.started || today(); save(); location.hash = '#d0'; route(); };
}

/* ---------- الخريطة ---------- */
function renderMap() {
  const w = el('div', { class: 'wrap' });
  const r = rank(); const pct = r.next ? Math.round((S.xp - r.from) / (r.next[0] - r.from) * 100) : 100;
  const doneN = DAYS.filter(d => S.done[d.id]).length;
  const cur = DAYS.find(d => !S.done[d.id] && unlocked(d)) || DAYS[DAYS.length - 1];
  w.innerHTML = `<div class="hero"><p class="mute" style="margin:0">أهلًا ${esc(S.name)}</p><h1>${doneN === DAYS.length ? 'خلصت الرحلة!' : 'المهمة: من صفر لأول عميل'}</h1></div>
  <div class="card"><div class="rank"><span class="pill">${r.name}</span><div class="bar"><i style="width:${pct}%"></i></div><span class="small mute">${r.next ? (r.next[0] - S.xp) + ' XP لـ' + r.next[1] : 'أعلى رتبة'}</span></div>
  <div class="row" style="margin-top:12px;justify-content:space-between"><span class="small">${doneN} من ${DAYS.length} مرحلة</span><a class="btn small hi" href="#${cur.id}">${S.done[cur.id] ? 'راجع' : (S.pos[cur.id] ? 'كمّل' : 'ابدأ')} ${cur.n === 0 ? 'يوم الصفر' : 'اليوم ' + cur.n}</a></div></div>`;
  let act = -1, path;
  DAYS.forEach(d => {
    if (d.act !== act) { act = d.act; const a = ACTS[act]; if (act > 0) w.append(el('div', { class: 'act' }, `<h2>${a[0]}</h2><span>${a[1]}</span>`)); path = el('div', { class: 'path' }); w.append(path); }
    const st = S.done[d.id] ? 'done' : unlocked(d) ? (d === cur ? 'now' : '') : 'locked';
    const n = el('a', { class: `node ${st} ${d.boss ? 'boss' : ''}`, href: unlocked(d) ? '#' + d.id : 'javascript:void 0' }, `<span class="dot">${S.done[d.id] ? '✓' : d.n}</span><span class="t"><b>${d.title}</b><small>${d.time} · ${d.steps.length} خطوة</small></span>`);
    if (!unlocked(d)) n.onclick = () => toast('خلّص اللي قبلها الأول، أو افتحها من صفحة «أنا»');
    path.append(n);
  });
  app.append(w);
}

/* ---------- مقدمة اليوم ---------- */
function renderDayIntro(d) {
  if (!unlocked(d)) { location.hash = '#home'; return; }
  const w = el('div', { class: 'wrap' });
  const pos = S.pos[d.id] || 0;
  const kinds = d.steps.reduce((m, s) => (m[s.t] = (m[s.t] || 0) + 1, m), {});
  const label = { learn: 'شرح', visual: 'رسم تفاعلي', quiz: 'سؤال', sort: 'لعبة تصنيف', order: 'لعبة ترتيب', spot: 'صيد أخطاء', code: 'كود', prompt: 'معمل طلبات', task: 'مهمة حقيقية' };
  w.innerHTML = `<p class="mute" style="margin:6px 0 0">${d.n === 0 ? 'يوم الصفر' : 'اليوم ' + d.n} · ${ACTS[d.act][0]}</p>
  <h1 class="display" style="font-size:2.2rem">${d.title}</h1>
  <p style="font-size:1.08rem">${fill(d.sub)}</p>
  <div class="card"><h3 style="margin-top:0">هدف اليوم</h3><p>${fill(d.goal)}</p>
  <div class="row small mute">⏱ ${d.time} ${d.boss ? '<span class="pill boss">فيه زعيم</span>' : ''} ${d.pc ? '<span class="pill">💻 فيه جزء كمبيوتر اختياري</span>' : ''}</div>
  <div class="row" style="margin-top:8px">${Object.entries(kinds).map(([k, v]) => `<span class="pill">${v} ${label[k] || k}</span>`).join('')}</div></div>
  <a class="btn hi full" href="#${d.id}-go">${S.done[d.id] ? 'راجع اليوم' : pos ? 'كمّل من الخطوة ' + (pos + 1) : 'ابدأ'}</a>
  ${S.done[d.id] ? `<button class="btn ghost full" style="margin-top:10px" id="restart">ابدأ اليوم من الأول</button>` : ''}
  ${d.sources ? `<div class="card small"><b>مصادر اليوم</b><ul>${d.sources.map(s => `<li><a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a></li>`).join('')}</ul></div>` : ''}`;
  app.append(w);
  const r = $('#restart'); if (r) r.onclick = () => { S.pos[d.id] = 0; save(); location.hash = '#' + d.id + '-go'; };
}

/* ---------- الدرس ---------- */
function renderLesson(d) {
  if (!unlocked(d)) { location.hash = '#home'; return; }
  const w = el('div', { class: 'wrap' });
  let i = Math.min(S.pos[d.id] || 0, d.steps.length - 1);
  const top = el('div', { class: 'lesson-top' }, `<a class="x" href="#${d.id}" aria-label="اقفل الدرس">✕</a><div class="prog"><i></i></div><span class="small mute" id="cnt"></span>`);
  const holder = el('div');
  const bar = el('div', { class: 'next-bar' });
  const back = el('button', { class: 'btn ghost small' }, 'رجوع');
  const next = el('button', { class: 'btn hi', style: 'flex:1' }, 'كمّل');
  const r = el('div', { class: 'row' }); r.append(back, next); bar.append(r);
  w.append(top, holder, bar); app.append(w);

  function show() {
    const s = d.steps[i]; const sid = d.id + '-' + i;
    $('.prog i', top).style.width = (i / d.steps.length * 100) + '%';
    $('#cnt', top).textContent = (i + 1) + '/' + d.steps.length;
    holder.innerHTML = '';
    back.style.visibility = i ? 'visible' : 'hidden';
    next.disabled = !(S.solved[sid] || s.t === 'learn' || s.t === 'visual');
    next.textContent = i === d.steps.length - 1 ? 'خلّص اليوم' : 'كمّل';
    const done = (first = true) => {
      if (!S.solved[sid]) { S.solved[sid] = 1; const x = Math.round((XP[s.t] || 5) * (s.boss ? 2 : 1) * (first ? 1 : .6)); addXP(x); toast('+' + x + ' XP'); }
      next.disabled = false;
    };
    const card = renderStep(s, sid, done, d);
    holder.append(card);
    if ((s.t === 'learn' || s.t === 'visual') && !S.solved[sid]) { S.solved[sid] = 1; addXP(XP[s.t]); }
    S.pos[d.id] = i; save();
  }
  back.onclick = () => { if (i > 0) { i--; show(); window.scrollTo(0, 0); } };
  next.onclick = () => {
    if (next.disabled) return;
    if (i < d.steps.length - 1) { i++; show(); window.scrollTo(0, 0); }
    else finishDay(d);
  };
  show();
}

function finishDay(d) {
  const first = !S.done[d.id];
  S.done[d.id] = today(); S.pos[d.id] = 0;
  if (first) addXP(d.boss ? 100 : 50); else save();
  const nx = DAYS.find(x => x.n === d.n + 1);
  app.innerHTML = '';
  const w = el('div', { class: 'wrap done-screen' });
  w.innerHTML = `<div class="big">خلصت ${d.n === 0 ? 'يوم الصفر' : 'اليوم ' + d.n}!</div><div class="stamp">${d.title}</div>
  ${first ? `<p>+${d.boss ? 100 : 50} XP مكافأة اليوم · مجموعك ${S.xp} XP · رتبتك: <b>${rank().name}</b></p>` : '<p>راجعته تاني. المراجعة بتثبّت.</p>'}
  ${d.outro ? `<div class="card" style="text-align:start">${fill(d.outro)}</div>` : ''}
  <div class="row" style="justify-content:center;margin-top:16px">${nx ? `<a class="btn hi" href="#${nx.id}">اليوم اللي بعده: ${nx.title}</a>` : `<a class="btn hi" href="#me">شوف شهادتك</a>`}<a class="btn ghost" href="#home">الخريطة</a></div>`;
  app.append(w); window.scrollTo(0, 0);
}

/* ---------- أنواع الخطوات ---------- */
function renderStep(s, sid, done, d) {
  const card = el('div', { class: 'card step' + (s.boss ? ' boss-card' : '') });
  const kindName = { learn: 'افهم', visual: 'شوف وجرّب', quiz: 'سؤال', sort: 'صنّف', order: 'رتّب', spot: 'اصطاد الغلط', code: 'اكتب كود', prompt: 'معمل الطلبات', task: 'مهمة حقيقية' }[s.t] || '';
  card.append(el('div', { class: 'step-kind' }, (s.boss ? 'زعيم اليوم · ' : '') + kindName));
  if (s.h) card.append(el('h2', {}, fill(s.h)));
  if (s.body) card.append(el('div', { class: 'body' }, fill(s.body)));
  const solved = !!S.solved[sid];
  const T = { learn, visual, quiz, sort, order, spot, code, prompt, task }[s.t];
  if (T) T(card, s, sid, done, solved, d);
  if (s.after) card.append(el('div', { class: 'body' }, fill(s.after)));
  return card;
}
function learn() {}
function visual(card, s) { const v = el('div', { class: 'viz' }); card.insertBefore(v, card.querySelector('.body') ? card.querySelector('.body').nextSibling : null); (window.VIZ[s.kind] || (() => { v.textContent = '…'; }))(v, s); }

function feedback(card, ok, html) { let f = card.querySelector('.feedback'); if (!f) { f = el('div'); card.append(f); } f.className = 'feedback ' + (ok ? 'ok' : 'no'); f.innerHTML = html; }

function quiz(card, s, sid, done, solved) {
  card.append(el('p', { style: 'font-weight:700;font-size:1.05rem' }, fill(s.q)));
  let tries = 0;
  s.opts.forEach((o, k) => {
    const b = el('button', { class: 'opt' }, fill(o));
    if (solved && k === s.a) b.classList.add('ok');
    b.onclick = () => {
      if (card.dataset.ok) return;
      tries++;
      if (k === s.a) { b.classList.add('ok'); card.dataset.ok = 1; feedback(card, true, '<b>صح.</b> ' + fill(s.why || '')); done(tries === 1); }
      else { b.classList.add('no', 'shake'); feedback(card, false, s.no && s.no[k] ? fill(s.no[k]) : 'لأ، فكّر تاني.'); }
    };
    card.append(b);
  });
  if (solved) { card.dataset.ok = 1; feedback(card, true, '<b>صح.</b> ' + fill(s.why || '')); }
}

function sort(card, s, sid, done, solved) {
  const items = s.items.slice(); let k = 0, miss = 0;
  const box = el('div', { class: 'sort-item' }); const bk = el('div', { class: 'buckets' + (s.buckets.length === 3 ? ' three' : '') }); const got = el('div', { class: 'sorted' });
  card.append(box, bk, got);
  const paint = () => { if (k >= items.length) { box.innerHTML = '✓ خلصت كلهم'; bk.style.display = 'none'; return; } box.textContent = items[k][0]; };
  s.buckets.forEach((b, bi) => { const btn = el('button', { class: 'bucket' }, b); btn.onclick = () => {
    if (k >= items.length) return;
    const it = items[k];
    if (it[1] === bi) { got.append(el('span', {}, '✓ ' + esc(it[0].slice(0, 40)))); if (it[2]) feedback(card, true, fill(it[2])); else card.querySelector('.feedback')?.remove(); k++; paint(); if (k >= items.length) { feedback(card, true, '<b>تمام.</b> ' + fill(s.why || '')); done(miss === 0); } }
    else { miss++; box.classList.add('shake'); setTimeout(() => box.classList.remove('shake'), 400); feedback(card, false, it[2] ? fill(it[2]) : 'مش هنا. فكّر تاني.'); }
  }; bk.append(btn); });
  if (solved) { k = items.length; feedback(card, true, '<b>عملتها قبل كده.</b> ' + fill(s.why || '')); }
  paint();
}

function order(card, s, sid, done, solved) {
  const want = s.items; const pool = want.map((t, k) => [t, k]).sort(() => Math.random() - .5);
  let k = 0, miss = 0; const list = el('ol', { class: 'order-list' }); const opts = el('div');
  card.append(list, opts);
  const li = t => { const x = el('li', { dir: 'auto' }); x.textContent = t; return x; };
  if (solved) { want.forEach(t => list.append(li(t))); feedback(card, true, fill(s.why || '')); return; }
  pool.forEach(([t, idx]) => { const b = el('button', { class: 'opt', dir: 'auto' }); b.textContent = t; b.onclick = () => {
    if (idx === k) { list.append(li(t)); b.remove(); k++; card.querySelector('.feedback')?.remove(); if (k === want.length) { feedback(card, true, '<b>بالظبط.</b> ' + fill(s.why || '')); done(miss === 0); } }
    else { miss++; b.classList.add('no', 'shake'); setTimeout(() => b.classList.remove('no', 'shake'), 500); feedback(card, false, 'مش دي اللي بعدها. اسأل نفسك: إيه اللي لازم يحصل الأول؟'); }
  }; opts.append(b); });
}

function spot(card, s, sid, done, solved) {
  const p = el('div', { class: 'spot' }); card.append(p);
  s.parts.forEach(pt => { if (typeof pt === 'string') p.append(document.createTextNode(pt)); else { const sp = el('span', {}, esc(pt[0])); sp.dataset.bad = pt[1] ? 1 : 0; sp.dataset.why = pt[2] || ''; sp.onclick = () => { if (!card.dataset.ok) sp.classList.toggle('sel'); }; p.append(sp); } });
  const chk = el('button', { class: 'btn small', style: 'margin-top:12px' }, 'اتأكد'); card.append(chk);
  const whys = el('div', { class: 'whys' }); card.append(whys);
  let tries = 0;
  const reveal = () => { whys.innerHTML = ''; p.querySelectorAll('span').forEach(sp => { if (sp.dataset.bad === '1') { sp.classList.add('right'); whys.append(el('p', {}, '<b>«' + esc(sp.textContent) + '»</b> — ' + fill(sp.dataset.why))); } }); };
  chk.onclick = () => {
    tries++; let miss = 0, extra = 0;
    p.querySelectorAll('span').forEach(sp => { const bad = sp.dataset.bad === '1', sel = sp.classList.contains('sel'); sp.classList.remove('wrong', 'missed'); if (bad && !sel) miss++; if (!bad && sel) { extra++; sp.classList.add('wrong'); } });
    if (!miss && !extra) { card.dataset.ok = 1; reveal(); chk.remove(); feedback(card, true, '<b>عينك حلوة.</b> ' + fill(s.why || '')); done(tries === 1); }
    else if (tries >= 3) { card.dataset.ok = 1; p.querySelectorAll('span').forEach(sp => sp.classList.remove('sel', 'wrong')); reveal(); chk.remove(); feedback(card, true, 'دي الإجابة. ركّز على الأسباب تحت، هي المهمة.'); done(false); }
    else feedback(card, false, (miss ? `فاتك ${miss} غلط. ` : '') + (extra ? `وعلّمت ${extra} حاجة سليمة (بالأحمر).` : '') + ' جرّب تاني.');
  };
  if (solved) { card.dataset.ok = 1; reveal(); chk.remove(); feedback(card, true, fill(s.why || '')); }
}

/* محرر الكود: التصحيح بيحصل جوه الـ iframe نفسه */
let frameN = 0;
function code(card, s, sid, done, solved) {
  const bagKey = s.save || ('code-' + sid);
  const start = (s.save && S.bag[s.save] && S.bag[s.save].text) || (S.bag['code-' + sid] && S.bag['code-' + sid].text) || resolveStart(s);
  const ed = el('div', { class: 'editor' });
  const ta = el('textarea', { class: 'code', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', 'aria-label': 'محرر الكود' }); ta.value = start;
  const keys = el('div', { class: 'keys' });
  ['<', '>', '/', '=', '"', '{', '}', '(', ')', ';', ':', '.', '#', '-', "'", '[', ']', '⇥'].forEach(k => { const b = el('button', { type: 'button' }, esc(k)); b.onmousedown = e => e.preventDefault(); b.onclick = () => { insert(ta, k === '⇥' ? '  ' : k); }; keys.append(b); });
  ed.append(keys, ta);
  const fr = el('iframe', { class: 'preview', sandbox: 'allow-scripts allow-modals', title: 'المعاينة' });
  const list = el('ul', { class: 'checks' });
  s.checks.forEach(c => list.append(el('li', {}, fill(c[0]))));
  const tools = el('div', { class: 'row', style: 'margin-top:10px' });
  const hint = el('button', { class: 'btn ghost small' }, 'تلميح');
  const sol = el('button', { class: 'btn ghost small' }, 'وريني الحل');
  const reset = el('button', { class: 'btn ghost small' }, 'ابدأ من الأول');
  tools.append(hint, sol, reset);
  card.append(ed, el('h3', {}, 'النتيجة'), fr, el('h3', {}, 'المطلوب'), list, tools);
  const id = 'f' + (++frameN); let tries = 0, okOnce = solved;
  const run = () => {
    const src = ta.value;
    S.bag[bagKey] = Object.assign(S.bag[bagKey] || {}, { title: s.saveTitle || s.h || 'كود', type: 'code', text: src, day: sid.split('-')[0], at: new Date().toISOString() }); save();
    const tests = JSON.stringify(s.checks.map(c => c[1]));
    const checker = `<script>(function(){function go(){var T=${tests.replace(/<\//g, '<\\/')},R=[];for(var i=0;i<T.length;i++){try{R.push(!!(new Function('return ('+T[i]+')'))())}catch(e){R.push(false)}}parent.postMessage({frame:'${id}',R:R},'*')}if(document.readyState==='complete')setTimeout(go,120);else addEventListener('load',function(){setTimeout(go,120)})})();<\/script>`;
    const doc = /<\/body>/i.test(src) ? src.replace(/<\/body>(?![\s\S]*<\/body>)/i, checker + '</body>') : src + checker;
    fr.srcdoc = doc;
  };
  const onMsg = e => {
    if (!e.data || e.data.frame !== id || e.source !== fr.contentWindow) return;
    const R = e.data.R; list.querySelectorAll('li').forEach((li, k) => li.classList.toggle('ok', !!R[k]));
    const need = s.need ? s.need : R.length;
    if (R.filter(Boolean).length >= need && R.slice(0, need).every(Boolean)) { if (!okOnce) { okOnce = true; feedback(card, true, '<b>شغال!</b> ' + fill(s.why || '')); done(tries < 4); } }
  };
  window.addEventListener('message', onMsg);
  const obs = new MutationObserver(() => { if (!document.body.contains(card)) { window.removeEventListener('message', onMsg); obs.disconnect(); } }); obs.observe(app, { childList: true, subtree: true });
  let t; ta.addEventListener('input', () => { tries++; clearTimeout(t); t = setTimeout(run, 450); });
  ta.addEventListener('keydown', e => { if (e.key === 'Tab') { e.preventDefault(); insert(ta, '  '); } });
  hint.onclick = () => feedback(card, false, '<b>تلميح:</b> ' + fill(s.hint || 'اقرا المطلوب سطر سطر.'));
  sol.onclick = () => { if (!s.solution) return; if (tries < 3 && !okOnce && !sol.dataset.sure) { sol.dataset.sure = 1; sol.textContent = 'متأكد؟ جرّب الأول'; return; } const p = el('pre', {}); p.textContent = s.solution; feedback(card, false, '<b>الحل:</b> انسخه بإيدك وافهم كل سطر، متعملش لصق.'); card.querySelector('.feedback').append(p); };
  reset.onclick = () => { if (confirmInline(reset)) { ta.value = resolveStart(s); run(); } };
  if (solved) feedback(card, true, '<b>عملته قبل كده.</b> ' + fill(s.why || ''));
  run();
}
function resolveStart(s) { if (s.from && S.bag[s.from] && S.bag[s.from].text) return s.fromTransform ? s.fromTransform(S.bag[s.from].text) : S.bag[s.from].text; return fill(s.start || ''); }
function confirmInline(b) { if (b.dataset.sure) { delete b.dataset.sure; b.textContent = 'ابدأ من الأول'; return true; } b.dataset.sure = 1; b.textContent = 'اضغط تاني للتأكيد'; setTimeout(() => { delete b.dataset.sure; b.textContent = 'ابدأ من الأول'; }, 3000); return false; }
function insert(ta, txt) { const a = ta.selectionStart, b = ta.selectionEnd; ta.setRangeText(txt, a, b, 'end'); ta.focus(); ta.dispatchEvent(new Event('input')); }

/* معمل الطلبات */
function prompt(card, s, sid, done, solved) {
  const bagKey = s.save || ('prompt-' + sid);
  const vals = (S.bag[bagKey] && S.bag[bagKey].vals) || {};
  const form = el('div'); const out = el('div', { class: 'out' }); const meter = el('div', { class: 'meter' });
  s.fields.forEach(f => {
    form.append(el('label', { for: sid + f[0] }, fill(f[1])));
    const inp = f[3] === 'long' ? el('textarea', { id: sid + f[0], rows: 3 }) : el('input', { type: 'text', id: sid + f[0] });
    inp.placeholder = f[2] || ''; inp.value = vals[f[0]] || ''; inp.dataset.k = f[0];
    inp.addEventListener('input', paint); form.append(inp);
    meter.append(el('i'));
  });
  const row = el('div', { class: 'row', style: 'margin-top:10px' });
  const cp = el('button', { class: 'btn small' }, 'انسخ الطلب');
  const toC = el('a', { class: 'btn ghost small', target: '_blank', rel: 'noopener' }, 'افتحه في Claude');
  const toG = el('a', { class: 'btn ghost small', target: '_blank', rel: 'noopener' }, 'افتحه في ChatGPT');
  row.append(cp, toC, toG);
  card.append(form, el('h3', {}, 'طلبك وهو بيتبني'), meter, out, row);
  function text() { let t = fill(s.template); form.querySelectorAll('[data-k]').forEach(i => { t = t.split('{' + i.dataset.k + '}').join(i.value.trim() || '…'); }); return t; }
  function paint() {
    const v = {}; let n = 0; form.querySelectorAll('[data-k]').forEach(i => { v[i.dataset.k] = i.value; if (i.value.trim().length >= (s.min || 4)) n++; });
    meter.querySelectorAll('i').forEach((m, k) => m.classList.toggle('on', k < n));
    const t = text(); out.textContent = t;
    toC.href = 'https://claude.ai/new?q=' + encodeURIComponent(t); toG.href = 'https://chatgpt.com/?q=' + encodeURIComponent(t);
    bagPut(bagKey, { title: s.saveTitle || s.h, type: s.saveType || 'prompt', text: t, vals: v, day: sid.split('-')[0] });
    if (n >= s.fields.length && !card.dataset.ok) { card.dataset.ok = 1; feedback(card, true, '<b>طلب كامل.</b> ' + fill(s.why || 'جرّبه، واتحفظ في شنطتك.')); done(true); }
  }
  cp.onclick = () => copy(text(), cp);
  paint();
}

/* مهمة حقيقية */
function task(card, s, sid, done, solved) {
  if (s.tracks) {
    const tb = el('div', { class: 'tabs2' }); const body = el('div');
    const keys = Object.keys(s.tracks); const names = { mobile: '📱 من الموبايل', pc: '💻 من الكمبيوتر' };
    const paint = k => { S.track = k; save(); tb.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.k === k)); body.innerHTML = fill(s.tracks[k]); };
    keys.forEach(k => { const b = el('button', {}, names[k] || k); b.dataset.k = k; b.onclick = () => paint(k); tb.append(b); });
    card.append(tb, body); paint(keys.includes(S.track) ? S.track : keys[0]);
  }
  const bagKey = s.save || ('task-' + sid);
  const lab = el('label', { for: 'ta' + sid }, fill(s.field || 'الصق هنا اللي طلع معاك، أو اكتب عملت إيه واتعلمت إيه'));
  const ta = el('textarea', { id: 'ta' + sid, rows: 5 }); ta.value = (S.bag[bagKey] && S.bag[bagKey].text) || '';
  const min = s.min || 30;
  const cnt = el('div', { class: 'small mute' });
  const sub = el('button', { class: 'btn small', style: 'margin-top:8px' }, 'حفظ في الشنطة');
  card.append(lab, ta, cnt, sub);
  const paint = () => { const n = ta.value.trim().length; cnt.textContent = n < min ? `اكتب ${min - n} حرف كمان على الأقل` : 'تمام'; sub.disabled = n < min; };
  ta.addEventListener('input', paint); paint();
  sub.onclick = () => { bagPut(bagKey, { title: s.saveTitle || s.h, type: s.kind || 'note', text: ta.value.trim(), day: sid.split('-')[0] }); feedback(card, true, '<b>اتحفظت في الشنطة.</b> ' + fill(s.why || '')); done(true); };
  if (solved) feedback(card, true, '<b>عملتها.</b> تقدر تعدّل وتحفظ تاني.');
}

function copy(t, b) { const ok = () => { const o = b.textContent; b.textContent = 'اتنسخ ✓'; setTimeout(() => b.textContent = o, 1600); }; if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, () => fallback()); else fallback(); function fallback() { const x = el('textarea'); x.value = t; document.body.append(x); x.select(); try { document.execCommand('copy'); ok(); } catch (e) { toast('حدد النص وانسخه بإيدك'); } x.remove(); } }
function download(name, text, type = 'text/plain') { const a = el('a', { href: URL.createObjectURL(new Blob([text], { type: type + ';charset=utf-8' })), download: name }); document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }

/* ---------- الشنطة ---------- */
function renderBag() {
  const w = el('div', { class: 'wrap' });
  const items = Object.entries(S.bag).filter(([, v]) => v && v.text).sort((a, b) => (b[1].at || '').localeCompare(a[1].at || ''));
  w.innerHTML = `<h1 class="display" style="font-size:2.2rem">الشنطة</h1><p>كل حاجة عملتها في الكورس بتتجمع هنا: طلباتك، كودك، الـ Skills بتاعتك، وردودك على المهام. دي بداية البورتفوليو بتاعك.</p>`;
  if (!items.length) w.append(el('div', { class: 'empty' }, 'لسه فاضية. أول ما تعمل مهمة أو تكتب كود، هيظهر هنا.'));
  const typeName = { code: 'كود', prompt: 'طلب', skill: 'Skill', note: 'مهمة', plan: 'خطة' };
  items.forEach(([k, v]) => {
    const it = el('div', { class: 'bag-item' });
    const day = DAYS.find(d => d.id === v.day);
    it.innerHTML = `<div class="row" style="justify-content:space-between"><h3>${esc(v.title || k)}</h3><span class="pill">${typeName[v.type] || 'ملاحظة'}</span></div><div class="small mute">${day ? (day.n ? 'اليوم ' + day.n : 'يوم الصفر') + ' · ' + day.title : ''}</div>`;
    const pre = el('pre'); pre.textContent = v.text; if (v.type !== 'code') { pre.dir = 'auto'; pre.style.textAlign = 'start'; } it.append(pre);
    const r = el('div', { class: 'row' });
    const c = el('button', { class: 'btn small' }, 'انسخ'); c.onclick = () => copy(v.text, c); r.append(c);
    const ext = v.type === 'code' ? (k === 'skill-md' ? 'SKILL.md' : 'index.html') : (v.type === 'skill' ? 'SKILL.md' : (k + '.txt'));
    const dl = el('button', { class: 'btn ghost small' }, 'نزّل ' + ext); dl.onclick = () => download(ext, v.text, v.type === 'code' ? 'text/html' : 'text/plain'); r.append(dl);
    it.append(r); w.append(it);
  });
  app.append(w);
}

/* ---------- أنا + الشهادة ---------- */
function renderMe() {
  const w = el('div', { class: 'wrap' });
  const doneN = DAYS.filter(d => S.done[d.id]).length; const all = doneN === DAYS.length;
  w.innerHTML = `<h1 class="display" style="font-size:2.2rem">${esc(S.name)}</h1>
  <div class="grid2"><div class="tile"><b>${S.xp}</b>XP</div><div class="tile"><b>${rank().name}</b>رتبتك</div><div class="tile"><b>${doneN}/${DAYS.length}</b>مرحلة</div><div class="tile"><b>${streak()}</b>يوم ورا بعض</div></div>
  <div class="card cert"><h2>الشهادة</h2>${all ? '<p>مبروك. شهادتك جاهزة، ومعاها بورتفوليو منشور على GitHub. الشهادة بتقول إنك خلصت، والبورتفوليو هو اللي بيثبت إنك تعرف.</p><button class="btn hi" id="dlc">نزّل الشهادة (صورة)</button><canvas id="cv" width="1600" height="1130"></canvas>' : `<p>هتتفتح لما تخلّص الأيام كلها (فاضل ${DAYS.length - doneN}).</p>`}</div>
  <div class="card"><h2>اسمك</h2><input type="text" id="nm" value="${esc(S.name)}" maxlength="40"><button class="btn small" id="svn" style="margin-top:8px">احفظ</button></div>
  <div class="card"><h2>نسخة احتياطية</h2><p class="small">تقدّمك محفوظ على الجهاز ده بس. لو هتغيّر الموبايل أو هتمسح المتصفح، خد نسخة.</p>
  <div class="row"><button class="btn small" id="exp">نزّل نسخة</button><button class="btn ghost small" id="cpy">انسخ كنص</button></div>
  <label for="imp">أو الصق نسخة قديمة هنا:</label><textarea id="imp" rows="3" class="ltr" placeholder='{"name":...}'></textarea><button class="btn ghost small" id="impb" style="margin-top:8px">استرجع</button></div>
  <div class="card"><h2>عندك خبرة؟</h2><p class="small">تقدر تفتح كل الأيام من غير ما تخلّص اللي قبلها.</p><button class="btn ghost small" id="opn">${S.open ? 'اقفل الأيام تاني' : 'افتح كل الأيام'}</button></div>`;
  app.append(w);
  $('#svn').onclick = () => { const v = $('#nm').value.trim(); if (v) { S.name = v; save(); toast('اتحفظ'); route(); } };
  $('#exp').onclick = () => download('el-zaka2-backup.json', JSON.stringify(S), 'application/json');
  $('#cpy').onclick = e => copy(JSON.stringify(S), e.target);
  $('#impb').onclick = () => { try { const o = JSON.parse($('#imp').value); if (!o || typeof o !== 'object' || !('xp' in o)) throw 0; S = Object.assign(S, o); save(); toast('رجعت'); route(); } catch (e) { toast('النص ده مش نسخة سليمة'); } };
  $('#opn').onclick = () => { S.open = !S.open; save(); route(); };
  if (all) { drawCert($('#cv')); $('#dlc').onclick = () => { const a = el('a', { href: $('#cv').toDataURL('image/png'), download: 'shahada-el-zaka2-el-egbary.png' }); document.body.append(a); a.click(); a.remove(); }; }
}
async function drawCert(cv) {
  try { await Promise.all([document.fonts.load('80px Lalezar'), document.fonts.load('700 40px "Readex Pro"'), document.fonts.load('400 30px "Readex Pro"')]); } catch (e) {}
  const c = cv.getContext('2d'), W = cv.width, H = cv.height;
  c.fillStyle = '#F4EFE4'; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 9000; i++) { c.fillStyle = `rgba(0,0,0,${Math.random() * .05})`; c.fillRect(Math.random() * W, Math.random() * H, 1.5, 1.5); }
  c.strokeStyle = '#1D1B18'; c.lineWidth = 6; c.strokeRect(50, 50, W - 100, H - 100); c.lineWidth = 2; c.strokeRect(70, 70, W - 140, H - 140);
  c.fillStyle = '#A3122A'; c.fillRect(W - 230, 70, 22, 160); c.fillStyle = '#1F6B4A'; c.fillRect(W - 200, 70, 22, 110);
  c.direction = 'rtl'; c.textAlign = 'center'; c.fillStyle = '#1D1B18';
  c.font = '44px "Readex Pro"'; c.fillText('شهادة إتمام', W / 2, 230);
  c.font = '120px Lalezar'; c.fillText('الذكاء الإجباري', W / 2, 390);
  c.font = '40px "Readex Pro"'; c.fillText('كورس شامل 101', W / 2, 455);
  c.font = '34px "Readex Pro"'; c.fillStyle = '#6B6459'; c.fillText('بنشهد إن', W / 2, 560);
  c.fillStyle = '#F5C518'; const nm = S.name; c.font = '96px Lalezar'; const tw = c.measureText(nm).width; c.fillRect(W / 2 - tw / 2 - 20, 615, tw + 40, 46);
  c.fillStyle = '#1D1B18'; c.fillText(nm, W / 2, 655);
  c.font = '32px "Readex Pro"'; c.fillText('خلّص 15 مرحلة: العقل، والإيد، والاستوديو، والسوق', W / 2, 750);
  c.fillText(`وجمع ${S.xp} نقطة خبرة، ووصل لرتبة «${rank().name}»`, W / 2, 800);
  const last = Object.values(S.done).sort().pop() || today();
  c.font = '28px "Readex Pro"'; c.fillStyle = '#6B6459';
  c.textAlign = 'right'; c.fillText('التاريخ: ' + last, W - 150, H - 150);
  c.textAlign = 'left'; c.fillText('إعداد: زياد البسيوني', 150, H - 150);
  c.textAlign = 'center'; c.font = '22px "Readex Pro"'; c.fillText('الشهادة دي إتمام للكورس، والشغل المنشور هو الإثبات الحقيقي.', W / 2, H - 95);
}

/* ---------- عن الكورس ---------- */
function renderGuide() {
  const w = el('div', { class: 'wrap' });
  w.innerHTML = `<h1 class="display" style="font-size:2.2rem">عن الكورس</h1>
  <div class="card"><h2>إزاي تمشي فيه</h2><ul>
  <li><b>يوم بيوم.</b> كل يوم من 45 لـ 90 دقيقة. أسبوعين لو مكثف، وبراحتك لو مش مستعجل.</li>
  <li><b>كل يوم ليه هدف</b> بيقرّبك من المهمة الكبيرة: أول عميل.</li>
  <li><b>الزعيم</b> في آخر بعض الأيام: مهمة أكبر بتجمع اللي اتعلمته.</li>
  <li><b>المهام الحقيقية</b> بتتعمل برا الموقع (في Claude أو ChatGPT أو GitHub)، وبترجع تلزق النتيجة.</li>
  <li><b>متغشّش من الـ AI في التمارين.</b> الكورس عن إنك تشتغل معاه، مش إنه يشتغل بدالك. الفرق ده هو اللي هيخلّي حد يدفعلك.</li></ul></div>
  <div class="card"><h2>محتاج إيه؟</h2><ul><li>موبايل ونت. الكمبيوتر اختياري، وبيفتحلك أجزاء زيادة (Blender وفيديو بالكود).</li><li>حساب Claude مجاني، وحساب ChatGPT أو Gemini مجاني، وحساب GitHub مجاني.</li><li>كل الأدوات في الكورس ليها نسخة ببلاش. الحدود المجانية بتتغير، فلو حاجة بقت بفلوس، دوّر على البديل اللي بنذكره.</li></ul></div>
  <div class="card"><h2>عن الخصوصية</h2><p>مفيش تسجيل ولا تتبع. اسمك وتقدّمك وشنطتك متخزنين في متصفحك بس.</p></div>
  <div class="card"><h2>إعداد</h2><p><b>زياد البسيوني</b>. المحتوى اتراجع على مصادر رسمية في ديسمبر 2026، وكل يوم فيه روابط مصادره.</p><p class="small mute">الكورس مش تابع لأي شركة من الشركات المذكورة فيه.</p></div>
  ${S.name ? '' : '<a class="btn hi full" href="#home">ابدأ الكورس</a>'}`;
  app.append(w);
}

paintStats();
route();
})();
