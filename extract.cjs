const fs = require('fs');
const path = require('path');
const {Package, CombinedTuningResource} = require('@s4tk/models');
const out=path.resolve(__dirname,'../reference');
fs.mkdirSync(out,{recursive:true});
const root=process.env.SIMS4_PATH || 'C:/Games/The Sims 4';
const files=['SimulationFullBuild0.package','SimulationDeltaBuild0.package','SimulationPreload.package'];
const index={};
for(const file of files){
 const p=path.join(root,'Data/Simulation',file);
 const entries=Package.extractResources(fs.readFileSync(p),{resourceFilter:t=>t===0x62e94d38});
 for(const e of entries){
  const tunings=e.value.toTuning();
  for(const r of tunings){
   const a=r.root.attributes;
   index[a.s]={name:a.n,kind:a.i,file};
   fs.writeFileSync(path.join(out,`${a.s}.xml`),r.content);
  }
  console.log(file,tunings.length);
 }
}
fs.writeFileSync(path.join(out,'index.json'),JSON.stringify(index));
console.log('Extracted',Object.keys(index).length);
