const fs=require('fs');const path=require('path');const {Package}=require('@s4tk/models');
const root=process.env.SIMS4_PATH||'C:/Games/The Sims 4';
const ids=new Set(process.argv.slice(2).map(BigInt));
for(const file of ['SimulationFullBuild0.package','SimulationDeltaBuild0.package','SimulationPreload.package']){
 for(const e of Package.extractResources(fs.readFileSync(path.join(root,'Data/Simulation',file)),{resourceFilter:(t,g,i)=>t===0x545ac67a&&ids.has(i)})){
  fs.writeFileSync(`${__dirname}/../reference/${e.key.instance}.SimData.xml`,e.value.toXmlDocument().toXml());
  fs.writeFileSync(`${__dirname}/../reference/${e.key.instance}.SimData.key.json`,JSON.stringify(e.key,(_,v)=>typeof v==='bigint'?v.toString():v));
 }
}
