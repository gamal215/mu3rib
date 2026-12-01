// ===== المحرك القواعدي =====
const FIVE={'اخو':'اخ','ابو':'اب','حمو':'حم','اخا':'اخ','ابا':'اب','اخي':'اخ','ابي':'اب'};
function spCase(n,kind){const sp=splitPronoun(n);if(!sp)return null;const st=stripAl(sp.stem);
 const five=FIVE[st];const base=five?(kind==='raf'?'مرفوع وعلامة رفعه الواو لأنه من الأسماء الخمسة':kind==='nasb'?'منصوب وعلامة نصبه الألف لأنه من الأسماء الخمسة':'مجرور وعلامة جره الياء لأنه من الأسماء الخمسة'):(kind==='raf'?'مرفوع وعلامة رفعه الضمة الظاهرة':kind==='nasb'?'منصوب وعلامة نصبه الفتحة الظاهرة':'مجرور وعلامة جره الكسرة الظاهرة');
 return base+' وهو مضاف، و(ـ'+sp.suffix+') ضمير متصل مبني في محل جر مضاف إليه'}
function rafa3(n){ // علامة الرفع حسب آخر الاسم
 {const s=spCase(n,'raf');if(s)return s}
 if(/ان$/.test(n))return 'مرفوع وعلامة رفعه الألف لأنه مثنى';
 if(/ون$/.test(n))return 'مرفوع وعلامة رفعه الواو لأنه جمع مذكر سالم';
 if(['اب','اخ','فو','ذو','حم'].includes(stripAl(n)))return 'مرفوع وعلامة رفعه الواو لأنه من الأسماء الخمسة';
 if(/[يي]$/.test(n)&&VERBS_PRES[n]===undefined&&false)return '';
 return 'مرفوع وعلامة رفعه الضمة الظاهرة على آخره';
}
function nasb(n){
 {const s=spCase(n,'nasb');if(s)return s}
 if(/ان$/.test(n))return 'منصوب وعلامة نصبه الياء لأنه مثنى';
 if(/ون$/.test(n))return 'منصوب وعلامة نصبه الياء لأنه جمع مذكر سالم';
 if(['اب','اخ','فو','ذو','حم'].includes(stripAl(n)))return 'منصوب وعلامة نصبه الألف لأنه من الأسماء الخمسة';
 if(MAMNU3[stripAl(n)])return 'منصوب وعلامة نصبه الفتحة الظاهرة على آخره';
 if(/ا$/.test(n))return 'منصوب وعلامة نصبه الفتحة المقدرة على الألف';
 return 'منصوب وعلامة نصبه الفتحة الظاهرة على آخره';
}
function jarr(n){
 {const s=spCase(n,'jarr');if(s)return s}
 if(/ان$/.test(n)||/ون$/.test(n)||/ين$/.test(n))return 'مجرور وعلامة جره الياء لأنه مثنى أو جمع مذكر سالم';
 if(['اب','اخ','فو','ذو','حم'].includes(stripAl(n)))return 'مجرور وعلامة جره الياء لأنه من الأسماء الخمسة';
 if(/ات$/.test(n))return 'مجرور وعلامة جره الكسرة الظاهرة على آخره (جمع مؤنث سالم)';
 if(MAMNU3[stripAl(n)])return 'مجرور وعلامة جره الفتحة نيابة عن الكسرة لأنه ممنوع من الصرف';
 return 'مجرور وعلامة جره الكسرة الظاهرة على آخره';
}
function tokenize(s){
 return s.replace(/[،,.!؟?؛;:"'«»()\-]/g,' ').trim().split(/\s+/).filter(Boolean).map(w=>({raw:w,n:norm(w)}));
}
function W(raw,role,color,i3rab,why,conf){return {raw,role,color,i3rab,why,conf:conf||'hi'}}

const REASON=new Set('رغبه رهبه خوف حب طمع اجلال احترام تقدير شوق خشيه حياء رحمه اكرام طلب ابتغاء مخافه رجاء تعظيم تاديب'.split(' '));
const TAMYZ=new Set('نفس عرق دمع علم شيب ادب خلق ذكاء اخلاق دما دم زيتا زيت عسل'.split(' '));
function analyze(sentence){
 const T=splitConj(tokenize(sentence)); if(!T.length)return null; prepass(T);
 const out=[],notes=[],wujuh=[];
 let i=0,mode=null; // mode: ism | fiil | inna | kana
 let needKhabr=false, khabrDone=false, fa3ilDone=false, mafDone=false, prevNounCase=null, prevNounRole=null;
 let tamyizFor=null, prevNum=false, isharaPending=false;
 let passive=false, exceptPending=false, exceptNeg=false, relPending=false, lastVerb=null;
 const NEGW=['ما','لا','لم','لن','ليس'];
 const condIdx=T.findIndex(t=>['اذا','لما','لو','متي'].includes(t.n));
 const NUMW=new Set('ثلاثة ثلاث اربعة اربع خمسة خمس ستة ست سبعة سبع ثمانية ثماني ثمان تسعة تسع عشرة عشر احد احدى اثنا عشرون عشرين ثلاثون ثلاثين اربعون اربعين خمسون خمسين ستون ستين سبعون سبعين ثمانون ثمانين تسعون تسعين مئة مائة ماية الف الاف'.split(' '));

 function pushJarPhrase(jarTok){
   const jraw=jarTok.raw;
   out.push(W(jraw,'حرف جر','harf','حرف جر مبني على السكون','يجرُّ ما بعده من الأسماء؛ والجار والمجرور شبه جملة لا محل لها من الإعراب بذاتها.'));
   const nx=T[++i];
   if(!nx){notes.push('بعد حرف الجر لم تأتِ كلمة.');return}
   let nn=nx.n;
   const sp=splitPronoun(nn);
   if(sp){
     out.push(W(nx.raw,'اسم مجرور','jar',jarr(sp.stem),'جاء بعد حرف الجر فيُجر.'));
     out.push(W(sp.suffix==='ه'?'ـه':'ـ'+sp.suffix,'ضمير','harf','ضمير متصل مبني في محل جر بالإضافة','الضمير المتصل بالاسم يكون مضافًا إليه دائمًا.'));
   } else {
     out.push(W(nx.raw,'اسم مجرور','jar',jarr(nn),'جاء بعد حرف الجر فيُجر.',(isNoun(nn)||looksNoun(nn))?'hi':'lo'));
   }
   if(needKhabr&&!khabrDone&&mode!=='fiil'){khabrDone=true;notes.push('الجار والمجرور هنا <b>خبر</b>: شبه جملة في محل '+(khabrCase==='nasb'?'نصب':'رفع')+' خبر.');}
   else if(mode==='fiil'){notes.push('الجار والمجرور متعلق بالفعل.');}
   else if(khabrDone){notes.push('الجار والمجرور هنا متعلق بالخبر أو بمحذوف (حال/نعت)، يحتاج فهم المعنى.');}
   prevNounCase='jarr';prevNounRole='jar2';
   if(mode==='ism'&&!needKhabr&&!fa3ilDone&&out.length<=2){prevNounCase=null;prevNounRole=null;khabrDone=true;notes.push('الجار والمجرور في أول الجملة <b>خبر مقدم</b>، والاسم بعده مبتدأ مؤخر.');}
 }
 function pushZarf(tk,asKhabr){
   out.push(W(tk.raw,'ظرف','jar','ظرف مكان/زمان منصوب وعلامة نصبه الفتحة','الظرف اسم منصوب يُذكر لبيان زمان الحدث أو مكانه، ويتعلق غالبًا بالفعل أو يقع خبرًا.'));
   if(asKhabr&&needKhabr&&!khabrDone&&mode!=='fiil'){khabrDone=true;notes.push('الظرف هنا <b>خبر</b>: شبه جملة في محل '+(khabrCase==='nasb'?'نصب':'رفع')+' خبر.');}
 }

 // ==== البداية: نسخ أو نوع الجملة ====
 let first=T[0], fn=first.n;
 // كأنّ: نميّزها بالهمزة في الأصل
 const isKain=/أ/.test(first.raw)&&first.raw.replace(DIA,'').startsWith('كأن');
 if(['إن','اِن','ان'].includes(first.raw.replace(DIA,''))||isKain||/^لكنّ|^لكنْ/.test(first.raw)||first.raw==='لكن'||['ليت','لعل'].includes(first.raw.replace(DIA,''))){
   const nm=isKain?'كأنّ':first.raw.replace(DIA,'');
   mode='inna';
   const isNaskh=n=>['إن','أن','كأن'].some(x=>n.startsWith(x.replace(DIA,'')));
   out.push(W(first.raw,'حرف ناسخ','harf',(nm.startsWith('ك')?'كأنّ':nm.startsWith('ل')?nm:'إنّ')+' حرف ناسخ مبني على السكون/الفتح','حرف ناسخ يدخل على الجملة الاسمية فينصب المبتدأ (اسمها) ويرفع الخبر (خبرها).'));
   i=1;needKhabr=true;
 } else if(KANA.includes(fn)){
   mode='kana';
   out.push(W(first.raw,'فعل ناسخ','fiil',(fn==='ليس'||fn==='ليست'||fn==='لست'?'فعل ماضٍ ناسخ جامد':'فعل ماضٍ ناقص ناسخ')+' مبني على الفتح','كان وأخواتها تدخل على الجملة الاسمية فترفع المبتدأ (اسمها) وتنصب الخبر (خبرها).'));
   i=1;needKhabr=true;
 } else if(fn==='ما'&&T[1]&&MA_ZAL.includes(T[1].n)){
   mode='kana';
   out.push(W(first.raw+' '+T[1].raw,'فعل ناسخ','fiil','ما زال/ما دام: فعل ماضٍ ناقص ناسخ مبني على الفتح (ما زائدة)','من أخوات كان: ترفع الاسم وتنصب الخبر.'));
   i=2;needKhabr=true;
 } else if(fn==='ما'&&T[1]&&/^\u0623\u064E.\u0652.\u064E.\u064E$/.test(T[1].raw.replace(/\u0640/g,''))){
   mode='fiil';
   out.push(W(first.raw,'ما التعجبية','harf','ما: نكرة تامة بمعنى شيء عظيم، مبنية على السكون في محل رفع مبتدأ','صيغة التعجب القياسية (ما أفعلَه): ما + فعل ماضٍ على وزن أَفْعَلَ + مفعول به منصوب.'));
   out.push(W(T[1].raw,'فعل ماضٍ','fiil','فعل ماضٍ جامد لإنشاء التعجب مبني على الفتح، والفاعل ضمير مستتر وجوبًا تقديره (هو)، والجملة الفعلية في محل رفع خبر (ما)','فعل التعجب لا يتصرف، ويأتي بعده المتعجَّب منه منصوبًا على أنه مفعول به.'));
   fa3ilDone=true;i=2;
 } else if(fn==='انما'){
   out.push(W(first.raw,'حرف كافّ ومكفوف','harf','(إنّ) حرف توكيد ونصب، و(ما) كافّة مكفوفة، فلا تعمل إنّ بعدها','دخلت (ما) على إنّ فكفّتها عن العمل، فما بعدها مبتدأ وخبر.'));
   mode='ism';i=1;
 } else if(fn==='من'&&T[1]&&isVerbPast(T[1].n)){
   mode='fiil';
   out.push(W(first.raw,'اسم شرط','mub','اسم شرط جازم مبني على السكون في محل رفع مبتدأ','(مَن) تجزم فعلين: الأول فعل الشرط والثاني جوابه.'));
   i=1;
 } else if(fn==='ما'&&T[1]&&(isVerbPast(T[1].n)||isVerbPres(T[1].n))){
   mode='fiil';
   out.push(W(first.raw,'ما النافية','harf','حرف نفي مبني على السكون لا محل له من الإعراب','دخلت على فعل فنفته ولا عمل لها.'));
   i=1;
 } else if(fn==='ما'){
   mode='ma'; wujuh.push('khabr-ma');
   out.push(W(first.raw,'ما النافية','harf','حرف نفي مبني على السكون، تعمل عمل ليس عند الحجازيين بشروط','إذا عملت عمل ليس نصبت الخبر؛ وبنو تميم يهملونها فيبقى الخبر مرفوعًا، انظر بطاقة الخلاف بالأسفل.'));
   i=1;needKhabr=true;
 } else if(fn==='لا'&&T[1]&&!isVerbPast(T[1].n)&&!isVerbPres(T[1].n)){
   mode='laa'; wujuh.push('laa-jins');
   out.push(W(first.raw,'لا النافية للجنس','harf','حرف نفي للجنس مبني على الفتح','تنفي الجنس استغراقًا، واسمها مبني على ما يُنصب به (الفتح غالبًا)، وخبرها مرفوع.'));
   i=1;needKhabr=true;
   const nx=T[i];
   if(nx){ out.push(W(nx.raw,'اسم لا','fail','اسم لا النافية للجنس مبني على الفتح في محل نصب (أو رفع عند من لا يشترط)','يأتي بعد لا النافية للجنس نكرةً غير مضاف ولا مقترنًا بـ(ال).')); i++; }
 } else if(fn==='يا'||fn==='ايا'){
   mode='nida';
   out.push(W(first.raw,'حرف نداء','harf','حرف نداء مبني على السكون','يدخل على المنادى.'));
   i=1;
   const nx=T[i];
   if(nx){
     const bare=stripAl(nx.n);
     if(nx.n.startsWith('ال')){out.push(W(nx.raw,'منادى','maf','منادى نكرة مقصودة مبني على الضم في محل نصب','المنادى المعرف بـ(ال) يُبنى على الضم في محل نصب.')); }
     else out.push(W(nx.raw,'منادى','maf','منادى مبني على الضم في محل نصب (إن كان علمًا مفردًا)، أو منصوب بالفتحة (إن كان مضافًا أو نكرة غير مقصودة)','يُبنى على الضم إن كان علمًا مفردًا أو نكرة مقصودة، ويُنصب إن كان مضافًا أو نكرة غير مقصودة.'));
     i++;prevNounCase='nasb';prevNounRole='mubtada';
   }
 } else if(fn==='قد'){
   out.push(W(first.raw,'حرف توكيد','harf','حرف توكيد وتحقيق مبني على السكون','مع الماضي يفيد التحقيق، ومع المضارع يفيد التقريب أو التقليل.'));
   i=1;
 } else if(fn==='ان'&&false){}

 // إن لم تُعالج البداية، حدّد نوع الجملة
 if(mode===null){
   if(isVerbPast(fn)){mode='fiil'}
   else if(isVerbPres(fn)){mode='fiil'}
   else if(fn==='لا'&&T[1]&&isVerbPres(T[1].n)){mode='fiil'}
   else if(NASB_MUD[fn]&&T[1]&&isVerbPres(T[1].n)){mode='fiil'}
   else if(JAZM[fn]&&T[1]&&isVerbPres(T[1].n)){mode='fiil'}
   else {mode='ism'}
 }

 let mubtadaCase='raf', khabrCase = mode==='inna'||mode==='laa' ? 'raf' : (mode==='kana'||mode==='ma' ? 'nasb' : 'raf');
 let firstIsmCase = mode==='inna' ? 'nasb' : (mode==='kana' ? 'raf' : 'raf');

 for(;i<T.length;i++){
   const tk=T[i], n=tk.n;
   { const rv=tk.raw.replace(/\u0640/g,'');
     if((isVerbPast(n)||isVerbPres(n))&&(/^[\u0621-\u064A]\u064F[\u0621-\u064A]\u0650/.test(rv)||/^[\u064A\u062A\u0646\u0623]\u064F[\u0621-\u064A]\u0652?[\u0621-\u064A]\u064E/.test(rv)))passive=true;
     if(exceptPending&&nominal(n)&&!ZUROF[n]&&!JARR[n]){
       exceptPending=false;
       if(exceptNeg&&/[\u064F\u064C]$/.test(rv)&&!fa3ilDone){out.push(W(tk.raw,'فاعل','fail',rafa3(n),'الكلام منفي والفعل لم يأخذ فاعلًا قبل (إلا): فالاسم بعدها فاعل (استثناء مفرّغ).'));fa3ilDone=true;prevNounCase='raf';prevNounRole='fa3il';continue}
       out.push(W(tk.raw,'مستثنى','maf',exceptNeg&&/[\u064F\u064C]$/.test(rv)?'بدل من المستثنى منه مرفوع (الكلام منفي)':nasb(n),'الاسم الواقع بعد (إلا) مستثنى: منصوب إن كان الكلام تامًّا موجبًا.',(isNoun(n)||isAdj(n))?'hi':'lo'));
       prevNounCase='nasb';prevNounRole='maf3ul';continue;
     }
     if(relPending&&nominal(n)&&!ZUROF[n]&&!JARR[n]){
       relPending=false;
       if(/[\u064E\u064B]\u0627?$/.test(rv)){out.push(W(tk.raw,'مفعول به','maf',nasb(n),'وقع عليه فعل جملة الصلة.'));prevNounCase='nasb';prevNounRole='maf3ul';continue}
       if(needKhabr&&!khabrDone){khabrDone=true;out.push(W(tk.raw,'خبر','khabr',rafa3(n),'خبر المبتدأ؛ وجملة الصلة قبله لا محل لها من الإعراب.'));prevNounCase='raf';prevNounRole='khabr';continue}
     }
   }
   {
     const rawc=tk.raw.replace(/\u0640/g,'');
     const tanF=/\u064B\u0627?$/.test(rawc), tanK=/\u064D$/.test(rawc);
     const nounish=!isVerbPast(n)&&!isVerbPres(n)&&!ZUROF[n]&&!JARR[n]&&(nominal(n)||tanF||tanK);
     const nT=n.replace(/ه$/,'ة');
     if((NUMW.has(n)||NUMW.has(nT))&&(!tamyizFor||(prevNum&&(nT==='عشر'||nT==='عشرة')))){
       if(prevNum&&(nT==='عشر'||nT==='عشرة')){out.push(W(tk.raw,'عدد','unk','الجزء الثاني من العدد المركب، مبني على فتح الجزأين','الأعداد من 11 إلى 19 (عدا اثني عشر) مبنية على فتح الجزأين.','lo'));continue}
       out.push(W(tk.raw,'عدد','unk','عدد، يُعرب حسب موقعه من الجملة','العدد يأخذ إعرابه من موقعه، ويأتي بعده تمييز: منصوب بعد 11 إلى 99، ومجرور بالإضافة بعد 3 إلى 10 والمئة والألف.','lo'));
       tamyizFor='num';prevNum=true;continue;
     }
     prevNum=false;
     if(tamyizFor&&nounish){
       if(tamyizFor==='kam'){
         if(tanF)out.push(W(tk.raw,'تمييز','maf','تمييز منصوب وعلامة نصبه الفتحة الظاهرة (كم استفهامية)','يزيل إبهام (كم) الاستفهامية، ويكون مفردًا منصوبًا.'));
         else if(tanK||/\u0650$/.test(rawc))out.push(W(tk.raw,'تمييز','jar','تمييز مجرور وعلامة جره الكسرة الظاهرة (كم خبرية)','تمييز كم الخبرية يكون مجرورًا، وقد يُجرّ بمن.'));
         else out.push(W(tk.raw,'تمييز','maf','تمييز لـ(كم): منصوب إن كانت كم استفهامية، ومجرور إن كانت خبرية','بدون ضبط الحركة لا يتحدد النوع؛ اكتب الحركة أو حدّد المعنى.','lo'));
       } else {
         if(tanF)out.push(W(tk.raw,'تمييز','maf','تمييز منصوب وعلامة نصبه الفتحة الظاهرة','تمييز العدد من 11 إلى 99 مفرد منصوب.'));
         else out.push(W(tk.raw,'مضاف إليه','jar','مضاف إليه مجرور (تمييز العدد مجرور بالإضافة بعد 3 إلى 10 والمئة والألف)','العدد المضاف يجرّ ما بعده.','lo'));
       }
       tamyizFor=null;continue;
     }
     if(!tamyizFor&&mode==='ism'&&i>0&&tanF&&nounish){
       out.push(W(tk.raw,'منصوب','maf','اسم منصوب وعلامة نصبه الفتحة الظاهرة، وهو تمييز أو حال أو مفعول به بحسب المعنى','التنوين بالفتح علامة نصب، فلا يكون مبتدأ ولا خبرًا مرفوعًا هنا. المعنى يحدد: تمييز يزيل إبهامًا (طاب محمدٌ نفسًا)، أو حال تبين الهيئة، أو مفعول به.','lo'));
       continue;
     }
   }
   if(n==='هل'){out.push(W(tk.raw,'حرف استفهام','harf','حرف استفهام مبني على السكون لا محل له من الإعراب','يُستفهم به عن حصول النسبة (نعم أو لا).'));continue}
   // حروف جرّ مستقلة
   if(JARR[n]){pushJarPhrase(tk);continue}
   // بادئات الجر (بالمدرسة / للعلم / كالقمر)
   if(n.length>3&&JARR_PREFIX.includes(n[0])){
     const rest=n.startsWith('لل')?'ال'+n.slice(2):n.slice(1);
     if(rest.startsWith('ال')||isNoun(rest)||isAdj(rest)){
       out.push(W(tk.raw[0]+'ـ','حرف جر','harf','حرف جر متصل مبني على السكون','يجرّ ما بعده.'));
       const sp=splitPronoun(rest);
       if(sp){out.push(W(tk.raw.slice(1,tk.raw.length-sp.suffix.length),'اسم مجرور','jar',jarr(sp.stem),'جاء بعد حرف الجر.'));
         out.push(W('ـ'+sp.suffix,'ضمير','harf','ضمير متصل مبني في محل جر بالإضافة','متصل بالاسم فيكون مضافًا إليه.'));}
       else out.push(W(tk.raw.slice(1),'اسم مجرور','jar',jarr(rest),'جاء بعد حرف الجر.',isNoun(rest)||rest.startsWith('ال')?'hi':'lo'));
       prevNounCase='jarr';prevNounRole='jar2';
       if(mode==='ism'&&!needKhabr&&!fa3ilDone&&out.length<=2){prevNounCase=null;prevNounRole=null;khabrDone=true;notes.push('الجار والمجرور في أول الجملة <b>خبر مقدم</b>، والاسم بعده مبتدأ مؤخر.');}
       continue;
     }
   }
   // أدوات نصب/جزم المضارع
   if(NASB_MUD[n]&&T[i+1]&&isVerbPres(T[i+1].n)){
     out.push(W(tk.raw,'حرف نصب','harf',n==='لن'?'حرف نصب ونفي واستقبال':'حرف مصدرية/نصب','ينصب الفعل المضارع بعده.'));
     const v=T[++i];
     out.push(W(v.raw,'فعل مضارع','fiil','فعل مضارع منصوب وعلامة نصبه الفتحة','سبقه أداة نصب ('+tk.raw+').'));
     continue;
   }
   if(JAZM[n]&&T[i+1]&&isVerbPres(T[i+1].n)){
     const vz=/\u0652$/.test(T[i+1].raw.replace(/\u0640/g,''));
     if(n==='لا'&&!vz){
       out.push(W(tk.raw,'لا النافية','harf','حرف نفي مبني على السكون لا محل له','تنفي حدوث الفعل ولا تجزمه.'));
       const v=T[++i];
       out.push(W(v.raw,'فعل مضارع','fiil','فعل مضارع مرفوع وعلامة رفعه الضمة الظاهرة','سبقه حرف نفي لا يجزم.'));
       continue;
     }
     out.push(W(tk.raw,n==='لا'?'لا الناهية':'حرف جزم','harf',n==='لا'?'حرف نهي وجزم مبني على السكون':'حرف نفي وجزم وقلب','يجزم الفعل المضارع بعده.'));
     const v=T[++i];
     out.push(W(v.raw,'فعل مضارع','fiil','فعل مضارع مجزوم وعلامة جزمه السكون','سبقه أداة جزم ('+tk.raw+').'));
     continue;
   }
   // ===== 1.2: سياق التشكيل والتبعية =====
   {
     const rc=tk.raw.replace(/\u0640/g,'');
     const hasAl=n.startsWith('ال');
     const endFath=/[\u064E\u064B]\u0651?\u0627?$/.test(rc)&&!/[وي]ن$|ان$/.test(n)&&splitPronoun(n)===null;
     const endKasra=(/[\u0650\u064D]$/.test(rc)||/\u0651[\u0650\u064D]$/.test(rc))&&!/ان$/.test(n);
     const markOf=s=>(s.match(/[\u064B-\u0650]/g)||[]).slice(-1)[0]||'';
     const lastMark=s=>{const m=s.match(/[\u064B-\u0652]+$/);return m?m[0].replace(/\u0651/g,''):''};
     const pt=i>0?T[i-1]:null;
     const isFnW=ZUROF[n]||JARR[n]||PRON[n]||ISHARA[n]||MAWSUL[n]||ISTIFHAM[n]||n==='الا'||n==='غير'||n==='كم'||NASB_MUD[n]||JAZM[n]||ATF.includes(n)||KANA.includes(n)||n==='هل'||n==='ما'||n==='لا'||n==='يا'||n==='رب';
     const nom=!isFnW&&!isVerbPast(n)&&!isVerbPres(n)&&nominal(n);
     // أسماء استفهام ظرفية
     if(['متي','اين','ايان'].includes(n)){
       out.push(W(tk.raw,'ظرف','jar','اسم استفهام مبني في محل نصب ظرف '+(n==='اين'?'مكان':'زمان'),'يستفهم به عن الزمان أو المكان، ويتعلق بالفعل بعده.'));
       continue;
     }
     // ظرف متصل بضمير: عندي، لديه
     {const sfx=SUF_PRON.find(s=>n.length>s.length+1&&n.endsWith(s)&&ZUROF[n.slice(0,-s.length)]);
      if(sfx){out.push(W(tk.raw,'ظرف','jar','ظرف مكان منصوب وعلامة نصبه الفتحة الظاهرة، وهو مضاف، و(ـ'+sfx+') ضمير متصل في محل جر مضاف إليه','الظرف اسم منصوب يدل على الزمان أو المكان وهو هنا مضاف إلى الضمير.'));
        if(needKhabr&&!khabrDone&&mode!=='fiil'){khabrDone=true;notes.push('الظرف هنا <b>خبر مقدم</b>: شبه جملة في محل رفع، والاسم بعده مبتدأ مؤخر.');}
        prevNounCase=null;continue}}
     // الواو أو الفاء قبل فعل: ابتداء جملة معطوفة
     if(ATF.includes(n)&&n.length<=2&&T[i+1]&&(isVerbPast(T[i+1].n)||isVerbPres(T[i+1].n))){
       out.push(W(tk.raw,'حرف عطف','harf','حرف عطف مبني على الفتح لا محل له','يربط جملة بجملة قبلها.'));
       fa3ilDone=false;mafDone=false;mode='fiil';prevNounCase=null;prevNounRole=null;khabrDone=true;continue;
     }
     if(nom&&i>0){
       const prevNom=prevNounCase&&['mubtada','fa3il','maf3ul','khabr','ma3toof'].includes(prevNounRole);
       const prevRaw=pt?pt.raw.replace(/\u0640/g,''):'';
       const prevAl=pt?pt.n.startsWith('ال'):false;
       // اسم الإشارة + معرّف بأل: بدل
       if(isharaPending&&hasAl){
         out.push(W(tk.raw,'بدل','naat','بدل (أو عطف بيان) مرفوع وعلامة رفعه الضمة الظاهرة، يتبع اسم الإشارة','المعرّف بأل بعد اسم الإشارة يوضّحه، فيتبعه في الإعراب، والخبر يأتي بعده.'));
         isharaPending=false;prevNounCase='raf';prevNounRole='mubtada';continue;
       }
       isharaPending=false;
       // مضاف إليه بعد ظرف: عند المعلمِ كتابٌ
       if(pt&&ZUROF[pt.n]&&endKasra&&i===1){
         out.push(W(tk.raw,'مضاف إليه','idafa',jarr(n),'اسم مجرور بعد الظرف: الظرف مضاف وهذا مضاف إليه.'));
         prevNounCase=null;prevNounRole=null;khabrDone=true;needKhabr=false;notes.push('الظرف مع المضاف إليه <b>خبر مقدم</b> شبه جملة، والاسم بعدهما مبتدأ مؤخر.');continue;
       }
       // إضافة بعد مبتدأ أو فاعل أو مفعول: بالكسرة أو بقرينة التنكير ثم التعريف
       if(prevNom&&prevNounRole!=='khabr'&&!(prevNounRole==='mubtada'&&needKhabr&&mode==='kana'&&false)){
         const tanPrev=/[\u064B\u064C\u064D]\u0627?$/.test(prevRaw);
         const zPrev=pt&&(ZUROF[pt.n]||SUF_PRON.some(s=>pt.n.length>s.length+1&&pt.n.endsWith(s)&&ZUROF[pt.n.slice(0,-s.length)]));
         const mudafByKasra=endKasra&&!tanPrev&&!prevAl;
         const mudafByAl=lastMark(rc)===''&&hasAl&&!prevAl&&!tanPrev&&!PRON[pt.n]&&!ISHARA[pt.n]&&!/[\u064B-\u0652]/.test(prevRaw)&&['mubtada','fa3il','maf3ul'].includes(prevNounRole)&&!(mode==='fiil'&&prevNounRole==='fa3il'&&false);
         if(mudafByKasra||mudafByAl){
           out.push(W(tk.raw,'مضاف إليه','idafa',jarr(n),'اسم مجرور جاء بعد اسم نكرة غير منوّن فهو مضاف إليه والاسم قبله مضاف.',mudafByKasra?'hi':'lo'));
           prevNounCase='jarr';prevNounRole='jar2';
           if(prevNounRole==='jar2'&&needKhabr&&!khabrDone&&false){}
           continue;
         }
       }
       // نعت: اتفاق في الحالة والتعريف والتنكير
       if(prevNounCase&&['fa3il','maf3ul','jar2','ma3toof'].includes(prevNounRole)){
         const pm=/[وي]ن$|ان$/.test(pt.n)?'':lastMark(prevRaw), cm=/[وي]ن$|ان$/.test(n)?'':lastMark(rc);
         const agreeAl=prevAl&&hasAl&&cm!==''&&cm===pm;
         const agreeTan=/[\u064B\u064C\u064D]\u0627?$/.test(prevRaw)&&/[\u064B\u064C\u064D]\u0627?$/.test(rc)&&rc.match(/[\u064B\u064C\u064D]/g).slice(-1)[0]===prevRaw.match(/[\u064B\u064C\u064D]/g).slice(-1)[0];
         const agreeNoMark=prevAl===hasAl&&cm===''&&pm===''&&isAdj(n);
         const agreePl=prevAl&&hasAl&&((/ين$/.test(n)&&prevNounCase!=='raf')||(/ون$/.test(n)&&prevNounCase==='raf'));
         if(agreeAl||agreeTan||agreeNoMark||agreePl){
           const ic=prevNounCase==='raf'?rafa3(n):prevNounCase==='nasb'?nasb(n):jarr(n);
           out.push(W(tk.raw,'نعت','naat','نعت '+ic,'النعت تابع يتبع المنعوت في رفعه ونصبه وجره وتعريفه وتنكيره.',isAdj(n)?'hi':'lo'));
           continue;
         }
       }
       // حال: اسم مشتق منصوب بعد فاعل في جملة فعلية
       if(mode==='fiil'&&fa3ilDone&&!mafDone&&/^\u0645[\u064E\u064F]/.test(rc)&&(endFath||/[\u064A\u0649]\u0646\u064E$/.test(rc))){
         out.push(W(tk.raw,'حال','maf',nasb(n)+(/ين$/.test(n)?'':''),'اسم مشتق منصوب يبيّن هيئة الفاعل وقت وقوع الفعل (قد يُقصد به مفعول به بحسب المعنى).','lo'));
         continue;
       }
     }
     // الفاعل ضمير مستتر: اسم منصوب مباشرة بعد فعل بلا فاعل ظاهر
     if(mode==='fiil'&&!fa3ilDone&&pt&&(isVerbPast(pt.n)||isVerbPres(pt.n))&&nom&&endFath&&!isFnW){
       fa3ilDone=true;notes.push('الفاعل ضمير مستتر في الفعل، والاسم المنصوب بعده مفعول به.');
     }
   }
   // حرف عطف
   if(ATF.includes(n)&&n.length<=3&&prevNounCase){
     out.push(W(tk.raw,'حرف عطف','harf','حرف عطف مبني على السكون','يربط ما بعده بما قبله؛ والمعطوف يتبع المعطوف عليه في إعرابه.'));
     const nx=T[i+1];
     if(nx&&nominal(nx.n)){
       i++;
       const c=prevNounCase;
       const nm2=nx.n;
       const ic = c==='raf'?rafa3(nm2):c==='nasb'?nasb(nm2):jarr(nm2);
       out.push(W(nx.raw,'معطوف','naat','معطوف '+ic,'يتبع المعطوفَ عليه في حالته الإعرابية.',(isNoun(nm2)||isAdj(nm2))?'hi':'lo'));
       prevNounRole='ma3toof';
     }
     continue;
   }
   // أفعال
   const newClause=condIdx>=0&&i>condIdx&&fa3ilDone&&isVerbPast(n)&&/\u064E$/.test(tk.raw.replace(/\u0640/g,''));
   if(newClause){fa3ilDone=false;mafDone=false;passive=false;prevNounRole=null;prevNounCase=null;}
   const afterMaw=i>0&&MAWSUL[T[i-1].n]&&(isVerbPast(n)||isVerbPres(n));
   if(afterMaw&&!newClause&&mode==='ism'){
     out.push(W(tk.raw,isVerbPast(n)?'فعل ماضٍ':'فعل مضارع','fiil',(isVerbPast(n)?'فعل ماضٍ مبني على الفتح':'فعل مضارع مرفوع وعلامة رفعه الضمة')+'، والجملة صلة الموصول لا محل لها من الإعراب','الفاعل ضمير مستتر يعود على الموصول.'));
     relPending=true;continue;
   }
   if(isVerbPast(n)&&!(i>0&&mode==='fiil'&&prevNounRole==='fa3il'&&fa3ilDone&&!mafDone&&!newClause&&/[\u064E\u064B]$/.test(tk.raw)&&(CUR.tan[n]=1))){
     const built=/ت$/.test(n)?'فعل ماضٍ مبني على السكون لاتصاله بتاء الفاعل':'فعل ماضٍ مبني على الفتح الظاهر على آخره';
     out.push(W(tk.raw,'فعل ماضٍ','fiil',built,'الفعل الماضي مبنيٌّ دائمًا؛ بُني هنا على '+( /ت$/.test(n)?'السكون لاتصاله بتاء الفاعل':'الفتح لخلوه من سوابق النصب والجزم' )+'.'));
     if(['ism','inna','kana','ma','laa'].includes(mode)&&!khabrDone){mode='fiil';if(needKhabr){khabrDone=true;notes.push('الجملة الفعلية هنا في محل رفع خبر.');}}
     if(/\u062A[\u064E\u064F]$/.test(tk.raw.replace(/\u0640/g,''))||/\u0646\u064E\u0627$/.test(tk.raw.replace(/\u0640/g,''))){fa3ilDone=true;out[out.length-1].i3rab+='، والضمير المتصل فاعل في محل رفع';}
     prevNounCase=null;continue;
   }
   if(isVerbPres(n)){
     out.push(W(tk.raw,'فعل مضارع','fiil','فعل مضارع مرفوع وعلامة رفعه الضمة الظاهرة على آخره','لخلوه من أدوات النصب والجزم.'));
     if(['ism','inna','kana','ma','laa'].includes(mode)&&!khabrDone){mode='fiil';if(needKhabr){khabrDone=true;notes.push('الجملة الفعلية هنا في محل رفع خبر.');}}
     prevNounCase=null;continue;
   }
   // ضمائر منفصلة
   if(PRON[n]){
     if(mode==='fiil'&&!fa3ilDone){out.push(W(tk.raw,'فاعل','fail','ضمير منفصل مبني في محل رفع فاعل','دلّ على من قام بالفعل.'));fa3ilDone=true;}
     else {out.push(W(tk.raw,'مبتدأ','mub','ضمير منفصل مبني في محل رفع مبتدأ','اسم معرفة جاء في أول الجملة الاسمية.'));mode='ism';needKhabr=true;}
     prevNounCase='raf';prevNounRole='mubtada';continue;
   }
   // أسماء إشارة وموصولة
   if(ISHARA[n]||MAWSUL[n]&&mode!=='inna'){
     const t=ISHARA[n]?'اسم إشارة':'اسم موصول';
     out.push(W(tk.raw,'مبتدأ','mub',t+' مبني في محل رفع مبتدأ','اسم معرفة في أول الجملة الاسمية.'));
     mode='ism';needKhabr=true;prevNounCase='raf';prevNounRole='mubtada';isharaPending=!!ISHARA[n];continue;
   }
   // كم
   if(n==='كم'){wujuh.push('kam');
     out.push(W(tk.raw,'كم','harf','اسم مبني على السكون (خبرية أو استفهامية)','كم مبنية على السكون: الاستفهامية تمييزها منصوب، والخبرية تمييزها مجرور (وقد يُجرّ بمن). انظر بطاقة الخلاف.'));
     prevNounCase='nasb';tamyizFor='kam';continue;
   }
   // إلا
   if(n==='الا'){
     exceptPending=true;exceptNeg=T.slice(0,i).some(t=>NEGW.includes(t.n));
     out.push(W(tk.raw,'أداة استثناء','harf','أداة استثناء مبنية على الفتح','تستثني ما بعدها مما قبلها؛ المستثنى بها منصوب وجوبًا إذا كان الكلام تامًّا موجبًا.'));
     prevNounCase='nasb';continue;
   }
   if(n==='غير'){
     wujuh.push('ghayr');
     out.push(W(tk.raw,'غير','naat','تُعرب حسب موقعها: نعت أو بدل أو مستثنى بمعنى (إلا)','(غير) اسم ملازم للإضافة يتبع ما قبله، انظر بطاقة الخلاف.'));
     continue;
   }
   if(n==='رب'){
     out.push(W(tk.raw,'ربّ','harf','حرف جر شبيه بالزائد للتقليل أو التكثير','يجرّ ما بعده نكرة، ويفيد التقليل أو التكثير بحسب السياق.'));
     continue;
   }
   // أول اسم في الجملة الاسمية/المنسوخة
   if(!fa3ilDone&&mode==='ism'&&prevNounRole===null&&(nominal(n)||ISTIFHAM[n])){
     const c=firstIsmCase==='nasb'?nasb(n):rafa3(n);
     const roleName=mode==='inna'?'اسم إنّ':mode==='kana'?'اسم كان':'مبتدأ';
     const why=mode==='inna'?'لأن إنّ وأخواتها تنصب المبتدأ ويسمى اسمها.':mode==='kana'?'لأن كان وأخواتها ترفع المبتدأ ويسمى اسمها.':'اسم معرفة مرفوع نبتدئ به الجملة الاسمية ونخبر عنه.';
     out.push(W(tk.raw,roleName,'mub',(mode==='inna'?'':'')+c,why,(isNoun(n)||isAdj(n))?'hi':'lo'));
     needKhabr=true;prevNounCase=firstIsmCase;prevNounRole='mubtada';continue;
   }
   // اسم في الجملة الاسمية بعد اسم النسخ
   if((mode==='inna'||mode==='kana'||mode==='ma'||mode==='laa')&&prevNounRole===null&&nominal(n)){
     const c=firstIsmCase==='nasb'?nasb(n):rafa3(n);
     const rnm=mode==='inna'?'اسم إنّ':mode==='ma'?'اسم ما (في حكم المبتدأ)':mode==='laa'?'اسم لا':'اسم كان';
     const rwhy=mode==='inna'?'لأن إنّ تنصب المبتدأ.':mode==='ma'?'ما النافية لا تغيّر رفع الاسم عند جميع النحويين؛ الخلاف في الخبر فقط.':mode==='laa'?'اسم لا النافية للجنس مبني في محل نصب.':'لأن كان ترفع المبتدأ.';
     out.push(W(tk.raw,rnm,'mub',c,rwhy,(isNoun(n)||isAdj(n))?'hi':'lo'));
     needKhabr=true;prevNounCase=firstIsmCase;prevNounRole='mubtada';continue;
   }
   // ظرف
   if(ZUROF[n]){pushZarf(tk,true);continue}
   // فاعل
   if(mode==='fiil'&&!fa3ilDone&&nominal(n)){
     const sp=splitPronoun(n);
     out.push(W(tk.raw,passive?'نائب فاعل':'فاعل','fail',rafa3(sp?sp.stem:n),passive?'اسم مرفوع جاء بعد فعل مبني للمجهول، فحلّ محل الفاعل المحذوف.':'اسم مرفوع جاء بعد الفعل يدل على من قام به.',(isNoun(n)||isAdj(n))?'hi':'lo'));
     fa3ilDone=true;prevNounCase='raf';prevNounRole='fa3il';continue;
   }
   // نعت بعد فاعل/مفعول (صفة تابعة)
   if(mode==='fiil'&&fa3ilDone&&isAdj(n)&&prevNounCase){
     const ic=prevNounCase==='raf'?rafa3(n):prevNounCase==='nasb'?nasb(n):jarr(n);
     out.push(W(tk.raw,'نعت','naat','نعت '+ic,'النعت تابع يتبع المنعوت في رفعه ونصبه وجره وتعريفه وتنكيره.'));
     continue;
   }
   // مفعول مطلق / لأجله / حال / تمييز بعد الفعل والفاعل
   if(mode==='fiil'&&fa3ilDone&&!mafDone&&nominal(n)&&/\u064B\u0627?$/.test(tk.raw.replace(/\u0640/g,''))){
     const sk=x=>stripAl(x).replace(/[اويى]/g,'');
     let lv=null;for(let k=i-1;k>=0;k--){if(isVerbPast(T[k].n)||isVerbPres(T[k].n)){lv=T[k].n;break}}
     const bn=stripAl(n).replace(/ا$/,''), sn=sk(bn);
     const lvb=lv?lv.replace(/(تم|نا|وا|ت|ن)$/,''):'';const rt=lv?sk(lvb.replace(/^[يتنا]/,'')):'';
     const nm4=(a,b2,c)=>{out.push(W(tk.raw,a,'maf',nasb(n),b2,c||'lo'));mafDone=true;prevNounCase='nasb';prevNounRole='maf3ul'};
     if(lv&&sn.length>=3&&(sn===sk(lv)||sn===sk(lvb)||sn===rt||(rt.length>=3&&sn.startsWith(rt))||(sk(lv).length>=3&&sn.startsWith(sk(lv))))){nm4('مفعول مطلق','مصدر منصوب من لفظ الفعل يؤكد معناه أو يبيّن نوعه أو عدده.');continue}
     if(REASON.has(bn)||REASON.has(bn+'ة')){nm4('مفعول لأجله','مصدر قلبي منصوب يبيّن سبب وقوع الفعل.');continue}
     if(TAMYZ.has(bn)){nm4('تمييز','اسم نكرة جامد منصوب يزيل الإبهام عن نسبة في الجملة.');continue}
     if(isAdj(n)||/^م[\u064F]/.test(tk.raw.replace(/\u0640/g,''))||/^.[\u064E]?ا.[\u0650].?$/.test(sn)||/^[^ا]ا[^ا][^ا]$/.test(bn)||/^[^ا][^ا]ي[^ا]$/.test(bn)){out.push(W(tk.raw,'حال','maf',nasb(n),'اسم مشتق منصوب يبيّن هيئة الفاعل أو المفعول وقت وقوع الفعل (قد يُقصد به مفعول به بحسب المعنى).','lo'));mafDone=true;prevNounCase='nasb';prevNounRole='maf3ul';continue}
   }
   // مفعول به
   if(mode==='fiil'&&fa3ilDone&&!mafDone&&nominal(n)){
     out.push(W(tk.raw,'مفعول به','maf',nasb(n),'وقع عليه فعل الفاعل.',(isNoun(n)||isAdj(n))?'hi':'lo'));
     mafDone=true;prevNounCase='nasb';prevNounRole='maf3ul';continue;
   }
   // خبر مفرد
   if(needKhabr&&!khabrDone&&(nominal(n)||PRON[n])){
     const c=khabrCase==='nasb'?nasb(n):rafa3(n);
     const why=mode==='inna'?'لأن إنّ وأخواتها ترفع الخبر ويسمى خبرها.':mode==='kana'?'لأن كان وأخواتها تنصب الخبر ويسمى خبرها.':mode==='ma'?'في لغة الحجاز تعمل (ما) عمل ليس فتنصب الخبر؛ وبنو تميم يهملونها فيبقى مرفوعًا، انظر بطاقة الخلاف.':mode==='laa'?'خبر لا النافية للجنس مرفوع دائمًا.':'يخبر عن المبتدأ ويتمم معنى الجملة، فيكون مرفوعًا.';
     out.push(W(tk.raw,mode==='kana'?'خبر كان':mode==='ma'?'خبر ما':mode==='laa'?'خبر لا':mode==='inna'?'خبر إنّ':'خبر','khabr',c,why,(isNoun(n)||isAdj(n))?'hi':'lo'));
     khabrDone=true;prevNounCase=khabrCase;prevNounRole='khabr';continue;
   }
   // نعت
   if(prevNounCase&&prevNounRole&&(isAdj(n)||(isNoun(n)&&prevNounRole!=='jar2'))){
     if(isAdj(n)){
       const ic=prevNounCase==='raf'?rafa3(n):prevNounCase==='nasb'?nasb(n):jarr(n);
       out.push(W(tk.raw,'نعت','naat','نعت '+ic,'النعت تابع يتبع المنعوت في رفعه ونصبه وجره وتعريفه وتنكيره.'));
       continue;
     }
     // مضاف إليه: اسم نكرة بعد اسم
     if(prevNounRole!=='maf3ul'||!khabrDone){
       out.push(W(tk.raw,'مضاف إليه','idafa',jarr(n),'يُجرّ الاسمُ بعد المضاف إليه دائمًا.',(isNoun(n)||looksNoun(n))?'hi':'lo'));
       prevNounCase='jarr';prevNounRole='jar2';continue;
     }
   }
   // ضمير متصل على اسم
   const sp=splitPronoun(n);
   if(sp){
     out.push(W(tk.raw.slice(0,tk.raw.length-1),'اسم','unk','اسم مضاف',(prevNounCase?('يتبع ما قبله'):'يحتاج تحديد موقعه من التركيب'),'lo'));
     out.push(W('ـه','ضمير','harf','ضمير متصل مبني في محل جر بالإضافة','متصل بالاسم فيكون مضافًا إليه.'));
     continue;
   }
   // غير معروف
   out.push(W(tk.raw,'؟','unk','كلمة خارج المعجم المدرسي','لم يتعرف عليها المعجم الحالي؛ راجع نوعها (اسم/فعل/حرف) ثم طبّق القاعدة المناسبة.','lo'));
 }
 if(needKhabr&&!khabrDone)notes.push('⚠️ لم يظهر خبر واضح، الجملة قد تحتاج تقديرًا (محذوف) أو بنيتها خارج النطاق الحالي.');
 const typeName=mode==='fiil'?'جملة فعلية':mode==='inna'?'جملة اسمية منسوخة بإنّ وأخواتها':mode==='kana'?'جملة اسمية منسوخة بكان وأخواتها':mode==='ma'?'جملة اسمية فيها ما النافية (العاملة عمل ليس في لغة الحجاز)':mode==='laa'?'جملة اسمية فيها لا النافية للجنس':mode==='nida'?'أسلوب نداء':'جملة اسمية';
 return {words:out,type:typeName,notes,wujuh};
}
