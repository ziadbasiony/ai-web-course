DAYS.push({
id: 'd12', n: 12, act: 3, time: '80 دقيقة', pc: true,
title: 'Blender والـ3D',
sub: 'Blender برنامج 3D مجاني بيتكلم Python، والـ AI بيتكلم Python كويس جدًا. يعني تقدر توصف مشهد ويتبني.',
goal: 'تفهم مكونات أي مشهد 3D، وتبني مشهد بالكود من الموبايل (three.js)، وتعرف تربط Blender بالـ AI على الكمبيوتر.',
sources: [['Blender (ببلاش ومفتوح المصدر)', 'https://www.blender.org'], ['Blender MCP (مفتوح المصدر)', 'https://github.com/ahujasid/blender-mcp'], ['موصّل Blender في Claude', 'https://claude.com/connectors/blender'], ['three.js', 'https://threejs.org']],
steps: [
{ t: 'learn', h: 'أي مشهد 3D = 5 حاجات', body: `
<ol>
<li><b>الأشكال (Mesh):</b> مكعب، وكورة، وسطح، أو موديل معقد.</li>
<li><b>الخامات (Material):</b> لون، ولمعة، وخشونة. خشب ولا معدن ولا عيش.</li>
<li><b>الإضاءة (Light):</b> نفس قواعد التصوير اللي إنت عارفها: key وfill وback.</li>
<li><b>الكاميرا (Camera):</b> مكانها، والعدسة، والكادر.</li>
<li><b>الرندر (Render):</b> تحويل المشهد لصورة أو فيديو. في Blender: <b>Eevee</b> سريع، و<b>Cycles</b> أدق وأبطأ.</li>
</ol>
<div class="note">إنت مصوّر. يعني عندك أصعب جزء في الـ 3D جاهز: الإضاءة والكادر. الباقي أدوات.</div>` },
{ t: 'learn', h: 'الـ AI بيبني 3D إزاي؟', body: `
<p><b>طريقة 1: سكريبت.</b> Blender فيه تبويب اسمه <b>Scripting</b> بيشغّل كود Python. تطلب من Claude سكريبت، وتلزقه، وتدوس Run. شغالة مع أي AI، حتى المجاني.</p>
<p><b>طريقة 2: ربط مباشر (MCP).</b> الـ AI بيكلم Blender وهو مفتوح: بيبني، ويشوف النتيجة، ويعدّل لوحده. فيه موصّل Blender رسمي في تطبيق Claude للكمبيوتر، وفيه مشروع مفتوح المصدر اسمه <b>blender-mcp</b>. (يوم 13 هنفهم MCP كويس.)</p>
<p><b>من الموبايل:</b> مفيش Blender. بس فيه <b>three.js</b>: مكتبة 3D بتشتغل في المتصفح بنفس المفاهيم بالظبط. هنبدأ بيها.</p>` },
{ t: 'quiz', q: 'المشهد طالع «مسطح» ومن غير إحساس، والأشكال كويسة. أول حاجة تبص عليها؟',
  opts: ['أزوّد أشكال', 'الإضاءة: اتجاهها ولونها وفين الضل', 'أغيّر البرنامج'], a: 1, why: 'زي التصوير بالظبط. ضوء جانبي دافي بيعمل نص الإحساس.' },
{ t: 'code', h: 'مشهد 3D من الموبايل', body: '<p>ده مشهد بـ three.js: أرضية، وإضاءة، ومكعب بيلف (افتكره فرن). المطلوب:</p><ol><li>ضيف كورة (<code>SphereGeometry</code>) فوق المكعب: دي رغيف العيش.</li><li>غيّر لون الإضاءة الأساسية (<code>light</code>) للون تختاره.</li></ol><p class="small">لو المعاينة سودا، استنى ثانية: المكتبة بتتحمّل من النت.</p>',
  save: 'scene3d', saveTitle: 'مشهد 3D',
  start: `<!DOCTYPE html>
<html lang="ar">
<head>
  <meta charset="utf-8">
  <style>body { margin: 0; overflow: hidden; }</style>
</head>
<body>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
const scene = new THREE.Scene();
scene.background = new THREE.Color('#2A1B12');

const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 2, 6);
camera.lookAt(0, 0.8, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);

// الإضاءة: ضوء أساسي + ضوء عام خفيف
const light = new THREE.DirectionalLight('#ffd8a8', 1.2);
light.position.set(3, 4, 2);
scene.add(light);
scene.add(new THREE.AmbientLight('#ffffff', 0.3));

// الأرضية
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(10, 10),
  new THREE.MeshStandardMaterial({ color: '#6b4f3a' })
);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

// الفرن
const oven = new THREE.Mesh(
  new THREE.BoxGeometry(1.6, 1, 1.2),
  new THREE.MeshStandardMaterial({ color: '#b5651d' })
);
oven.position.y = 0.5;
scene.add(oven);

// 1) ضيف هنا كورة (رغيف) فوق الفرن:
//    new THREE.SphereGeometry(0.4, 32, 16) و position.y = 1.3

// 2) غيّر لون light فوق

function loop() {
  oven.rotation.y += 0.005;
  renderer.render(scene, camera);
  requestAnimationFrame(loop);
}
loop();
</script>
</body>
</html>`,
  checks: [
    ['فيه كورة في المشهد', "typeof scene !== 'undefined' && scene.children.some(o => o.geometry && o.geometry.type === 'SphereGeometry')"],
    ['الكورة فوق الأرض (position.y أكبر من 1)', "typeof scene !== 'undefined' && scene.children.some(o => o.geometry && o.geometry.type === 'SphereGeometry' && o.position.y > 1)"],
    ['غيّرت لون الإضاءة', "typeof scene !== 'undefined' && scene.children.some(o => o.isDirectionalLight && o.color.getHexString() !== 'ffd8a8')"]
  ],
  hint: "const bread = new THREE.Mesh(<br>&nbsp;&nbsp;new THREE.SphereGeometry(0.4, 32, 16),<br>&nbsp;&nbsp;new THREE.MeshStandardMaterial({ color: '#d9a066' })<br>);<br>bread.position.y = 1.3;<br>bread.scale.y = 0.5;<br>scene.add(bread);<br><br>وفوق: new THREE.DirectionalLight('#ff9a4d', 1.4)",
  solution: `const bread = new THREE.Mesh(
  new THREE.SphereGeometry(0.4, 32, 16),
  new THREE.MeshStandardMaterial({ color: '#d9a066' })
);
bread.position.y = 1.3;
bread.scale.y = 0.5;   // مفلطح زي الرغيف
scene.add(bread);

// وغيّر سطر الإضاءة:
const light = new THREE.DirectionalLight('#ff9a4d', 1.4);`,
  why: 'نفس المفاهيم اللي في Blender: شكل، وخامة، وضوء، وكاميرا. واطلب من Claude: «زوّد على المشهد ده 3 أرغفة وفرن بباب»، وإنت تقرا وتعدّل.' },
{ t: 'learn', h: 'إزاي تطلب مشهد 3D صح', body: `
<ul>
<li><b>المقاسات بالمتر:</b> «ترابيزة 1.2 متر في 0.6».</li>
<li><b>الأسماء:</b> «سمّي كل حاجة باسمها (Oven، وBread)» عشان تعرف تعدّل بعدين.</li>
<li><b>حتة حتة:</b> الأرضية والحيطان الأول، وبعدين الفرش، وبعدين الإضاءة، وبعدين الكاميرا.</li>
<li><b>الإضاءة بلغتك:</b> «key دافي من اليمين بزاوية 45، وfill خفيف أزرق، ومفيش back».</li>
<li><b>سكرين شوت:</b> صوّر النتيجة وارجعها للـ AI: «ده اللي طلع، الكورة طايرة في الهوا، صلّحها».</li>
</ul>` },
{ t: 'task', h: 'مشهد الفرن في Blender', body: '<p>هدف المهمة: صورة 3D لفرن أبو علي تنفع في الإعلان.</p>',
  tracks: {
    pc: `<ol>
<li>نزّل <a href="https://www.blender.org/download/" target="_blank" rel="noopener">Blender</a> (ببلاش).</li>
<li>افتح تبويب <b>Scripting</b>، واعمل New، والزق السكريبت ده، ودوس ▶ Run:</li>
</ol>
<pre>import bpy, math
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete()

bpy.ops.mesh.primitive_plane_add(size=10)
bpy.ops.mesh.primitive_cube_add(size=1.5, location=(0, 0, 0.75))
oven = bpy.context.object
oven.name = "Oven"

bpy.ops.mesh.primitive_uv_sphere_add(radius=0.4, location=(0, 0, 1.7))
bread = bpy.context.object
bread.name = "Bread"
bread.scale.z = 0.45
mat = bpy.data.materials.new("Crust")
mat.use_nodes = True
mat.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.7, 0.4, 0.15, 1)
bread.data.materials.append(mat)

bpy.ops.object.light_add(type='AREA', location=(3, -3, 4))
light = bpy.context.object
light.data.energy = 800
light.data.color = (1, 0.8, 0.6)

bpy.ops.object.camera_add(location=(5, -5, 3.5))
cam = bpy.context.object
t = cam.constraints.new('TRACK_TO')
t.target = oven
t.track_axis = 'TRACK_NEGATIVE_Z'
t.up_axis = 'UP_Y'
bpy.context.scene.camera = cam</pre>
<ol start="3"><li>دوس <b>F12</b> عشان ترندر.</li><li>دلوقتي اطلب من Claude تعديلات: «زوّد 5 أرغفة على رف خشب، وخلي باب الفرن مفتوح وجواه نور برتقالي»، والزق السكريبت الجديد.</li></ol>
<p><b>مستوى متقدم:</b> ربط مباشر. فعّل موصّل <b>Blender</b> من تطبيق Claude للكمبيوتر، أو ركّب <code>blender-mcp</code> (محتاج <code>uv</code>). خطوات التركيب في صفحتهم على GitHub. وبعدها كلّمه وهو بيبني قدامك.</p>`,
    mobile: `<p>من غير Blender: افتح Claude والزق كود المشهد اللي عملته في الخطوة اللي فاتت، واطلب:</p>
<pre dir="rtl" style="text-align:right">ده مشهد three.js. زوّد: رف خشب عليه 5 أرغفة، وباب للفرن مفتوح وجواه نور برتقالي (PointLight)، وخلي الكاميرا تلف ببطء حوالين الفرن. سيب نفس الأسماء، واشرحلي كل جزء جديد في تعليق.</pre>
<p>الزق النتيجة في محرر الخطوة اللي فاتت وشوفها. ولما تبقى على كمبيوتر، جرّب Blender.</p>` },
  field: 'عملت إيه؟ وإيه أكتر تعديل الـ AI غلط فيه وإنت صلّحته؟', min: 60, save: 'scene3d-notes', saveTitle: 'مشهد الفرن 3D', why: 'شغل 3D في البورتفوليو بيفرق جدًا، حتى لو بسيط.' },
{ t: 'sort', h: 'الـ 3D ينفعك في إيه في الشغل؟', buckets: ['ينفع جدًا', 'مش أحسن اختيار'],
  items: [
    ['موك أب لمنتج (علبة، أو زجاجة، أو شنطة) قبل ما يتصنع', 0, 'من أكتر الخدمات المطلوبة.'],
    ['تصوّر لأوضة أو محل قبل التشطيب', 0, 'مهندسين الديكور بيدفعوا فيه.'],
    ['لوجو متحرك 3D لافتتاح قناة', 0, 'بيرفع قيمة أي فيديو.'],
    ['صورة لأكلة حقيقية لمنيو مطعم', 1, 'الزبون عايز يشوف الأكل الحقيقي. صوّره.'],
    ['أشكال وعناصر للعبة صغيرة', 0, 'وفيه أدوات AI بتطلّع موديلات 3D من صورة.']
  ], why: 'الـ 3D أداة، مش هدف. استخدمه لما يوفّر تصوير غالي أو يوري حاجة لسه مش موجودة.' }
],
outro: '<p><b>بكرة آخر يوم في الاستوديو</b>، وأكتر يوم «مستقبل» في الكورس: Skills، وMCP، وإيجنتس، وبلجنز. هتبني أدوات بتشتغل لوحدها.</p>'
});
