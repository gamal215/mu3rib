// ===== المسائل الخلافية =====
const MASAIL=[
{id:'khabr-ma',t:'خبر (ما) و(ليس): منصوب أم مرفوع؟',ex:'ما زيدٌ قائمٌ / ما زيدٌ قائمًا',
 w:[['النصب (ما زيدٌ قائمًا)','لغة أهل الحجاز: ما تعمل عمل ليس بشروط: ألا تُزاد بعدها (إنْ)، وألا ينتقض نفي خبرها بإلا، وألا يتقدم خبرها على اسمها. والبصريون يقولون إن «ما» هي التي نصبت الخبر.'],
    ['الرفع (ما زيدٌ قائمٌ)','لغة بني تميم: ما مهملة لا تعمل (يجرونها مجرى هل)، فيبقى المبتدأ والخبر مرفوعين. ويقول الكوفيون إن النصب في لغة الحجاز بنزع حرف الجر (أصله: ما زيدٌ بقائمٍ).']],
 src:'الإنصاف في مسائل الخلاف لابن الأنباري (المسألة 19)؛ شرح ابن عقيل؛ أوضح المسالك لابن هشام.',
 aqwa:'الأقوى: <b>النصب</b> في لغة الحجاز متى تحققت الشروط (وهو المتبع في المناهج المصرية)، والرفع لغة بني تميم؛ ولغة تميم فصيحة أيضًا. وفي العامل: البصريون «ما» تنصب، والكوفيون النصب بنزع الخافض.'},
{id:'laa-jins',t:'النعت بعد اسم (لا) النافية للجنس',ex:'لا طالبَ كسلانَ في الفصلِ / لا طالبَ كسلانٌ في الفصلِ',
 w:[['النصب على المحل (كسلانَ)','إذا كان النعت مفردًا متصلًا باسم لا المبني: يجوز نصبه على محل اسم لا (لأن اسمها المبني في محل نصب).'],
    ['الرفع على المحل (كسلانٌ)','يجوز رفعه على محل (لا) مع اسمها لأنهما في موضع المبتدأ.'],
    ['البناء على الفتح (وجه ضعيف)','قيل: لا طالبَ كسلانَ بالبناء على تقدير تركيب الموصوف والصفة كخمسة عشر، وهو وجه ضعيف.']],
 src:'النحو العربي (نعت النكرة المبنية)؛ جامع الدروس العربية؛ شرح ابن عقيل على الألفية.',
 aqwa:'الأشهر: <b>النصب أو الرفع على المحل</b>، والبناء ضعيف. وإذا فُصل بين النعت واسم لا أو كان النعت سببيًا فلا يجوز إلا النصب أو الرفع. وإذا كان اسم لا معربًا (مضافًا أو شبيهًا بالمضاف) جاز النصب والرفع في نعته.'},
{id:'kam',t:'تمييز (كم): الاستفهامية والخبرية',ex:'كم كتابًا قرأتَ؟ / كم كتابٍ قرأتُ!',
 w:[['النصب (كتابًا)','كم الاستفهامية: تمييزها مفرد منصوب (كم كتابًا قرأتَ؟). وإن سبقها حرف جر جاز جره على ضعف بمن مقدرة (بكم درهمٍ).'],
    ['الجرّ (كتابٍ)','كم الخبرية: تمييزها مجرور مفردًا أو جمعًا (كم كتابٍ قرأتُ!)، وقد يُجرّ بمن: كم من كتابٍ.']],
 src:'جامع الدروس العربية؛ مجمع اللغة العربية بالقاهرة (مادة كم)؛ الإنصاف لابن الأنباري (المسألة 40: كم مركبة أو مفردة).',
 aqwa:'ليس خلافًا بين مذهبين، بل فرق بين <b>كم الاستفهامية (منصوب) والخبرية (مجرور)</b>. أما الخلاف المسجل بين الفريقين: الكوفيون كم مركبة (ما + الكاف)، والبصريون مفردة.'},
{id:'taqaddum',t:'تقديم الخبر (شبه الجملة) على المبتدأ',ex:'في المسجدِ مصلٌّ، زيدٌ في الدارِ',
 w:[['الجواز مطلقًا','يجوز تقديم الخبر شبه الجملة على المبتدأ، كما يجوز تأخيره: في الدارِ زيدٌ / زيدٌ في الدارِ.'],
    ['الوجوب في مواضع','يجب التقديم إذا تعذّر الابتداء بالمبتدأ النكرة (في المسجدِ مصلٌّ)، أو اقترن المبتدأ بـ(إلا): ما في الدارِ إلا زيدٌ.']],
 src:'الآجرومية وشروحها؛ قطر الندى وبل الصدى لابن هشام.',
 aqwa:'الأقوى: الجواز أصل، و<b>الوجوب</b> في المواضع المشهورة التي ذكرها ابن آجروم.'},
{id:'ghayr',t:'إعراب (غير)',ex:'جاء القومُ غيرَ زيدٍ / مررتُ برجلٍ غيرِ كريمٍ',
 w:[['مستثنى منصوب','إذا كانت بمعنى (إلا): جاء القومُ غيرَ زيدٍ، تُنصب على الاستثناء.'],
    ['نعت أو بدل يتبع ما قبلها','مررتُ برجلٍ غيرِ كريمٍ: نعت مجرور. وكرجلٍ غيرِ كريمٍ: بدل تابع.']],
 src:'شذور الذهب وأوضح المسالك لابن هشام.',
 aqwa:'الأقوى: تُعرب <b>حسب معناها</b> في التركيب؛ فمعنى الاستثناء يوجب النصب، ومعنى الصفة يوجب الإتباع.'},
{id:'mamnu3',t:'الممنوع من الصرف',ex:'هذه مساجدُ كثيرةٌ / مشيتُ في مساجدَ',
 w:[['الجر بالفتحة (نكرة)','الجمهور: يُجر الممنوع من الصرف بالفتحة نيابة عن الكسرة إذا كان نكرة لا مضافًا: في مساجدَ.'],
    ['الجر بالكسرة (معرفة/مضاف)','إذا عُرّف بـ(ال) أو أُضيف جُرّ بالكسرة اتفاقًا: في المساجدِ، في مساجدِ المدينةِ.']],
 src:'الآجرومية؛ شرح قطر الندى لابن هشام.',
 aqwa:'المتفق عليه: <b>الكسرة مع التعريف والإضافة، والفتحة مع التنكير</b>.'},
{id:'alhamd',t:'إعراب (الحمد لله)',ex:'الحمدُ للهِ',
 w:[['مبتدأ','الجمهور: (الحمد) مبتدأ مرفوع، والجار والمجرور (لله) في محل رفع خبر.'],
    ['مفعول به','قول: مفعول به لفعل محذوف تقديره (أحمدُ) للدلالة على التجدد.']],
 src:'شروح ألفية ابن مالك؛ مغني اللبيب.',
 aqwa:'الأرجح <b>المبتدأ</b>؛ لأن الخبرية تدل على ثبات الحمد ودوامه.'}
];
function renderKhilafList(){
 const el=document.getElementById('khilaf-list');
 el.innerHTML=MASAIL.map(m=>`<details class="masala"><summary>${m.t}</summary><div class="body">
  <div style="font-size:12.5px;color:#666">مثال: ${m.ex}</div>
  ${m.w.map(x=>`<div class="wij"><b>الوجه: ${x[0]}</b><br>${x[1]}</div>`).join('')}
  <div class="src">📚 المصادر: ${m.src}</div>
  <div class="aqwa"><b>الأقوى:</b> ${m.aqwa}</div></div></details>`).join('');
}
// ===== تحويل الخبر إلى شبه جملة =====
const PLACES=['المدرسة','الفصل','البيت','المسجد','الحديقة','المكتبة','الملعب','الجامعة'];
const PREPS=[['في','جار ومجرور'],['على','جار ومجرور'],['إلى','جار ومجرور'],['عند','جار ومجرور'],['أمامَ','ظرف'],['خلفَ','ظرف'],['فوقَ','ظرف'],['تحتَ','ظرف'],['بينَ','ظرف'],['قربَ','ظرف']];
function majrurWord(raw,indef){
 let w=raw;
 if(/ون$/.test(raw))w=raw.slice(0,raw.length-2)+'ين';
 if(indef){ if(MAMNU3[norm(raw)])return w+'ً'; return w+'ٍ'; }
 return w+'ِ';
}
function convertShibh(){
 const inp=document.getElementById('sh-in').value.trim();
 const box=document.getElementById('sh-result');
 const T=tokenize(inp);
 const box_html=[];
 if(!T.length){box.innerHTML='';return}
 // المبتدأ = أول كلمة (أو اسم الناسخ)
 let mub=T[0].raw, skip=1;
 if(['إن','أن'].includes(T[0].raw.replace(DIA,''))||KANA.includes(T[0].n)){ if(T[1]){mub=T[1].raw;skip=2} }
 const isDef=/^ال/.test(mub);
 box_html.push(`<div class="sent-type"><b>المبتدأ:</b> ${mub}، ${isDef?'معرفة بـ(ال)':'نكرة'}</div>`);
 const sugs=[];
 for(const [p,kind] of PREPS){
   for(const place of PLACES){
     if(sugs.length>=10)break;
     const form=majrurWord(place,false).replace('ٍ','ٍ');
     sugs.push({s:`${mub} ${p} ${majrurWord(place,false)}`,p,place,kind,indef:true});
   }
   if(sugs.length>=10)break;
 }
 // نعطي مزيجًا: أول 6 جار ومجرور و4 ظرف
 const mixed=[];let j=0,z=0;
 for(const s of sugs){ if(s.kind==='جار ومجرور'&&j<6){mixed.push(s);j++} else if(s.kind==='ظرف'&&z<4){mixed.push(s);z++} }
 box_html.push('<h2 class="sec">اقتراحات، خبر شبه جملة</h2>');
 for(const s of mixed){
   box_html.push(`<div class="out-line">${s.s}<small>${s.kind==='ظرف'?`${s.p} ظرف مكان منصوب بالفتحة، والاسم بعده مضاف إليه مجرور بالكسرة`:`(${s.p}) حرف جر مبني على السكون، و(${s.place}ً) اسم مجرور وعلامة جره الكسرة الظاهرة على آخره`}، والشبه جملة في محل رفع خبر المبتدأ.</small></div>`);
 }
 box_html.push(`<div class="note">بدّل المكان بما يناسب معنى جملتك؛ المعنى مسؤوليتك، والضبط الإعرابي علينا: المجرور بالكسرة، والنكرة بالتنوين، وجمع المذكر السالم بالياء، والممنوع من الصرف بالفتحة.</div>`);
 box.innerHTML=box_html.join('');
}
// ===== العرض =====
let KIDMODE=false;
function extraInfo(raw,role){
 const n=norm(raw),bare=stripAl(n);let h='';
 const wz=AWZAN[bare]||AWZAN[n];
 if(wz)h+=`<div class="xline" style="background:#f0f9ff">⚖️ الوزن: <b>${wz}</b></div>`;
 const as=ASUL[bare]||ASUL[n];
 if(as)h+=`<div class="xline" style="background:#fdf4ff">🌍 الأصل: <b>${as[0]}</b>، ${as[1]} <span class="src">(${as[2]})</span></div>`;
 const jm=(role&&/فعل/.test(role))?null:(JAM3_INFO[bare]||JAM3_INFO[n]);
 if(jm)h+=`<div class="xline" style="background:#fefce8">🔢 ${jm[0]}: ${jm[1]} <span class="src">(النحو الوافي لعباس حسن)</span></div>`;
 return h;
}
function wordCard(w){
 return `<div class="wcard" data-r="${w.role}" style="border-right-color:var(--c-${w.color})">
 <span class="w">${w.raw}</span><span class="role" style="background:var(--c-${w.color})">${w.role}</span>
 ${w.conf==='lo'?'<span class="conf lo">تحقّق</span>':'<span class="conf hi">مؤكد</span>'}
 <div class="i3rab">${w.i3rab}</div><div class="why"><span class="why-t">${w.why}</span></div>${extraInfo(w.raw,w.role)}</div>`;
}
function toggleKid(){
 KIDMODE=!KIDMODE;
 document.querySelectorAll('.wcard').forEach(c=>{
   const r=c.dataset.r,t=c.querySelector('.why-t');
   if(!t)return;
   if(KIDMODE&&KID[r]){t.dataset.full=t.dataset.full||t.innerHTML;t.textContent=KID[r];}
   else if(t.dataset.full)t.innerHTML=t.dataset.full;
 });
 document.getElementById('kidbtn').textContent=KIDMODE?'🎓 الشرح النحوي':'👶 شرح للتلاميذ';
}
function plainText(res,sent){
 let t='إعراب: '+sent+'\n'+'نوع الجملة: '+res.type+'\n\n';
 for(const w of res.words)t+=w.raw+': '+w.i3rab+'، السبب: '+w.why.replace(/<[^>]+>/g,'')+'\n';
 return t;
}
function runParse(){
 const sent=document.getElementById('in').value.trim();
 const box=document.getElementById('result');
 if(!sent){box.innerHTML='';return}
 const res=analyze(sent);
 if(!res||!res.words||!res.words.length){box.innerHTML='<div class="note">اكتب جملة عربية من كلمات، وسأعربها.</div>';window.__pt='';return}
 let h=`<div class="copybar"><button id="kidbtn" onclick="toggleKid()">👶 شرح للتلاميذ</button> <button onclick="navigator.clipboard&&navigator.clipboard.writeText(window.__pt||'')">📋 نسخ الإعراب نصًا</button></div>`;
 h+=`<div class="sent-type"><b>نوع الجملة:</b> ${res.type}</div>`;
 h+=res.words.map(wordCard).join('');
 for(const n of res.notes)h+=`<div class="note">${n}</div>`;
 const shown=[...new Set(res.wujuh)];
 for(const id of shown){
   const m=MASAIL.find(x=>x.id===id); if(!m)continue;
   h+=`<div class="khilaf"><h3>⚖️ لهذه الجملة أوجهٌ أخرى، ${m.t}</h3>
    ${m.w.map(x=>`<div class="wij"><b>${x[0]}</b><br>${x[1]}</div>`).join('')}
    ${reviewBadge(m)}${schoolsHtml(m)}
    <div class="src">📚 المصادر: ${m.src}</div>
    <div class="aqwa"><b>الأقوى:</b> ${m.aqwa}</div></div>`;
 }
 h+=coverageNote(res);
 box.innerHTML=h;
 window.__pt=plainText(res,sent);
}
// ===== التهيئة =====
const EXAMPLES=['إنَّ العلمَ نورٌ','كتبَ الطالبُ المجتهدُ الدرسَ في دفترِهِ','ما البخلُ من شيمةِ الكرامِ','المعلمُ مخلصٌ في عملِهِ','كان الجوُّ جميلًا','يا طالبَ العلمِ اجتهدْ','لا نجاحَ بلا تعبٍ','الحديقةُ أمامَ المدرسةِ','زرعَ الفلاحُ القمحَ'];
function init(){
 document.querySelectorAll('nav.tabs button').forEach(b=>b.onclick=()=>{
   document.querySelectorAll('nav.tabs button').forEach(x=>x.classList.remove('on'));
   document.querySelectorAll('.tab').forEach(x=>x.classList.remove('on'));
   b.classList.add('on');document.getElementById('t-'+b.dataset.t).classList.add('on');
 });
 document.getElementById('exs').innerHTML=EXAMPLES.map(e=>`<button onclick="document.getElementById('in').value='${e}';runParse()">${e}</button>`).join('');
 document.getElementById('go').onclick=runParse;
 document.getElementById('sh-go').onclick=convertShibh;
 renderKhilafList();
 const q=new URLSearchParams(location.search);
 const demo=q.get('demo');
 if(demo==='1'){document.getElementById('in').value='كتبَ الطالبُ المجتهدُ الدرسَ في دفترِهِ';runParse();}
 if(demo==='2'){document.getElementById('in').value='ما البخلُ من شيمةِ الكرامِ';runParse();}
 if(demo==='3'){document.getElementById('in').value='إنَّ العلمَ نورٌ';runParse();}
 if(demo==='4'){document.querySelector('[data-t=trans]').click();document.getElementById('sh-in').value='الطالبُ مجتهدٌ';convertShibh();}
 if(demo==='5'){document.querySelector('[data-t=khilaf]').click();}
 if(demo==='11'){document.querySelector('[data-t=khilaf]').click();KQ='أحسنَ';renderKhilafList();document.querySelector('.masala').open=true;}
 if(demo==='12'){document.getElementById('in').value='ذهبَ الطلابُ إلى المدرسةِ وكتبوا المقالاتِ';runParse();}
 if(demo==='6'){document.querySelector('[data-t=quiz]').click();startQuiz();}
}
document.addEventListener('DOMContentLoaded',init);
