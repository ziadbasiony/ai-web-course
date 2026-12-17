(() => {
const P5 = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>اسمي | بورتفوليو</title>
</head>
<body>
  <header>
    <h1>اسمي</h1>
    <p>بعمل محتوى وتصميم ومواقع بالذكاء الاصطناعي.</p>
  </header>
  <main>
    <section>
      <h2>شغلي</h2>
      <ul>
        <li>مشروع أول</li>
        <li>مشروع تاني</li>
        <li>مشروع تالت</li>
      </ul>
    </section>
  </main>
  <footer>
    <a href="https://wa.me/201000000000">كلمني واتساب</a>
  </footer>
</body>
</html>`;
const styleText = "[...document.querySelectorAll('style')].map(s => s.textContent).join(' ')";
DAYS.push({
id: 'd6', n: 6, act: 2, time: '75 دقيقة',
title: 'CSS: الإخراج',
sub: 'نفس الممثلين، بإضاءة وملابس وكادر. النهارده صفحتك هتبقى ليها شخصية.',
goal: 'تكتب CSS بإيدك: ألوان وخطوط، ومسافات (box model)، وترتيب بـ flexbox، وصفحة مظبوطة على الموبايل.',
sources: [['web.dev: Learn CSS', 'https://web.dev/learn/css'], ['MDN: CSS', 'https://developer.mozilla.org/en-US/docs/Web/CSS'], ['Google Fonts: عربي', 'https://fonts.google.com/?subset=arabic']],
steps: [
{ t: 'learn', h: 'شكل القاعدة', body: `
<pre>h1 {
  color: #A3122A;
  font-size: 40px;
}</pre>
<ul><li><code>h1</code>: <b>مين</b> (اسمه selector).</li><li><code>color</code>: <b>إيه</b> اللي هيتغير (property).</li><li><code>#A3122A</code>: <b>القيمة</b>. وكل سطر بيخلص بـ <code>;</code></li></ul>
<p>بتحط CSS جوه <code>&lt;style&gt;</code> في الـ <code>&lt;head&gt;</code>. وتقدر تختار بالوسم (<code>p</code>)، أو بكلاس (<code>.card</code>، وفي HTML تكتب <code>class="card"</code>)، أو بـ id (<code>#contact</code>).</p>
<p><b>الألوان:</b> بالاسم (<code>red</code>)، أو بالكود (<code>#1D1B18</code>). أي أداة ألوان أو الـ AI يطلعلك كود.</p>` },
{ t: 'code', h: 'لوّن صفحتك', body: '<p>ده البورتفوليو بتاعك من امبارح. ضيف <code>&lt;style&gt;</code> جوه <code>&lt;head&gt;</code> وفيه: لون خلفية للـ <code>body</code>، ولون للـ <code>h1</code>، وخط للـ <code>body</code> بـ <code>font-family</code>.</p>',
  save: 'portfolio', saveTitle: 'البورتفوليو (index.html)', start: P5,
  checks: [
    ['خلفية ملوّنة للـ body', "getComputedStyle(document.body).backgroundColor !== 'rgba(0, 0, 0, 0)'"],
    ['لون للـ h1 غير الأسود', "!!document.querySelector('h1') && getComputedStyle(document.querySelector('h1')).color !== 'rgb(0, 0, 0)'"],
    ['font-family للصفحة', styleText + ".includes('font-family')"]
  ],
  hint: 'قبل &lt;/head&gt; اكتب:<br>&lt;style&gt;<br>body { background: #F4EFE4; font-family: Tahoma, sans-serif; }<br>h1 { color: #A3122A; }<br>&lt;/style&gt;',
  solution: `<style>
  body { background: #F4EFE4; color: #1D1B18; font-family: Tahoma, sans-serif; }
  h1 { color: #A3122A; }
</style>`,
  why: 'لاحظ إنك مغيّرتش حرف في المحتوى. ده فصل الشكل عن المحتوى، وهو قوة CSS.' },
{ t: 'visual', kind: 'box', h: 'كل عنصر صندوق (Box model)', body: '<p>حرّك وشوف: <b>padding</b> مسافة جوه البرواز، و<b>border</b> البرواز، و<b>margin</b> مسافة برا البرواز بينه وبين اللي جنبه.</p>' },
{ t: 'learn', h: 'المقاسات والتوسيط', body: `
<ul>
<li><code>px</code> مقاس ثابت. <code>rem</code> نسبة لحجم الخط (أحسن للنصوص). <code>%</code> نسبة من الأب. <code>vw</code> نسبة من عرض الشاشة.</li>
<li>عشان المحتوى ميبقاش ممطوط على الكمبيوتر: <code>max-width: 720px; margin: 0 auto;</code> كده العرض بيقف عند 720 والعنصر يتوسّط.</li>
<li><code>border-radius</code> بيدوّر الزوايا. <code>box-shadow</code> ضل.</li>
</ul>
<pre>main {
  max-width: 720px;
  margin: 0 auto;
  padding: 16px;
}
section {
  background: white;
  padding: 20px;
  border-radius: 16px;
}</pre>` },
{ t: 'code', h: 'اعمل «كروت»', body: '<p>خلي الـ <code>main</code> ليه عرض أقصى ومتوسّط، والـ <code>section</code> كارت: خلفية مختلفة، و<code>padding</code>، وزوايا مدوّرة.</p>',
  save: 'portfolio', saveTitle: 'البورتفوليو (index.html)', start: P5,
  checks: [
    ['main ليه max-width', "!!document.querySelector('main') && getComputedStyle(document.querySelector('main')).maxWidth !== 'none'"],
    ['main متوسّط (margin auto)', styleText + ".replace(/\\s/g,'').match(/main\\{[^}]*margin:[^;]*auto/) !== null"],
    ['section ليها padding', "!!document.querySelector('section') && parseFloat(getComputedStyle(document.querySelector('section')).paddingTop) > 0"],
    ['section زواياها مدوّرة', "!!document.querySelector('section') && parseFloat(getComputedStyle(document.querySelector('section')).borderTopLeftRadius) > 0"]
  ],
  hint: 'جوه &lt;style&gt; زوّد:<br>main { max-width: 720px; margin: 0 auto; }<br>section { background: white; padding: 20px; border-radius: 16px; }',
  solution: `main { max-width: 720px; margin: 0 auto; padding: 16px; }
section { background: #FBF8F1; padding: 20px; border-radius: 16px; box-shadow: 0 4px 14px #0001; }`,
  why: 'الكارت ده هو أشهر شكل في الويب كله. دلوقتي إنت عارف إزاي بيتعمل.' },
{ t: 'visual', kind: 'flex', h: 'Flexbox: رصّ العناصر جنب بعض' },
{ t: 'learn', h: 'فكّر في الموبايل الأول', body: `
<p>أغلب الناس هتفتح موقعك من الموبايل. فاكتب الشكل للموبايل الأول، وبعدين قول «لو الشاشة كبيرة، اعمل كذا»:</p>
<pre>ul {
  display: flex;
  flex-wrap: wrap;   /* لو مفيش مكان، انزل سطر */
  gap: 10px;
  list-style: none;
  padding: 0;
}
li { flex: 1 1 100%; }      /* موبايل: كل مشروع سطر */

@media (min-width: 700px) {
  li { flex: 1 1 30%; }     /* شاشة كبيرة: 3 جنب بعض */
}</pre>
<p><code>@media</code> معناها «الكلام ده يشتغل بس لما الشرط يتحقق».</p>` },
{ t: 'code', h: 'المشاريع جنب بعض', body: '<p>خلي قايمة المشاريع <code>flex</code> بتنزل سطر (<code>flex-wrap</code>)، وكل مشروع كارت صغير. وزوّد <code>@media</code> للشاشات الكبيرة.</p><p class="small">المعاينة هنا عرضها زي الموبايل، فهتشوف شكل الموبايل.</p>',
  save: 'portfolio', saveTitle: 'البورتفوليو (index.html)', start: P5,
  checks: [
    ['القايمة display: flex', "!!document.querySelector('ul') && getComputedStyle(document.querySelector('ul')).display === 'flex'"],
    ['flex-wrap: wrap', "!!document.querySelector('ul') && getComputedStyle(document.querySelector('ul')).flexWrap === 'wrap'"],
    ['كل مشروع ليه خلفية أو برواز', "!!document.querySelector('li') && (getComputedStyle(document.querySelector('li')).backgroundColor !== 'rgba(0, 0, 0, 0)' || parseFloat(getComputedStyle(document.querySelector('li')).borderTopWidth) > 0)"],
    ['فيه @media', "[...document.styleSheets].some(s => { try { return [...s.cssRules].some(r => r.type === 4) } catch (e) { return false } })"]
  ],
  hint: 'ul { display: flex; flex-wrap: wrap; gap: 10px; list-style: none; padding: 0; }<br>li { flex: 1 1 100%; background: #fff; padding: 12px; border-radius: 12px; }<br>@media (min-width: 700px) { li { flex: 1 1 30%; } }',
  solution: `ul { display: flex; flex-wrap: wrap; gap: 10px; list-style: none; padding: 0; }
li { flex: 1 1 100%; background: #fff; padding: 12px; border-radius: 12px; border: 1px solid #ddd; }
@media (min-width: 700px) { li { flex: 1 1 30%; } }`,
  why: 'دي اسمها «responsive design»، وكل عميل هيسألك عليها.' },
{ t: 'quiz', q: 'عايز مسافة بين كلام الكارت وبروازه من جوه. تستخدم إيه؟',
  opts: ['margin', 'padding', 'gap'], a: 1, why: 'padding جوه البرواز، وmargin براه، وgap بين العناصر اللي جوه flex.' },
{ t: 'learn', h: 'عين المصمم: 5 قواعد', body: `
<ol>
<li><b>تباين:</b> الكلام لازم يتقري بسهولة على الخلفية.</li>
<li><b>تدرّج:</b> حاجة واحدة هي الأهم (العنوان)، والباقي أصغر منها.</li>
<li><b>مساحة فاضية:</b> متخافش من الفراغ. الزحمة هي اللي بتبان رخيصة.</li>
<li><b>خطين بالكتير:</b> واحد للعناوين وواحد للكلام. للعربي من Google Fonts: Cairo، وTajawal، وReadex Pro، وLalezar للعناوين.</li>
<li><b>3 ألوان أساسية:</b> خلفية، ولون الكلام، ولون مميز واحد. واحفظهم في متغيرات:</li>
</ol>
<pre>:root {
  --bg: #F4EFE4;
  --ink: #1D1B18;
  --main: #1F6B4A;
}
h1 { color: var(--main); }</pre>
<p>كده لو عايز تغيّر اللون، تغيّره في مكان واحد.</p>` },
{ t: 'code', boss: true, h: 'الزعيم: هوية لموقعك', body: '<p>اختار خط عربي من Google Fonts وحطه بـ <code>&lt;link&gt;</code> في الـ head، واعمل ألوانك كمتغيرات في <code>:root</code>، واستخدمها بـ <code>var()</code>. اسأل الـ AI: «اقترح 3 ألوان لبورتفوليو صانع محتوى، دافية وحديثة»، بس <mark>إنت اللي تختار وتكتب</mark>.</p>',
  save: 'portfolio', saveTitle: 'البورتفوليو (index.html)', start: P5,
  checks: [
    ['خط من Google Fonts (link)', "[...document.querySelectorAll('link')].some(l => (l.href||'').includes('fonts.googleapis.com'))"],
    ['متغير --main في :root', "getComputedStyle(document.documentElement).getPropertyValue('--main').trim() !== ''"],
    ['بتستخدم var( في الستايل', styleText + ".includes('var(--')"],
    ['body بيستخدم الخط الجديد', "getComputedStyle(document.body).fontFamily.split(',').length >= 1 && " + styleText + ".match(/font-family:\\s*['\"]?(Cairo|Tajawal|Readex|Lalezar|Almarai|Noto|IBM|Amiri|El Messiri|Changa|Rubik|Alexandria|Vazirmatn|Marhey|Reem)/i) !== null"]
  ],
  hint: 'في الـ head:<br>&lt;link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&amp;display=swap" rel="stylesheet"&gt;<br>وفي الستايل:<br>:root { --main: #1F6B4A; }<br>body { font-family: Cairo, sans-serif; }<br>h1 { color: var(--main); }',
  solution: `<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;700&display=swap" rel="stylesheet">
<style>
  :root { --bg: #F4EFE4; --ink: #1D1B18; --main: #1F6B4A; }
  body { background: var(--bg); color: var(--ink); font-family: Cairo, sans-serif; }
  h1 { color: var(--main); }
</style>`,
  why: 'بقى عندك «هوية»: خط وألوان ثابتين تقدر تغيّرهم في ثانية. ده نفس اللي بيعمله أي Design System.' }
],
outro: '<p>صفحتك بقى ليها شكل. <b>بكرة:</b> JavaScript، والصفحة تبتدي تتحرك وترد عليك.</p>'
});
})();
