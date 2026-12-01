// usage: node test/run.js <set-file> [-v]
const path=require('path');
const G=require(path.resolve(process.argv[2]));
require(path.join(__dirname,'engine-loader.js'));
const ALT={'جازم':['حرف جزم'],'ناصب':['حرف نصب'],'مجزوم':['فعل مضارع'],'منصوب':['فعل مضارع'],'كان':['فعل ناسخ'],'ليس':['فعل ناسخ'],'اسم ليس':['اسم كان'],'جر':['حرف جر'],'إشارة':['اسم إشارة']};
const strip=x=>x.replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا');
function pick(r,s,i){ if(!r)return null; let t=strip(s.trim().split(/\s+/)[i]||'');
 let w=r.words.find(x=>strip(x.raw)===t); if(w)return w;
 w=r.words.find(x=>t.length>1&&/^[وفلبك]/.test(t)&&t.slice(1)===strip(x.raw)); if(w)return w;
 w=r.words.find(x=>strip(x.raw).length>1&&t.startsWith(strip(x.raw))&&t.length-strip(x.raw).length<=3); if(w)return w;
 if(/^لل/.test(t)){const t2='ال'+t.slice(2);w=r.words.find(x=>strip(x.raw)===t2);if(w)return w}
 return null; }
let tot=0,strict=0,lenient=0,flagged=0,confWrong=0,sOk=0;const bad=[];
for(const [s,g] of G){ let all=true; const r=analyze(s);
 for(const [i,key] of g){ tot++; const w=pick(r,s,i); const role=w?w.role:'(none)';
  const st=!!w&&role.includes(key); const le=st||(!!w&&(ALT[key]||[]).some(a=>role.includes(a)));
  if(st)strict++; if(le)lenient++; else {all=false; if(role==='؟'||role==='(none)')flagged++; else confWrong++; bad.push(s+' ['+i+'] want "'+key+'" got "'+role+'"');} }
 if(all)sOk++; }
const p=x=>(100*x/tot).toFixed(1)+'%';
console.log(path.basename(process.argv[2]));
console.log('sentences',G.length,'| every checked word right (lenient):',sOk);
console.log('word checks',tot);
console.log('strict   ',strict,p(strict));
console.log('lenient  ',lenient,p(lenient));
console.log('wrong, flagged unknown/missing:',flagged,'| wrong with a confident label:',confWrong);
if(process.argv[3]==='-v')console.log(bad.join('\n'));
