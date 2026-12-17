/* رسوم تفاعلية صغيرة. كل واحدة بتاخد صندوق وتملاه. */
window.VIZ = (() => {
const h = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.innerHTML = x; return e; };
const btn = (txt, cls = 'btn small') => h('button', cls, txt);
const V = {};

/* 1) الموديل بيكمّل الجملة كلمة كلمة */
V.tokens = (box) => {
  const tree = {
    '': [['النهارده', 46], ['أنا', 31], ['مصر', 23]],
    'النهارده': [['الجو', 52], ['عندي', 30], ['هنروح', 18]],
    'أنا': [['عايز', 49], ['تعبان', 28], ['بحب', 23]],
    'مصر': [['أم', 61], ['بلد', 25], ['فيها', 14]],
    'النهارده الجو': [['حر', 58], ['حلو', 33], ['أزرق', 9]],
    'النهارده عندي': [['امتحان', 55], ['شغل', 35], ['زرافة', 10]],
    'النهارده هنروح': [['البحر', 47], ['الشغل', 41], ['القمر', 12]],
    'أنا عايز': [['أتعلم', 50], ['أنام', 38], ['أطير', 12]],
    'أنا تعبان': [['جدًا', 60], ['شوية', 32], ['أخضر', 8]],
    'أنا بحب': [['الكورة', 44], ['القهوة', 41], ['الأسفلت', 15]],
    'مصر أم': [['الدنيا', 92], ['الحضارة', 6], ['الكوسة', 2]],
    'مصر بلد': [['جميلة', 55], ['كبيرة', 37], ['مربعة', 8]],
    'مصر فيها': [['النيل', 64], ['ناس', 30], ['ثلج', 6]]
  };
  const sent = h('div', 'tok-sent'); const rows = h('div'); const info = h('p', 'small mute');
  const again = btn('من الأول', 'btn ghost small');
  box.append(h('p', 'small', 'اختار الكلمة اللي بعدها. الأرقام هي «احتمال» كل كلمة عند الموديل.'), sent, rows, info, again);
  let cur = '';
  const draw = () => {
    sent.textContent = cur || '…'; rows.innerHTML = '';
    const opts = tree[cur];
    if (!opts) { info.innerHTML = 'كده الجملة خلصت. الموديل الحقيقي بيعمل كده آلاف المرات بسرعة، على مستوى أجزاء كلمات اسمها <b>tokens</b>.'; return; }
    info.textContent = 'الموديل غالبًا بيختار الأعلى، بس مش دايمًا. شوية عشوائية بتخلي الرد يتغير كل مرة.';
    opts.forEach(([w, p]) => { const r = h('div', 'tok-row'); const b = h('button', '', w); const bar = h('div', 'b', '<i style="width:0"></i>'); r.append(b, bar, h('em', '', p + '%')); rows.append(r); requestAnimationFrame(() => setTimeout(() => bar.firstChild.style.width = p + '%', 30)); b.onclick = () => { cur = (cur ? cur + ' ' : '') + w; if (p < 15) info.innerHTML = '<b>اخترت كلمة احتمالها ضعيف</b>، وده بالظبط شكل «الهلوسة»: جملة شكلها مظبوط ومعناها غلط.'; setTimeout(draw, p < 15 ? 1400 : 0); }; });
  };
  again.onclick = () => { cur = ''; draw(); };
  draw();
};

/* 2) نافذة السياق */
V.context = (box) => {
  const msgs = ['انت: اسمي سارة', 'انت: بدرس تجارة', 'Claude: أهلًا يا سارة', 'انت: لخّصلي المحاضرة دي (40 صفحة)', 'Claude: الملخص…', 'انت: اعمل أسئلة عليها', 'Claude: 10 أسئلة…', 'انت: وكمان جدول مذاكرة', 'Claude: الجدول…', 'انت: فاكر اسمي إيه؟'];
  const win = h('div', 'ctx'); const p = h('p', 'small'); const b = btn('ضيف رسالة'); const r = btn('من الأول', 'btn ghost small');
  const row = h('div', 'row'); row.append(b, r);
  box.append(h('p', 'small', 'الصندوق ده هو «نافذة السياق»: كل اللي الموديل شايفه في اللحظة دي. الموديل بيفتكر اللي جوه الصندوق بس.'), win, row, p);
  let k = 0;
  b.onclick = () => {
    if (k >= msgs.length) return;
    const m = h('div', '', msgs[k]); if (k === 3) m.style.padding = '18px 10px'; win.append(m); k++;
    const items = [...win.children]; const max = 6;
    items.forEach((x, i) => x.classList.toggle('gone', i < items.length - max));
    if (k === msgs.length) p.innerHTML = '<b>اسمك وقع برا الصندوق.</b> في الحقيقة النافذة كبيرة جدًا، بس الفكرة واحدة: المحادثات الطويلة جدًا بتتلخص أو بتتنسى أطرافها. الحل: ابدأ محادثة جديدة لكل مهمة، وحط المعلومات المهمة في أول الرسالة أو في Project.';
  };
  r.onclick = () => { win.innerHTML = ''; k = 0; p.textContent = ''; };
};

/* 3) الويب: طلب ورد */
V.web = (box) => {
  const flow = h('div', 'flow'); const A = h('div', 'box', '📱<br>متصفحك'); const B = h('div', 'box', '🌐<br>DNS'); const C = h('div', 'box', '🖥️<br>السيرفر');
  flow.append(A, h('span', 'arr', '⟷'), B, h('span', 'arr', '⟷'), C);
  const pk = h('div', 'packet', '<span style="inset-inline-start:0;opacity:0"></span>'); const s = pk.firstChild;
  const log = h('div', 'log'); const go = btn('افتح موقع');
  box.append(flow, pk, go, log);
  const steps = [[A, '0%', 'كتبت: ziad.github.io'], [B, '38%', 'DNS: العنوان ده رقمه 185.199.108.153'], [C, '80%', 'طلب: هات الصفحة الرئيسية (GET /)'], [C, '80%', 'السيرفر: خد index.html و style.css'], [A, '0%', 'المتصفح بيقرا HTML ويرسم الصفحة ✓']];
  go.onclick = () => { log.textContent = ''; go.disabled = true; let i = 0; s.style.opacity = 1;
    const tick = () => { [A, B, C].forEach(x => x.classList.remove('on')); if (i >= steps.length) { go.disabled = false; s.style.opacity = 0; return; } const [x, pos, t] = steps[i]; x.classList.add('on'); s.textContent = i < 3 ? 'طلب' : 'رد'; s.style.insetInlineStart = pos; log.textContent += t + '\n'; i++; setTimeout(tick, 1100); };
    tick(); };
};

/* 4) شجرة HTML */
V.tree = (box) => {
  const code = [['html', 0], ['body', 1], ['header', 2], ['h1', 3], ['main', 2], ['p', 3], ['ul', 3], ['li', 4], ['li', 4]];
  const wrap = h('div'); const chips = h('div', 'chips');
  const make = (i) => { const [t] = code[i]; const n = h('div', 'nest', `<b>&lt;${t}&gt;</b>`); n.dataset.t = t; n.dataset.i = i; return n; };
  const nodes = code.map((_, i) => make(i)); const stack = [wrap];
  code.forEach(([, d], i) => { while (stack.length > d + 1) stack.pop(); stack[stack.length - 1].append(nodes[i]); stack.push(nodes[i]); });
  nodes[3].append(document.createTextNode(' اسمي'));nodes[5].append(document.createTextNode(' فقرة'));nodes[7].append(document.createTextNode(' مشروع ١'));nodes[8].append(document.createTextNode(' مشروع ٢'));
  ['html', 'body', 'header', 'h1', 'main', 'p', 'ul', 'li'].forEach(t => { const b = h('button', '', '&lt;' + t + '&gt;'); b.onclick = () => { chips.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); nodes.forEach(n => n.classList.toggle('on', n.dataset.t === t)); }; chips.append(b); });
  box.append(h('p', 'small', 'كل وسم صندوق، وجوه الصندوق صناديق. دوس على وسم تشوف مكانه.'), chips, wrap);
};

/* 5) Box model */
V.box = (box) => {
  const outer = h('div', 'boxm'); const b = h('div', 'b'); const c = h('div', 'c', 'المحتوى'); b.append(c); outer.append(b);
  const ctl = h('div'); const vals = { margin: 10, border: 4, padding: 12 };
  const names = { margin: 'margin', border: 'border', padding: 'padding' };
  const css = h('pre');
  const paint = () => { outer.style.padding = vals.margin + 'px'; b.style.borderWidth = vals.border + 'px'; c.style.padding = vals.padding + 'px'; css.textContent = `.card {\n  margin: ${vals.margin}px;   /* المسافة برا */\n  border: ${vals.border}px solid; /* البرواز */\n  padding: ${vals.padding}px;  /* المسافة جوه */\n}`; };
  Object.keys(vals).forEach(k => { const r = h('div', 'range'); const inp = h('input'); inp.type = 'range'; inp.min = 0; inp.max = 40; inp.value = vals[k]; const o = h('b', '', vals[k]); inp.oninput = () => { vals[k] = +inp.value; o.textContent = inp.value; paint(); }; r.append(h('span', 'ltr', names[k]), inp, o); ctl.append(r); });
  box.append(outer, ctl, css); paint();
};

/* 6) Flexbox */
V.flex = (box) => {
  const fb = h('div', 'flexbox', '<i>١</i><i>٢</i><i>٣</i>');
  const st = { 'flex-direction': 'row', 'justify-content': 'flex-start', 'align-items': 'stretch' };
  const opts = { 'flex-direction': ['row', 'column'], 'justify-content': ['flex-start', 'center', 'space-between', 'flex-end'], 'align-items': ['stretch', 'flex-start', 'center', 'flex-end'] };
  const css = h('pre');
  box.append(fb);
  Object.keys(opts).forEach(p => { const ch = h('div', 'chips'); ch.append(h('span', 'small', p + ':')); opts[p].forEach(v => { const b = h('button', v === st[p] ? 'on' : '', v); b.onclick = () => { st[p] = v; ch.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); paint(); }; ch.append(b); }); box.append(ch); });
  box.append(css);
  const paint = () => { Object.assign(fb.style, { flexDirection: st['flex-direction'], justifyContent: st['justify-content'], alignItems: st['align-items'] }); css.textContent = `.row {\n  display: flex;\n${Object.entries(st).map(([k, v]) => `  ${k}: ${v};`).join('\n')}\n}`; };
  paint();
  box.append(h('p', 'small mute', 'ملحوظة: الصفحة عربي (من اليمين)، فـ flex-start هنا معناها «اليمين».'));
};

/* 7) Git */
V.git = (box) => {
  const wrap = h('div', 'git'); const where = h('p', 'small'); box.append(h('p', 'small', 'كل commit نقطة محفوظة برسالة. الفرع (branch) نسخة تجرّب فيها من غير ما تبوّظ الأصل.'), wrap, where);
  const log = h('div', 'log'); const row = h('div', 'row');
  const bc = btn('commit'), bb = btn('branch جديد', 'btn ghost small'), bm = btn('merge', 'btn ghost small'), br = btn('من الأول', 'btn ghost small');
  row.append(bc, bb, bm, br); box.append(row, log);
  let main, side, onSide;
  const reset = () => { main = [{ m: 'أول نسخة' }]; side = null; onSide = false; log.textContent = 'git init\ngit commit -m "أول نسخة"'; draw(); };
  const draw = () => {
    const W = Math.max(320, (main.length + (side ? side.length : 0) + 1) * 70); let s = `<svg viewBox="0 0 ${W} 130" height="130" width="${W}" xmlns="http://www.w3.org/2000/svg" font-family="Readex Pro" font-size="11">`;
    s += `<line x1="30" y1="40" x2="${30 + (main.length - 1) * 70}" y2="40" stroke="currentColor" stroke-width="3"/>`;
    main.forEach((c, i) => { s += `<circle cx="${30 + i * 70}" cy="40" r="11" fill="${c.merge ? '#1F6B4A' : '#F5C518'}" stroke="currentColor" stroke-width="2.5"/><text x="${30 + i * 70}" y="72" text-anchor="middle" fill="currentColor">${c.m}</text>`; });
    if (side) { const x0 = 30 + side.from * 70; s += `<path d="M${x0} 40 C ${x0 + 30} 40, ${x0 + 30} 100, ${x0 + 70} 100 L ${x0 + side.length * 70} 100" stroke="#A3122A" stroke-width="3" fill="none"/>`; side.forEach((c, i) => { s += `<circle cx="${x0 + (i + 1) * 70}" cy="100" r="10" fill="#F4EFE4" stroke="#A3122A" stroke-width="2.5"/><text x="${x0 + (i + 1) * 70}" y="124" text-anchor="middle" fill="currentColor">${c.m}</text>`; }); }
    where.innerHTML = 'إنت دلوقتي على: <b>' + (side && onSide ? 'فرع التجربة (tagroba)' : 'الأصل (main)') + '</b>';
    wrap.innerHTML = s + '</svg>';
  };
  const msgs = ['ضفت العنوان', 'غيرت الألوان', 'صلحت الموبايل', 'ضفت صور'];
  bc.onclick = () => { const m = msgs[(main.length + (side ? side.length : 0)) % msgs.length]; if (onSide) side.push({ m }); else main.push({ m }); log.textContent += `\ngit commit -m "${m}"`; draw(); };
  bb.onclick = () => { if (side) return; side = []; side.from = main.length - 1; onSide = true; log.textContent += '\ngit switch -c tagroba'; draw(); };
  bm.onclick = () => { if (!side || !side.length) return; main.push({ m: 'دمج التجربة', merge: 1 }); side = null; onSide = false; log.textContent += '\ngit switch main\ngit merge tagroba'; draw(); };
  br.onclick = reset; reset();
};

/* 8) حلقة الإيجنت */
V.agent = (box) => {
  const L = h('div', 'loop'); const parts = ['١. فكّر', '٢. استخدم أداة', '٣. شوف النتيجة', '٤. خلصت؟'].map(t => { const d = h('div', '', t); L.append(d); return d; });
  const log = h('div', 'log'); const go = btn('شغّل الإيجنت');
  box.append(h('p', 'small', 'المهمة: «رتّبلي صور الرحلة في فولدرات حسب اليوم، وابعتلي لينك». الشات العادي بيرد مرة. الإيجنت بيلف في الدايرة دي لحد ما يخلص.'), L, go, log);
  const script = [[0, 'محتاج أشوف الصور الأول'], [1, 'أداة: اعرض الملفات → 84 صورة'], [2, 'كل صورة ليها تاريخ تصوير'], [0, 'هعمل 4 فولدرات حسب التاريخ'], [1, 'أداة: انقل الملفات'], [2, '3 صور مالهاش تاريخ!'], [0, 'هحطهم في فولدر «مش متأكد» وأقول له'], [1, 'أداة: اعمل لينك مشاركة'], [3, 'خلصت ✓ ورجعت لك بالنتيجة والملاحظة']];
  go.onclick = () => { go.disabled = true; log.textContent = ''; let i = 0; const t = () => { parts.forEach(p => p.classList.remove('on')); if (i >= script.length) { go.disabled = false; return; } const [k, m] = script[i]; parts[k].classList.add('on'); log.textContent += m + '\n'; i++; setTimeout(t, 950); }; t(); };
};

/* 9) MCP */
V.mcp = (box) => {
  const hub = h('div', 'hub'); const out = h('div', 'log');
  const tools = [['Google Drive', 'هات آخر ملف PDF اسمه «عقد» ولخّصه'], ['Blender', 'اعمل أوضة فيها كنبة ولمبة دافية وصوّرها'], ['GitHub', 'افتح issue بالمشاكل اللي لقيتها في الموقع'], ['Gmail', 'دوّر على إيميل العميل وجهّز رد (من غير ما تبعت)'], ['Figma', 'هات ألوان التصميم ده واعملها CSS'], ['Notion', 'ضيف المهام دي لجدول المشروع'], ['Calendar', 'لاقيلي ساعة فاضية الأسبوع الجاي'], ['Canva', 'اعمل بوست بالمقاس ده']];
  const pos = [[1, 1], [1, 2], [1, 3], [2, 1], [2, 3], [3, 1], [3, 2], [3, 3]];
  hub.append(Object.assign(h('div', 'core', 'الـ AI'), {}));
  tools.forEach(([n, ex], i) => { const b = h('button', '', n); b.style.gridRow = pos[i][0]; b.style.gridColumn = pos[i][1]; b.onclick = () => { hub.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); out.textContent = `انت: «${ex}»\n\nالـ AI ⟵MCP⟶ ${n}\nبيطلب أداة من ${n}، ياخد النتيجة، ويكمّل.`; }; hub.append(b); });
  out.textContent = 'MCP زي فيشة موحّدة: أي أداة تعمل «فيشة MCP» تقدر تتوصل بأي AI بيدعمها. دوس على أداة.';
  box.append(hub, out);
};

/* 10) Skill بتتحمّل امتى */
V.skill = (box) => {
  const skills = [['brand-posts', 'بوستات سوشيال بهوية البراند: ألوان وخطوط وطريقة الكلام'], ['cv-arabic', 'سي في عربي وإنجليزي للخريجين بالقالب الثابت'], ['client-reply', 'ردود على العملا بنبرة الاستوديو وسياسة التعديلات']];
  const asks = [['اكتبلي رد على عميل بيطلب تعديل رابع', 2], ['اعملي بوست عن خصم الجمعة', 0], ['ساعدني في سي في لأختي', 1], ['إيه عاصمة اليابان؟', -1]];
  const list = h('div'); const out = h('div', 'log'); const ch = h('div', 'chips'); ch.style.direction = 'rtl';
  skills.forEach(([n, d]) => { const it = h('div', 'nest', `<b>${n}</b><div class="small">${d}</div>`); list.append(it); });
  asks.forEach(([a, k]) => { const b = h('button', '', a); b.style.fontFamily = 'Readex Pro'; b.onclick = () => { ch.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); [...list.children].forEach((x, i) => x.classList.toggle('on', i === k)); out.textContent = k < 0 ? 'ولا Skill وصفها مناسب ← بيرد عادي، ومفيش تعليمات زيادة اتحمّلت.' : `قرا الأوصاف بس (سطر لكل Skill)\nلقى «${skills[k][0]}» مناسبة\n← حمّل ملف SKILL.md كله ومشي على تعليماته`; }; ch.append(b); });
  box.append(h('p', 'small', 'الـ AI بيشوف «الوصف» بس لحد ما يحتاج الـ Skill. اختار طلب:'), ch, list, out);
};

/* 11) تشريح برومبت صورة */
V.anatomy = (box) => {
  const parts = [['a1', 'بورتريه لست مصرية كبيرة بتبيع عيش', 'الموضوع: مين/إيه في الصورة. لو مش واضح، الأداة هتخمّن.'], ['a2', 'في سوق شعبي الصبح بدري', 'المكان والوقت: بيحدد الجو كله.'], ['a3', 'إضاءة شمس جانبية دافية وضباب خفيف', 'الإضاءة: أهم عنصر في «الإحساس».'], ['a4', 'لقطة متوسطة، عدسة 50mm، عمق ميدان قليل', 'الكاميرا: حجم اللقطة والعدسة. إنت مصوّر، استخدمها.'], ['a5', 'ألوان دافية باهتة شوية، حبيبات فيلم', 'الستايل والألوان.'], ['a6', 'من غير كلام مكتوب، 4:5', 'القيود والمقاس.']];
  const p = h('div', 'anat'); const why = h('div', 'log', 'دوس على أي جزء.');
  parts.forEach(([c, t, w], i) => { const s = h('span', c, t); s.onclick = () => why.textContent = w; p.append(s); if (i < parts.length - 1) p.append(document.createTextNode('، ')); });
  box.append(p, why);
};

/* 12) خط إنتاج الفيديو */
V.pipeline = (box) => {
  const st = [['١ الفكرة', 'جملة واحدة: الفيديو بيقول إيه ولمين'], ['٢ السكريبت', 'الكلام والمشاهد، بالثانية'], ['٣ ستوري بورد', 'صورة لكل لقطة (أداة صور)'], ['٤ الحركة', 'تحويل الصور لفيديو، أو موشن بالكود'], ['٥ الصوت', 'تعليق صوتي، مزيكا مرخصة، مؤثرات'], ['٦ المونتاج', 'CapCut أو DaVinci: قص وترجمة وتلوين'], ['٧ التسليم', 'المقاس الصح لكل منصة']];
  const tl = h('div', 'timeline'); const d = h('div', 'log', 'دوس على مرحلة.');
  st.forEach(([t, x]) => { const c = h('div', '', `<b>${t}</b>${x}`); c.onclick = () => { tl.querySelectorAll('div').forEach(e => e.classList.toggle('on', e === c)); d.textContent = t + ': ' + x + (t.startsWith('٣') || t.startsWith('٤') ? '\nدي المرحلة اللي الـ AI بيوفر فيها أكتر وقت.' : t.startsWith('١') || t.startsWith('٢') ? '\nدي مرحلتك إنت. الـ AI يساعد، بس الفكرة بتاعتك.' : ''); }; tl.append(c); });
  box.append(tl, d);
};

/* 13) DOM: JavaScript بيغيّر الصفحة */
V.dom = (box) => {
  const page = h('div', 'nest', '<h3 style="margin:0">عداد الزيارات</h3><p style="margin:0">الرقم: <b class="n">0</b></p>');
  const code = h('pre'); code.textContent = `let n = 0;\nbutton.addEventListener('click', () => {\n  n = n + 1;\n  num.textContent = n;\n});`;
  const b = btn('دوس (click)');
  let n = 0; b.onclick = () => { n++; page.querySelector('.n').textContent = n; page.classList.add('on'); setTimeout(() => page.classList.remove('on'), 300); };
  box.append(page, b, code, h('p', 'small', 'HTML هو الصفحة، CSS شكلها، وJavaScript هو اللي «يسمع» الضغطة ويغيّر الصفحة.'));
};

return V;
})();
