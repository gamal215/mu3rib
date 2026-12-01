// Checks that the parser in src/ is the same code that ships inside app/mu3rib.html.
const fs=require('fs'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'..','app','mu3rib.html'),'utf8');
let bad=0;
for(const f of fs.readdirSync(path.join(__dirname,'..','src')).filter(x=>x.endsWith('.js'))){
 const s=fs.readFileSync(path.join(__dirname,'..','src',f),'utf8').replace(/"use strict";\n?/,'');
 const ok=html.includes(s); if(!ok)bad++; console.log((ok?'ok   ':'DIFF ')+f);
}
const pwa=fs.readFileSync(path.join(__dirname,'..','pwa','index.html'),'utf8');
for(const f of fs.readdirSync(path.join(__dirname,'..','src')).filter(x=>x.endsWith('.js'))){
 const s=fs.readFileSync(path.join(__dirname,'..','src',f),'utf8').replace(/"use strict";\n?/,'');
 const ok=pwa.includes(s); if(!ok)bad++; console.log((ok?'ok   pwa ':'DIFF pwa ')+f);
}
process.exit(bad?1:0);
