// Set E with every diacritic removed. Same gold keys. Run once, after the voweled run.
const G=require('./heldout-e.js');
module.exports=G.map(([s,g])=>[s.replace(/[\u064B-\u0652\u0670\u0640]/g,''),g]);
