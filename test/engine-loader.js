// Loads the parser (the same source the app ships) into this process.
const fs=require('fs'),path=require('path');
const src=['part2.js','part2b.js','part2c.js','part3.js'].map(f=>fs.readFileSync(path.join(__dirname,'..','src',f),'utf8')).join('\n').replace(/"use strict";/g,'');
(0,eval)(src+';globalThis.analyze=analyze;');
