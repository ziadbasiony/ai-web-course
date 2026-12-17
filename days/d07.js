(() => {
const P6 = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>اسمي | بورتفوليو</title>
  <style>
    :root { --bg: #F4EFE4; --ink: #1D1B18; --main: #1F6B4A; }
    body { background: var(--bg); color: var(--ink); font-family: Tahoma, sans-serif; }
    main { max-width: 720px; margin: 0 auto; padding: 16px; }
    section { background: #fff; padding: 20px; border-radius: 16px; }
    h1 { color: var(--main); }
  </style>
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
const scriptText = "[...document.querySelectorAll('script')].map(s => s.textContent).join(' ')";
DAYS.push({
id: 'd7', n: 7, act: 2, time: '75 دقيقة',
title: 'JavaScript: الحركة',
sub: 'لحد دلوقتي صفحتك صورة حلوة. النهارده تبقى بترد عليك.',
goal: 'تفهم أساسيات JavaScript (متغيرات، ودوال، وشروط، وقوايم)، وتخلي صفحة ترد على الضغط، وتضيف وضع ليلي لموقعك.',
sources: [['MDN: JavaScript first steps', 'https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting'], ['javascript.info', 'https://javascript.info']],
steps: [
{ t: 'learn', h: 'JavaScript في 5 دقايق', body: `
<p>بتكتبه جوه <code>&lt;script&gt;</code> قبل <code>&lt;/body&gt;</code> على طول (عشان العناصر تكون اتعملت قبله).</p>
<pre>// ده تعليق، الكمبيوتر بيتجاهله
const name = "زياد";      // متغير ثابت (مش هيتغير)
let count = 0;            // متغير ممكن يتغير
count = count + 1;

const projects = ["فيلم", "بوستر", "موقع"];  // قايمة (array)
projects.length           // 3

function hello(person) {  // دالة: وصفة بتتعاد
  return "أهلًا يا " + person;
}
hello(name)               // "أهلًا يا زياد"</pre>
<p>وأهم 3 أوامر مع الصفحة: <code>document.querySelector('#id')</code> هات عنصر، و<code>.textContent</code> غيّر كلامه، و<code>.addEventListener('click', …)</code> اسمع الضغط.</p>` },
{ t: 'visual', kind: 'dom', h: 'HTML وCSS وJS مع بعض' },
{ t: 'code', h: 'أول زرار بيشتغل', body: '<p>كمّل السطر الناقص: لما حد يدوس على الزرار، العنوان يتغير لأي كلام تختاره.</p>',
  start: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head><meta charset="utf-8"></head>
<body>
  <h1 id="title">أهلًا</h1>
  <button id="btn">دوس هنا</button>

  <script>
    // 1) هات الزرار والعنوان
    const btn = document.querySelector('#btn');
    const title = document.querySelector('#title');

    // 2) لما حد يدوس، غيّر كلام العنوان
    // btn.addEventListener('click', () => { ... });

  </script>
</body>
</html>`,
  checks: [
    ['بتسمع الضغط (addEventListener أو onclick)', scriptText + ".replace(/\\/\\/.*$/gm,'').match(/addEventListener|onclick/) !== null"],
    ['لما ندوس، العنوان بيتغير', "(() => { const t = document.querySelector('#title'), b = document.querySelector('#btn'); if (!t || !b) return false; const a = t.textContent; b.click(); return t.textContent !== a; })()"]
  ],
  hint: "btn.addEventListener('click', () => {<br>&nbsp;&nbsp;title.textContent = 'اشتغل!';<br>});",
  solution: `btn.addEventListener('click', () => {
  title.textContent = 'اشتغل!';
});`,
  why: 'ده نفس اللي بيحصل في كل زرار «أضف للسلة» في الدنيا: يسمع، ويغيّر.' },
{ t: 'learn', h: 'القرار والتكرار والصدفة', body: `
<pre>// شرط
if (count > 3) {
  title.textContent = "كفاية!";
} else {
  title.textContent = "كمان";
}

// تكرار على قايمة
for (const p of projects) {
  console.log(p);
}

// رقم عشوائي من 0 لـ 2
const i = Math.floor(Math.random() * 3);
projects[i]   // عنصر عشوائي (العد بيبدأ من 0)</pre>` },
{ t: 'code', h: 'مولّد حِكَم عشوائي', body: '<p>اعمل قايمة <code>quotes</code> فيها 3 حِكَم أو أمثال على الأقل، ولما ندوس على الزرار، واحدة عشوائية تظهر في <code>#out</code>.</p>',
  start: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Tahoma, sans-serif; text-align: center; padding: 30px; background: #F4EFE4; }
    #out { font-size: 24px; min-height: 80px; margin: 20px 0; }
    button { font-size: 18px; padding: 10px 24px; border-radius: 12px; }
  </style>
</head>
<body>
  <p id="out">دوس عشان تاخد حكمة</p>
  <button id="go">هات حكمة</button>

  <script>
    const quotes = [
      // اكتب هنا 3 جمل على الأقل، كل واحدة بين "" وبعدها ,
    ];

  </script>
</body>
</html>`,
  checks: [
    ['القايمة فيها 3 جمل على الأقل', "typeof quotes !== 'undefined' && Array.isArray(quotes) && quotes.length >= 3"],
    ['الزرار بيحط جملة من القايمة في #out', "(() => { const b = document.querySelector('#go'), o = document.querySelector('#out'); if (!b || !o || typeof quotes === 'undefined') return false; b.click(); return quotes.includes(o.textContent.trim()); })()"],
    ['الجملة بتتغير (عشوائي)', "(() => { const b = document.querySelector('#go'), o = document.querySelector('#out'); if (!b || !o) return false; const seen = new Set(); for (let k = 0; k < 25; k++) { b.click(); seen.add(o.textContent); } return seen.size >= 2; })()"]
  ],
  hint: "const quotes = [\"…\", \"…\", \"…\"];<br>document.querySelector('#go').addEventListener('click', () => {<br>&nbsp;&nbsp;const i = Math.floor(Math.random() * quotes.length);<br>&nbsp;&nbsp;document.querySelector('#out').textContent = quotes[i];<br>});",
  solution: `const quotes = [
  "اللي ميعرفش يقول عدس",
  "اسأل مجرّب ولا تسأل حكيم",
  "الصبر مفتاح الفرج"
];
document.querySelector('#go').addEventListener('click', () => {
  const i = Math.floor(Math.random() * quotes.length);
  document.querySelector('#out').textContent = quotes[i];
});`,
  why: 'قايمة + عشوائية + زرار. بنفس الفكرة تعمل «مين يدفع الحساب؟» أو «نتفرج على إيه؟».' },
{ t: 'quiz', q: 'متغير هيتغير قيمته كذا مرة (زي عدّاد). تكتبه بإيه؟',
  opts: ['const', 'let', 'مش فارقة'], a: 1, why: 'const للحاجات اللي مش هتتغير، وlet للي هتتغير. استخدم const دايمًا إلا لو محتاج تغيّر.' },
{ t: 'code', boss: true, h: 'الزعيم: وضع ليلي لموقعك', body: `<p>ده البورتفوليو بتاعك. ضيف:</p><ol><li>زرار <code>&lt;button id="theme"&gt;🌙&lt;/button&gt;</code> في الـ header.</li><li>CSS لـ <code>body.dark</code> بخلفية غامقة وكلام فاتح.</li><li>سكريبت: لما ندوس على الزرار، <code>document.body.classList.toggle('dark')</code>.</li></ol><p class="small">متحطش <code>transition</code> على الخلفية في التمرين ده عشان التصحيح يشتغل.</p>`,
  save: 'portfolio', saveTitle: 'البورتفوليو (index.html)', start: P6,
  checks: [
    ['فيه زرار #theme', "!!document.querySelector('#theme')"],
    ['الضغط بيحط ويشيل الكلاس dark', "(() => { const b = document.querySelector('#theme'); if (!b) return false; const a = document.body.classList.contains('dark'); b.click(); const c = document.body.classList.contains('dark'); b.click(); return a !== c; })()"],
    ['الخلفية بتتغير فعلًا', "(() => { const b = document.querySelector('#theme'); if (!b) return false; const x = getComputedStyle(document.body).backgroundColor; b.click(); const y = getComputedStyle(document.body).backgroundColor; b.click(); return x !== y; })()"]
  ],
  hint: "في الـ header: &lt;button id=\"theme\"&gt;🌙&lt;/button&gt;<br>في الستايل: body.dark { background: #16140F; color: #EFE9DD; }<br>قبل &lt;/body&gt;:<br>&lt;script&gt;<br>document.querySelector('#theme').addEventListener('click', () =&gt; document.body.classList.toggle('dark'));<br>&lt;/script&gt;",
  solution: `<!-- في الـ header -->
<button id="theme">🌙</button>

/* في الستايل */
body.dark { background: #16140F; color: #EFE9DD; }
body.dark section { background: #201D17; }

<!-- قبل </body> -->
<script>
  document.querySelector('#theme').addEventListener('click', () => {
    document.body.classList.toggle('dark');
  });
</script>`,
  why: 'موقعك بقى فيه HTML وCSS وJavaScript، كاتبهم بإيدك. ده موقع حقيقي.' },
{ t: 'learn', h: 'الغلط طبيعي: إزاي تصلّحه', body: `
<p>كل مبرمج بيغلط كل يوم. أشهر الأغلاط:</p>
<ul>
<li>اسم غلط: <code>#Btn</code> والعنصر اسمه <code>btn</code>. JavaScript بيفرّق بين الكابيتال والسمول.</li>
<li>علامة ناقصة: قوس <code>)</code> أو <code>}</code> أو علامة تنصيص.</li>
<li>السكريبت قبل العنصر: بيدوّر عليه قبل ما يتعمل.</li>
</ul>
<p><b>طلب الـ AI الصح وقت الغلط:</b></p>
<pre dir="rtl" style="text-align:right">ده الكود بتاعي، والمفروض لما أدوس الزرار يحصل كذا، بس اللي بيحصل كذا. ورسالة الخطأ: (الزقها).
اشرحلي الغلط فين وليه، ومتكتبليش الكود الصح. أنا هصلحه.</pre>
<p>«متكتبليش الحل» دي اللي بتخليك تتعلم.</p>` },
{ t: 'quiz', q: "كتبت document.querySelector('#Title') والعنصر عندك id=\"title\". النتيجة؟",
  opts: ['هيشتغل عادي', 'هيرجع null والكود بعده هيضرب', 'هيغيّر لون العنوان'], a: 1, why: 'Title غير title. أول حاجة تبص عليها لما حاجة مبتشتغلش: الأسماء.' }
],
outro: '<p>إنت دلوقتي بتكتب HTML وCSS وJS. <b>بكرة:</b> تبني بالـ AI بسرعة عشر أضعاف، وإنت فاهم بيعمل إيه، مش بتنسخ وتلزق وتدعي.</p>'
});
})();
