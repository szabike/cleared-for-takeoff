const fs=require('fs');const {XmlResource}=require('@s4tk/models');
const index=require('../reference/index.json');
const [query,...fields]=process.argv.slice(2);
if(!/^\d+$/.test(query)){
 for(const [id,x] of Object.entries(index))if(new RegExp(query,'i').test(x.name))console.log(id,x.kind,x.name);
}else{
 const r=new XmlResource(fs.readFileSync(`${__dirname}/../reference/${query}.xml`,'utf8'));
 console.log(r.root.attributes);
 for(const x of r.root.children) if(!fields.length||fields.includes(x.name))console.log(x.toXml());
}
