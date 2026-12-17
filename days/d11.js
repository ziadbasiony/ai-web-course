DAYS.push({
id: 'd11', n: 11, act: 3, time: '80 دقيقة', pc: true,
title: 'الفيديو والصوت',
sub: 'تلات طرق تعمل بيها فيديو: تولّده، أو تكتبه بالكود، أو تمنتجه بالـ AI. وإنت مخرج، فده ملعبك.',
goal: 'تعرف خط إنتاج الفيديو بالـ AI، وتكتب برومبت لقطة، وتعمل فيديو قصير للفرن، وتعمل حركة بالكود (أساس الفيديو البرمجي).',
sources: [['HyperFrames (HTML لفيديو، مفتوح المصدر)', 'https://github.com/heygen-com/hyperframes'], ['Remotion (فيديو بـ React)', 'https://www.remotion.dev/docs/ai'], ['Kling AI', 'https://klingai.com'], ['DaVinci Resolve (مونتاج ببلاش)', 'https://www.blackmagicdesign.com/products/davinciresolve'], ['YouTube Audio Library', 'https://studio.youtube.com']],
steps: [
{ t: 'visual', kind: 'pipeline', h: 'خط الإنتاج', body: '<p>الـ AI مش بيلغي خطوات الإنتاج. بيسرّع شوية منها.</p>' },
{ t: 'learn', h: '3 طرق للفيديو', body: `
<ol>
<li><b>توليد (Generate):</b> تكتب وصف أو ترفع صورة، يطلّعلك لقطة 5-10 ثواني. أدوات زي <b>Kling</b> (فيه رصيد مجاني بيتجدد)، و<b>Veo</b> من جوجل، و<b>Dreamina/CapCut</b>. حلو للقطات الجو والحركة. صعب فيه التحكم الدقيق.</li>
<li><b>بالكود (Code):</b> الفيديو عبارة عن صفحة ويب متحركة بتتحوّل MP4. <b>HyperFrames</b> (من HeyGen، مفتوح المصدر ومجاني) بيستخدم HTML وCSS، يعني اللي اتعلمته! و<b>Remotion</b> بيستخدم React. ممتاز للموشن جرافيك والتايتلز والإنفوجرافيك والترجمة. محتاج كمبيوتر وNode.js.</li>
<li><b>مونتاج بالـ AI:</b> <b>CapCut</b> (ترجمة تلقائية، وقص، وإزالة خلفية)، و<b>DaVinci Resolve</b> (ببلاش، احترافي).</li>
</ol>
<div class="note">أحسن نتيجة غالبًا خليط: لقطات متولّدة، وعناوين وموشن بالكود، ومونتاج وصوت بإيدك.</div>` },
{ t: 'learn', h: 'برومبت الفيديو = لقطة واحدة', body: `
<ul>
<li><b>لقطة واحدة، حركة واحدة.</b> «راجل بيعجن وبعدين بيخبز وبعدين بيبيع» ده 3 لقطات، اعملهم 3 مرات.</li>
<li><b>حركة الكاميرا:</b> push in (تقرّب)، pan (تلف)، static (ثابتة)، handheld (في الإيد). إنت عارفهم أحسن من أي حد.</li>
<li><b>ابدأ من صورة:</b> image-to-video بيديك تحكم أكتر بكتير من النص لوحده. اعمل الصورة الأول (امبارح)، وبعدين حرّكها.</li>
<li><b>المدة والمقاس:</b> 9:16 للريلز، و16:9 لليوتيوب.</li>
</ul>` },
{ t: 'prompt', h: 'برومبت لقطة', body: '<p>أول لقطة في إعلان الفرن (10 ثواني إجمالي، 3 لقطات).</p>',
  fields: [['shot', 'الموضوع والحركة (حاجة واحدة)', 'رغيف عيش بيتنفخ جوه الفرن'], ['cam', 'حركة الكاميرا', 'push in بطيء من بعيد لقريب'], ['mood', 'الإضاءة والإحساس', 'نار برتقالي، ودخان خفيف، ودفا'], ['tech', 'المدة والمقاس', '4 ثواني، 9:16'], ['no', 'ممنوع', 'من غير ناس، ومن غير كلام مكتوب']],
  template: `{shot}.
Camera: {cam}.
Mood & light: {mood}.
{tech}. {no}.`, min: 3,
  save: 'shot', saveTitle: 'برومبت لقطة الفرن', why: 'لاحظ إن حركة الكاميرا مكتوبة بالإنجليزي. أغلب أدوات الفيديو بتفهمها أحسن كده.' },
{ t: 'learn', h: 'الصوت: نص الفيديو', body: `
<ul>
<li><b>تعليق صوتي:</b> صوتك إنت غالبًا أحسن من أي صوت AI للمحتوى المحلي. ولو استخدمت أداة تحويل نص لصوت، جرّب العامية قبل ما تسلّم.</li>
<li><b>استنساخ الصوت:</b> <mark>صوت حد تاني من غير إذنه = لأ.</mark> ده تزييف.</li>
<li><b>مزيكا:</b> YouTube Audio Library فيها مزيكا ببلاش. أدوات مزيكا الـ AI ليها شروط استخدام تجاري مختلفة، اقراها قبل ما تسلّم لعميل.</li>
<li><b>الترجمة على الشاشة:</b> أغلب الناس بتتفرج من غير صوت. اعمل ترجمة دايمًا.</li>
</ul>` },
{ t: 'code', h: 'حركة بالكود: تايتل متحرك', body: '<p>ده أساس الفيديو البرمجي: CSS animation. خلي العنوان يدخل بحركة (<code>@keyframes</code>) ويتأخر شوية عن الخلفية. ودي بالظبط الطريقة اللي HyperFrames بيحوّل بيها الصفحة لفيديو.</p>',
  save: 'title-anim', saveTitle: 'تايتل متحرك',
  start: `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <link href="https://fonts.googleapis.com/css2?family=Lalezar&display=swap" rel="stylesheet">
  <style>
    body { margin: 0; height: 100vh; display: grid; place-items: center; background: #2A1B12; overflow: hidden; }
    h1 { font-family: Lalezar, sans-serif; font-weight: 400; color: #F5C518; font-size: 56px; margin: 0; }

    /* 1) اعمل @keyframes اسمها rise: من تحت وشفاف، لمكانه وواضح */

    /* 2) طبّقها على h1 بـ animation: rise 1.2s ease-out both; */
  </style>
</head>
<body>
  <h1>فرن أبو علي</h1>
</body>
</html>`,
  checks: [
    ['فيه @keyframes', "[...document.styleSheets].some(s => { try { return [...s.cssRules].some(r => r.type === 7) } catch (e) { return false } })"],
    ['العنوان عليه animation', "!!document.querySelector('h1') && getComputedStyle(document.querySelector('h1')).animationName !== 'none'"],
    ['الحركة مدتها أكتر من نص ثانية', "!!document.querySelector('h1') && parseFloat(getComputedStyle(document.querySelector('h1')).animationDuration) >= 0.5"]
  ],
  hint: '@keyframes rise {<br>&nbsp;&nbsp;from { opacity: 0; transform: translateY(40px); }<br>&nbsp;&nbsp;to { opacity: 1; transform: none; }<br>}<br>h1 { animation: rise 1.2s ease-out both; }',
  solution: `@keyframes rise {
  from { opacity: 0; transform: translateY(40px); }
  to   { opacity: 1; transform: none; }
}
h1 { animation: rise 1.2s ease-out both; }`,
  why: 'لما تعدّل الكود، المعاينة بتعيد الحركة. جرّب تغيّر الـ 1.2s وease-out وشوف الإحساس بيتغير إزاي.' },
{ t: 'task', h: 'فيديو 10 ثواني لفرن أبو علي', body: '<p>3 لقطات، وتايتل، وترجمة، ومقاس 9:16.</p>',
  tracks: {
    mobile: `<ol><li>ولّد 2-3 لقطات من أداة فيديو مجانية (بالبرومبت بتاعك، أو من صورة امبارح).</li><li>افتح <b>CapCut</b>: حط اللقطات ورا بعض، وضيف تايتل وترجمة تلقائية، ومزيكا من مكتبة مجانية.</li><li>صدّر 9:16.</li></ol>
<p>لو الرصيد المجاني خلص: صوّر 3 لقطات بموبايلك لأي عيش أو فرن، والـ AI يساعد في المونتاج والترجمة. المهارة هي المهارة.</p>`,
    pc: `<p><b>فيديو بالكود بـ HyperFrames</b> (محتاج Node.js):</p>
<pre>npx hyperframes init forn-video
cd forn-video
npx hyperframes preview</pre>
<p>هيفتح معاينة في المتصفح. عدّل الـ HTML (حط التايتل المتحرك بتاعك)، وبعدين:</p>
<pre>npx hyperframes render</pre>
<p>ولو عندك إيجنت برمجة (OpenCode أو Claude Code)، ركّب الـ Skills بتاعته: <code>npx skills add heygen-com/hyperframes</code> واطلب: «اعمل فيديو 10 ثواني 9:16 لافتتاح فرن…».</p>` },
  field: 'وصّف الفيديو (أو حط لينكه): اللقطات، والأدوات، وإيه اللي كان صعب؟', min: 60, save: 'video', saveTitle: 'فيديو الفرن', why: 'كده معاك برومبت لقطة، وتايتل متحرك، وفيديو. تالت قطعة للعميل.' },
{ t: 'quiz', q: 'عميل طلب فيديو فيه صوت مذيع مشهور بيمدح المحل، بالـ AI. ترد تقول إيه؟',
  opts: ['ماشي، سهلة', 'لأ: ده تزييف لصوت حد من غير إذنه. أقترح صوت أصلي أو صوت AI عام', 'أعملها وأحط اسم المذيع في الآخر'],
  a: 1, why: 'ده بيعرّضك إنت والعميل لمشاكل قانونية، وبيخدع الناس. البديل المحترم موجود دايمًا.' }
],
outro: '<p><b>بكرة:</b> البعد التالت. Blender و3D بالذكاء الاصطناعي، ونسخة تشتغل من الموبايل.</p>'
});
