// Writes the four PNG icons from scripts/icons.json (base64) into their folders.
// Run once after cloning: node scripts/make-icons.js
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const icons=JSON.parse(fs.readFileSync(path.join(__dirname,'icons.json'),'utf8'));
for(const p of Object.keys(icons)){
  const out=path.join(root,p);
  fs.mkdirSync(path.dirname(out),{recursive:true});
  fs.writeFileSync(out,Buffer.from(icons[p],'base64'));
  console.log('wrote',p);
}
