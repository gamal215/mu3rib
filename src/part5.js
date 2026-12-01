// ===== وضع التدريب =====
const QUIZ=[
 {s:'إنَّ العلمَ نورٌ',w:'العلمَ',a:'اسم إنّ منصوب',o:['مبتدأ مرفوع','خبر إنّ مرفوع'],why:'لأن إنّ حرف ناسخ ينصب المبتدأ ويسميه اسمها.'},
 {s:'كتبَ الطالبُ الدرسَ',w:'الدرسَ',a:'مفعول به منصوب',o:['فاعل مرفوع','نعت منصوب'],why:'وقع عليه فعل الفاعل (الطالب كتب ماذا؟ الدرس).'},
 {s:'كتبَ الطالبُ الدرسَ',w:'الطالبُ',a:'فاعل مرفوع',o:['مبتدأ مرفوع','مفعول به منصوب'],why:'هو من قام بالفعل (من كتب؟ الطالب).'},
 {s:'المعلمُ مخلصٌ',w:'مخلصٌ',a:'خبر مرفوع',o:['مبتدأ مرفوع','حال منصوبة'],why:'يخبر عن المبتدأ (المعلم) ويتمم معنى الجملة.'},
 {s:'الحديقةُ أمامَ المدرسةِ',w:'أمامَ',a:'ظرف، خبر شبه جملة',o:['حرف جر','نعت مرفوع'],why:'أمام ظرف مكان منصوب، والجار والمجرور بعده شبه جملة في محل رفع خبر.'},
 {s:'كان الجوُّ جميلًا',w:'جميلًا',a:'خبر كان منصوب',o:['خبر مرفوع','اسم كان مرفوع'],why:'كان وأخواتها ترفع الاسم وتنصب الخبر.'},
 {s:'لا نجاحَ بلا تعبٍ',w:'نجاحَ',a:'اسم لا النافية للجنس مبني',o:['مبتدأ مرفوع','خبر لا مرفوع'],why:'جاء نكرة بعد لا النافية للجنس فيُبنى على الفتح.'},
 {s:'يا طالبَ العلمِ اجتهدْ',w:'العلمِ',a:'مضاف إليه مجرور',o:['نعت مجرور','خبر مرفوع'],why:'يُجرّ الاسم بعد المضاف إليه دائمًا (طالبَ العلمِ).'},
 {s:'زرعَ الفلاحُ القمحَ في الحقلِ',w:'الحقلِ',a:'اسم مجرور بحرف الجر',o:['مفعول به منصوب','فاعل مرفوع'],why:'جاء بعد حرف الجر (في) فيُجرّ بالكسرة.'},
 {s:'ما العلمُ بثقيلٍ على طالبِهِ',w:'العلمُ',a:'اسم ما مرفوع (في حكم المبتدأ)',o:['اسم ما منصوب','مبتدأ لا محل له'],why:'ما النافية لا تغيّر الاسم؛ الخلاف في خبرها فقط.'}
];
let qz={i:0,score:0};
function startQuiz(){qz={i:0,score:0};showQ();}
function showQ(){
 const box=document.getElementById('quiz');
 if(qz.i>=QUIZ.length){
  box.innerHTML=`<div class="card" style="text-align:center"><div style="font-size:40px">🏆</div>
  <div style="font-size:18px;font-weight:800;margin:6px 0">انتهى التدريب!</div>
  <div style="font-size:15px">نتيجتك: <b>${qz.score}</b> من ${QUIZ.length}</div>
  <button class="btn" onclick="startQuiz()">إعادة التدريب 🔄</button></div>`;return;
 }
 const q=QUIZ[qz.i];
 const hl=q.s.replace(q.w,`<span style="color:#d97706;text-decoration:underline 3px #fbbf24">${q.w}</span>`);
 const opts=[q.a,...q.o].sort(()=>Math.random()-0.5);
 box.innerHTML=`<div class="card">
  <div style="font-size:12px;color:#888;margin-bottom:6px">سؤال ${qz.i+1} من ${QUIZ.length}، النقاط: ${qz.score}</div>
  <div style="font-size:20px;font-weight:800;text-align:center;margin:8px 0">${hl}</div>
  <div style="font-size:13.5px;margin-bottom:8px">ما إعراب الكلمة الملوّنة؟</div>
  ${opts.map(o=>`<button class="btn ghost" style="margin-top:6px" onclick="answer(this,'${o.replace(/'/g,"\\'")}')">${o}</button>`).join('')}
  <div id="fb"></div></div>`;
}
function answer(btn,pick){
 const q=QUIZ[qz.i],fb=document.getElementById('fb');
 const ok=pick===q.a;
 if(ok)qz.score++;
 btn.style.background=ok?'#dcfce7':'#fee2e2';
 btn.style.border='2px solid '+(ok?'#16a34a':'#dc2626');
 document.querySelectorAll('#quiz .btn.ghost').forEach(b=>{b.disabled=true;if(b.textContent===q.a){b.style.background='#dcfce7';b.style.border='2px solid #16a34a'}});
 fb.innerHTML=`<div class="why" style="margin-top:10px">${ok?'✅ صحيح!':'❌ الصحيح: <b>'+q.a+'</b>'}<br>📌 ${q.why}</div>
 <button class="btn" onclick="qz.i++;showQ()">${qz.i+1<QUIZ.length?'التالي ⏭️':'النتيجة 🏁'}</button>`;
}
// ===== سجل الجمل =====
function saveHist(s){
 try{
  let h=JSON.parse(localStorage.getItem('mu3rib_hist')||'[]');
  h=h.filter(x=>x!==s);h.unshift(s);h=h.slice(0,12);
  localStorage.setItem('mu3rib_hist',JSON.stringify(h));
 }catch(e){}
 renderHist();
}
function renderHist(){
 let h=[];try{h=JSON.parse(localStorage.getItem('mu3rib_hist')||'[]')}catch(e){}
 const el=document.getElementById('hist');if(!el)return;
 el.innerHTML=h.length?('<span style="font-size:11px;color:#888">🕘 جرّبتها قبل كده:</span> '+h.map(x=>`<button onclick="document.getElementById('in').value='${x.replace(/'/g,"\\'")}';runParse()">${x}</button>`).join('')):'';
}
// ربط الحفظ بالتحليل
const _runParse=runParse;
runParse=function(){
 const s=document.getElementById('in').value.trim();
 _runParse();
 if(s)saveHist(s);
};
document.addEventListener('DOMContentLoaded',renderHist);
