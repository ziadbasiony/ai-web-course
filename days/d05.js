DAYS.push({
id: 'd5', n: 5, act: 2, time: '70 دقيقة',
title: 'الويب وHTML',
sub: 'كل موقع شفته في حياتك عبارة عن ملفات نص. النهارده تكتب أول ملف.',
goal: 'تفهم الموقع بيوصلك إزاي، وتكتب بإيدك هيكل البورتفوليو بتاعك بـ HTML.',
sources: [['MDN: أساسيات HTML', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content'], ['web.dev: Learn HTML', 'https://web.dev/learn/html']],
steps: [
{ t: 'learn', h: 'الموقع = 3 ملفات وسيرفر', body: `
<p>أي موقع في الدنيا معمول من 3 لغات، وكل واحدة ليها دور. تخيّلها فيلم:</p>
<ul>
<li><b>HTML:</b> السيناريو والممثلين. <i>إيه</i> اللي موجود في الصفحة: عنوان، وفقرة، وصورة، وزرار.</li>
<li><b>CSS:</b> الملابس والإضاءة والكادر. شكله <i>إزاي</i>: ألوان، وخطوط، ومسافات.</li>
<li><b>JavaScript:</b> الأكشن. إيه اللي <i>يحصل</i> لما تدوس.</li>
</ul>
<p>الملفات دي قاعدة على كمبيوتر شغال 24 ساعة اسمه <b>سيرفر</b>. لما تكتب عنوان موقع، متصفحك بيطلبها، ويقراها، ويرسم الصفحة.</p>` },
{ t: 'visual', kind: 'web', h: 'شوف الرحلة' },
{ t: 'learn', h: 'الوسم: الطوبة بتاعة HTML', body: `
<p>HTML عبارة عن <b>وسوم (tags)</b>. كل وسم بيقول للمتصفح «ده إيه»:</p>
<pre>&lt;p&gt;أنا مصوّر وصانع أفلام&lt;/p&gt;</pre>
<p><code>&lt;p&gt;</code> فتحة، و<code>&lt;/p&gt;</code> قفلة (فيها <code>/</code>)، والكلام في النص. <code>p</code> يعني paragraph: فقرة.</p>
<p>بعض الوسوم ليها <b>خصائص</b> بتديها معلومة زيادة:</p>
<pre>&lt;a href="https://wa.me/201000000000"&gt;كلمني واتساب&lt;/a&gt;</pre>
<p><code>href</code> هنا بتقول اللينك رايح فين. وفيه وسوم ملهاش قفلة، زي الصورة: <code>&lt;img src="me.jpg" alt="صورتي"&gt;</code></p>` },
{ t: 'visual', kind: 'tree', h: 'الوسوم جوه بعض' },
{ t: 'code', h: 'أول صفحة ليك', body: '<p>بين <code>&lt;body&gt;</code> و<code>&lt;/body&gt;</code> اكتب عنوان <code>&lt;h1&gt;</code> فيه اسمك، وتحته فقرة <code>&lt;p&gt;</code> فيها جملة عنك. الأزرار اللي فوق الكيبورد فيها الرموز اللي بتحتاجها.</p>',
  start: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <title>صفحتي</title>
</head>
<body>

</body>
</html>`,
  checks: [['عنوان <h1> فيه اسمك', "document.querySelector('h1') && document.querySelector('h1').textContent.trim().length > 1"], ['فقرة <p> فيها جملة عنك', "[...document.querySelectorAll('p')].some(p => p.textContent.trim().length > 5)"]],
  hint: 'اكتب: &lt;h1&gt;اسمك&lt;/h1&gt; وفي السطر اللي بعده &lt;p&gt;جملة عنك&lt;/p&gt;. متنساش القفلة بالـ /.',
  solution: `<body>
  <h1>زياد</h1>
  <p>بصوّر وبعمل أفلام قصيرة.</p>
</body>`,
  why: 'دي أول صفحة ويب ليك. حرفيًا كده بيبدأ أي موقع.' },
{ t: 'learn', h: 'الوسوم اللي هتستخدمها 90% من الوقت', body: `
<pre>&lt;h1&gt; … &lt;h6&gt;   عناوين (h1 واحد بس في الصفحة)
&lt;p&gt;            فقرة
&lt;a href=""&gt;    لينك
&lt;img src="" alt=""&gt;  صورة (alt = وصفها)
&lt;ul&gt; &lt;li&gt;     قايمة بنقط
&lt;ol&gt; &lt;li&gt;     قايمة بأرقام
&lt;strong&gt;       كلام مهم (تقيل)
&lt;button&gt;       زرار
&lt;header&gt; &lt;main&gt; &lt;section&gt; &lt;footer&gt;   أجزاء الصفحة</pre>
<p>والمهم للعربي: <code>&lt;html lang="ar" dir="rtl"&gt;</code> عشان الصفحة تبدأ من اليمين، و<code>&lt;meta charset="utf-8"&gt;</code> عشان الحروف تظهر صح، و<code>&lt;meta name="viewport"…&gt;</code> عشان تبقى مظبوطة على الموبايل.</p>` },
{ t: 'quiz', q: 'الخاصية alt في الصورة بتعمل إيه؟',
  opts: ['بتخلي الصورة أحلى', 'وصف للصورة: بيقراه الكفيف ببرنامج القراية، وبيظهر لو الصورة مفتحتش، وجوجل بيفهم منه', 'بتحدد مقاس الصورة'],
  a: 1, why: 'alt من أسهل الحاجات اللي بتفرّق بين شغل محترف وشغل هاوي، وبتخلي موقعك ينفع للكل.' },
{ t: 'order', h: 'رتّب هيكل أي صفحة', items: ['<!DOCTYPE html>', '<html lang="ar" dir="rtl">', '<head>', '<title>…</title>', '</head>', '<body>', '</body>', '</html>'],
  why: 'الـ head فيه معلومات عن الصفحة (مش بتظهر)، والـ body فيه اللي بيظهر.' },
{ t: 'code', h: 'هيكل البورتفوليو بتاعك', body: '<p>ده الملف اللي هيفضل معاك لآخر الكورس، وهتنشره على النت يوم 9. املا الأماكن اللي عليها تعليق <code>&lt;!-- --&gt;</code> (التعليقات مش بتظهر في الصفحة).</p><p class="small">لينك الواتساب: <code>https://wa.me/20</code> وبعدها رقمك من غير أول صفر.</p>',
  save: 'portfolio', saveTitle: 'البورتفوليو (index.html)',
  start: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>اسمك | بورتفوليو</title>
</head>
<body>
  <header>
    <!-- h1 فيه اسمك، وتحته p: بتعمل إيه في جملة -->

  </header>

  <main>
    <section>
      <h2>شغلي</h2>
      <!-- ul فيها 3 li، كل واحدة مشروع عملته أو هتعمله -->

    </section>
  </main>

  <footer>
    <!-- a للتواصل: واتساب أو إيميل -->

  </footer>
</body>
</html>`,
  checks: [
    ['اسمك في <h1> جوه <header>', "!!document.querySelector('header h1') && document.querySelector('header h1').textContent.trim().length > 1"],
    ['جملة عنك في <p> جوه <header>', "!!document.querySelector('header p') && document.querySelector('header p').textContent.trim().length > 5"],
    ['قايمة فيها 3 مشاريع على الأقل جوه <section>', "document.querySelectorAll('section ul li').length >= 3"],
    ['لينك تواصل <a href> في <footer>', "[...document.querySelectorAll('footer a')].some(a => (a.getAttribute('href')||'').length > 5)"],
    ['غيّرت «اسمك» في <title> لاسمك الحقيقي', "!document.title.includes('اسمك')"]
  ],
  hint: 'المشاريع: &lt;ul&gt; وجواها &lt;li&gt;مشروع&lt;/li&gt; تلات مرات. اللينك: &lt;a href="https://wa.me/20100…"&gt;كلمني&lt;/a&gt;',
  solution: `<header>
  <h1>زياد البسيوني</h1>
  <p>مصوّر وصانع أفلام، وبعمل محتوى بالذكاء الاصطناعي.</p>
</header>
<main>
  <section>
    <h2>شغلي</h2>
    <ul>
      <li>فيلم قصير عن الموالد</li>
      <li>بوستات لصفحة محل</li>
      <li>موقع البورتفوليو ده</li>
    </ul>
  </section>
</main>
<footer>
  <a href="https://wa.me/201000000000">كلمني واتساب</a>
</footer>
<!-- وغيّر <title> لاسمك -->`,
  why: 'الهيكل جاهز. شكله لسه «سادة»، بكرة نلبّسه بـ CSS.' },
{ t: 'task', h: 'افتح موقع بعين المبرمج', body: `
<p>افتح أي موقع بتحبه، وبص على 5 حاجات فيه، وخمّن كل واحدة وسمها إيه: عنوان (<code>h1</code>؟)، ولينك (<code>a</code>)، وصورة (<code>img</code>)، وزرار (<code>button</code>)، وقايمة (<code>ul</code>).</p>`,
  tracks: { mobile: '<p><b>أندرويد (Chrome):</b> اكتب قبل عنوان الموقع <code>view-source:</code> هتشوف الكود كله. ابحث فيه عن <code>&lt;h1</code>.<br><b>آيفون:</b> سفاري مش بيعرض الكود. خمّن من الشكل، وبعدين اسأل Claude: «الجزء ده في موقع كذا غالبًا معمول بأنهي وسم؟»</p>', pc: '<p>دوس كليك يمين على أي حاجة ← <b>Inspect</b> (أو F12). هتشوف الوسم بتاعها بالظبط، وتقدر تعدّل فيه مؤقتًا وتشوف الصفحة بتتغير.</p>' },
  field: 'الموقع، والـ 5 حاجات، والوسوم اللي خمّنتها:', min: 50, saveTitle: 'تشريح موقع', why: 'من النهارده مش هتشوف أي موقع زي الأول.' }
],
outro: '<p>كتبت HTML بإيدك. <b>بكرة:</b> CSS، والصفحة السادة دي هتبقى ليها شخصية.</p>'
});
