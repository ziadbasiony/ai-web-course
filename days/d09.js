DAYS.push({
id: 'd9', n: 9, act: 2, time: '70 دقيقة', boss: true, pc: true,
title: 'Git وGitHub: انشر',
sub: 'شغل على موبايلك = محدش شافه. شغل على النت بلينك = بورتفوليو.',
goal: 'تفهم Git وGitHub، وتنشر البورتفوليو بتاعك على لينك حقيقي <code>اسمك.github.io</code> ببلاش.',
sources: [['GitHub Pages docs', 'https://docs.github.com/en/pages/quickstart'], ['GitHub Skills (كورسات تفاعلية ببلاش)', 'https://skills.github.com'], ['GitHub Desktop', 'https://desktop.github.com']],
steps: [
{ t: 'learn', h: 'Git غير GitHub', body: `
<ul>
<li><b>Git:</b> برنامج بيحفظ «لقطات» من مشروعك. كل لقطة اسمها <b>commit</b> وليها رسالة. تقدر ترجع لأي لقطة في أي وقت. زي «حفظ اللعبة» بالظبط.</li>
<li><b>GitHub:</b> موقع بيشيل مشاريع Git على النت. تشاركها، وتشتغل مع ناس، وتنشر مواقع.</li>
<li><b>Repository (repo):</b> فولدر المشروع بكل تاريخه.</li>
<li><b>Branch:</b> نسخة تجرّب فيها من غير ما تبوّظ الأصل.</li>
<li><b>Pull Request:</b> «أنا عملت تعديل، راجعوه قبل ما يدخل الأصل».</li>
<li><b>GitHub Pages:</b> بيحوّل الـ repo لموقع منشور ببلاش.</li>
</ul>` },
{ t: 'visual', kind: 'git', h: 'جرّب بإيدك' },
{ t: 'quiz', q: 'أنهي رسالة commit أحسن؟',
  opts: ['update', 'أضفت الوضع الليلي وصلّحت لون العنوان', 'asdfgh'], a: 1,
  why: 'بعد شهرين، أو لما عميل يسألك «غيّرت إيه؟»، الرسالة دي هي اللي هتنقذك.' },
{ t: 'order', h: 'خطوات النشر', items: ['أعمل repo عام اسمه username.github.io', 'أضيف ملف اسمه index.html', 'ألزق كود البورتفوليو من الشنطة', 'أعمل Commit برسالة واضحة', 'أتأكد من Settings ثم Pages', 'أستنى دقيقتين وأفتح اللينك'],
  why: 'الاسم لازم يبقى بالظبط اسم حسابك + .github.io عشان يبقى الموقع الرئيسي بتاعك.' },
{ t: 'task', boss: true, h: 'الزعيم: البورتفوليو على النت', body: `
<p>اللحظة اللي كنا مستنيينها. كود البورتفوليو في <a href="#bag">الشنطة</a> (اسمه «البورتفوليو»)، انسخه من هناك.</p>`,
  tracks: {
    mobile: `<ol>
<li>افتح <a href="https://github.com/new" target="_blank" rel="noopener">github.com/new</a> من المتصفح (مش التطبيق).</li>
<li><b>Repository name:</b> اكتب <code>username.github.io</code> بس حط اسم حسابك مكان username. اختار <b>Public</b>، وبعدين <b>Create repository</b>.</li>
<li>دوس على <b>creating a new file</b>. اسم الملف: <code>index.html</code></li>
<li>الزق الكود، وانزل دوس <b>Commit changes</b>، واكتب رسالة: «أول نسخة من البورتفوليو».</li>
<li>روح <b>Settings</b> ثم <b>Pages</b>، واتأكد إن Source: <b>Deploy from a branch</b>، وBranch: <b>main</b>.</li>
<li>بعد دقيقة أو اتنين افتح: <code>https://username.github.io</code></li>
</ol>
<p class="small">لو الصفحة مش مظبوطة على الموبايل، فعّل «Desktop site» من قايمة المتصفح.</p>`,
    pc: `<p><b>الطريقة السهلة:</b> نفس خطوات الموبايل من المتصفح، أو برنامج <a href="https://desktop.github.com" target="_blank" rel="noopener">GitHub Desktop</a>.</p>
<p><b>طريقة المحترفين (الترمينال):</b> اعمل الـ repo فاضي على الموقع، وبعدين:</p>
<pre>git clone https://github.com/USERNAME/USERNAME.github.io
cd USERNAME.github.io
# حط index.html هنا
git add index.html
git commit -m "أول نسخة من البورتفوليو"
git push</pre>` },
  field: 'الزق لينك موقعك المنشور:', min: 12, save: 'portfolio-url', saveTitle: 'لينك البورتفوليو', why: 'مبروك. إنت دلوقتي عندك موقع على النت كاتبه بإيدك. ابعته لحد واحد على الأقل النهارده.' },
{ t: 'learn', h: 'اعمل الـ repo بتاعك يبان محترف', body: `
<ul>
<li><b>README.md:</b> ملف بيظهر في صفحة الـ repo: المشروع ده إيه، ومعمول بإيه، ولينكه. مكتوب بـ <b>Markdown</b> (<code># عنوان</code> و<code>- نقطة</code> و<code>**تقيل**</code>).</li>
<li><b>Profile README:</b> لو عملت repo باسم حسابك بالظبط (من غير .github.io) وفيه README، هيظهر في أول صفحة بروفايلك. ده كارت تعريفك للعملا.</li>
<li><b>commits صغيرة وكتير</b> بتوري إنك شغال بجد. تاريخ الـ repo نفسه بقى سي في.</li>
</ul>
<div class="note">GitHub Skills فيه كورسات تفاعلية ببلاش لو عايز تتعمق في Git.</div>` },
{ t: 'task', h: 'أول تعديل منشور', body: '<p>غيّر حاجة صغيرة في موقعك (مشروع جديد في القايمة، أو جملة أحسن). في GitHub افتح <code>index.html</code>، ودوس على القلم (Edit)، وعدّل، واعمل Commit برسالة واضحة. واستنى دقيقة وشوف التغيير على اللينك.</p>',
  field: 'اكتب رسالة الـ commit اللي كتبتها، وغيّرت إيه:', min: 20, saveTitle: 'أول تعديل', why: 'ده اللي هتعمله مع كل عميل: تعديل، وcommit، ونشر.' }
],
outro: '<p><b>خلصت فصل الإيد.</b> عندك موقع منشور كاتبه بإيدك، وبتعرف تبني بالـ AI وتصلّح بنفسك. <b>بكرة</b> نفتح الاستوديو: صور وتصميم.</p>'
});
