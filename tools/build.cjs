const fs=require('fs'),path=require('path'),cp=require('child_process');
const {Package,XmlResource,SimDataResource,StringTableResource}=require('@s4tk/models');
const {TuningResourceType,StringTableLocale}=require('@s4tk/models/enums');
const D=require('../source/career.cjs'),cards=require('../source/cards.cjs'),B=require('../source/branding.cjs');
const ROOT=path.resolve(__dirname,'..'),OUT=path.join(ROOT,'build'),REF=path.join(ROOT,'reference');
fs.mkdirSync(OUT,{recursive:true});fs.mkdirSync(path.join(OUT,'xml'),{recursive:true});
const entries=[],manifest=[],strings=new Map(),ids={};
function hash64(s,h=0xcbf29ce484222325n){for(const b of Buffer.from(s.toLowerCase()))h=BigInt.asUintN(64,h*0x100000001b3n)^BigInt(b);return h|0x8000000000000000n;}
function hash32(s,h=0x811c9dc5){for(const b of Buffer.from(s.toLowerCase()))h=(Math.imul(h,0x1000193)^b)>>>0;return h;}
function id(k){return ids[k]??=hash64(k,B.tuningHashSeed).toString();}
function S(k,text){const key=hash32(k,B.textHashSeed);if(strings.has(key)&&strings.get(key)!==text)throw Error('String collision');strings.set(key,text);return '0x'+key.toString(16).padStart(8,'0');}
const E=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const T=(n,v)=>`<T${n?` n="${n}"`:''}>${v}</T>`;
const L=(n,v)=>`<L${n?` n="${n}"`:''}>${v}</L>`;
const U=(n,v)=>`<U${n?` n="${n}"`:''}>${v}</U>`;
const V=(n,t,v='')=>`<V${n?` n="${n}"`:''} t="${t}">${v}</V>`;
const en=(n,v)=>`<E${n?` n="${n}"`:''}>${v}</E>`;
const list=(n,values)=>L(n,values.map(v=>T(null,v)).join(''));
const single=(n,value)=>V(n,'single',T('single',value));
const enabled=(n,value)=>V(n,'enabled',T('enabled',value));
function node(xml){return new XmlResource(`<I>${xml}</I>`).root.child;}
function read(i){return new XmlResource(fs.readFileSync(path.join(REF,`${i}.xml`),'utf8'));}
function set(root,n,xml){root.children=root.children.filter(x=>x.name!==n);if(xml)root.addChildren(node(xml));}
function replace(root,n,v){set(root,n,T(n,v));}
function fresh(k,c,i,m,body){return new XmlResource(`<I c="${c}" i="${i}" m="${m}" n="${B.tuningPrefix}${k}" s="${id(k)}">${body}</I>`);}
function clone(i,k,keep){const r=read(i);r.root.id=id(k);r.root.name=B.tuningPrefix+k;if(keep)r.root.children=r.root.children.filter(x=>keep.includes(x.name));r.root=r.root;return r;}
function add(r,template,edit){r.root=r.root;r.validate();const k=r.root.name.replace(B.tuningPrefix,'');const key={type:TuningResourceType.parseAttr(r.root.attributes.i),group:0,instance:BigInt(r.root.id)};entries.push({key,value:r});manifest.push({key:k,id:r.root.id,type:key.type,kind:r.root.attributes.i,template:template||null});fs.writeFileSync(path.join(OUT,'xml',`${k}.xml`),r.content);
 if(template&&fs.existsSync(path.join(REF,`${template}.SimData.xml`))){const sdxml=new XmlResource(fs.readFileSync(path.join(REF,`${template}.SimData.xml`),'utf8'));const inst=sdxml.root.children.find(x=>x.tag==='Instances').child;inst.attributes.name=r.root.name;if(edit)edit(inst,sdxml);sdxml.root=sdxml.root;const sd=SimDataResource.fromXml(sdxml.content);const orig=JSON.parse(fs.readFileSync(path.join(REF,`${template}.SimData.key.json`)));entries.push({key:{type:0x545ac67a,group:orig.group,instance:BigInt(r.root.id)},value:sd});fs.writeFileSync(path.join(OUT,'xml',`${k}.SimData.xml`),sd.toXmlDocument().toXml());}
 return r.root.id;
}
function prop(o,n){return o.children.find(x=>x.attributes?.name===n);}
function sval(o,n,v){const p=prop(o,n);if(!p)throw Error(`No SimData property ${n}`);p.innerValue=String(v);}
function slist(o,n,values){const p=prop(o,n);p.children=values.map(v=>node(`<T type="TableSetReference">${v}</T>`));}
// Career test with user-level bounds, shared by availability, chance cards, and social unlocks.
function ct(branch,min=1,max=10,negate=false){const track=branch&&branch!=='any';const typ=track?'career_track':'career_reference';const val=(track?T('career_track',id('track_'+branch)):V('career','specific_career',T('specific_career',id('career'))))+V('user_level','enabled',U('enabled',T('lower_bound',min)+T('upper_bound',max)));return V(null,'career_test',U('career_test',T('negate',negate?'True':'False')+V('test_type',typ,U(typ,val))));}
function statOp(stat,amount){return V(null,'statistic_change',U('statistic_change',T('advertise','False')+T('amount',amount)+T('stat',stat)));}
function skillOp(skill,effect='SmallPeriodic'){return V(null,'dynamic_skill',U('dynamic_skill',U('skill_loot_data_override',en('effectiveness',effect)+T('stat',D.skills[skill]))));}
function buffOp(key){return V(null,'buff',U('buff',U('buff',T('buff_type',id('buff_'+key)))));}
function loot(k,ops){return add(fresh(k,'LootActions','action','interactions.utils.loot',L('loot_actions',ops)));}
function endBuff(key){return buffOp(key);}
const moodIds={Confident:14634,Inspired:14641,Tense:14645,Uncomfortable:14646,Happy:14640,Focused:14639};
const moodTemplate={Confident:76839,Inspired:76818,Tense:76770,Uncomfortable:12731,Happy:76774,Focused:100970};
const icon='2f7d0004:00000000:9d4fa16db95c0ae5';
const image='2f7d0004:00000000:6665077284098fa2';
const highIcon='2f7d0004:00000000:54bc338adb3ef1bf';

// Independent performance statistic; never alters an EA career's progress.
add(clone(24170,'performance'),24170);
for(const b of D.buffs){
 const r=clone(100970,'buff_'+b.key);const n=S('buff_'+b.key,b.name),desc=S('buff_'+b.key+'_desc',b.description);
 replace(r.root,'buff_name',n);replace(r.root,'buff_description',desc);replace(r.root,'mood_type',moodIds[b.mood]);replace(r.root,'mood_weight',b.strength);
 const duration=r.root.findChild('_temporary_commodity_info').child;set(duration,'categories',L('categories',''));replace(duration,'max_duration',b.minutes);
 // Vanilla emotion icons from installed base-game buff tuning.
 let source;try{source=read(moodTemplate[b.mood]).root.findChild('icon');}catch{}const bi=source?source.innerValue:read(100970).root.findChild('icon').innerValue;replace(r.root,'icon',bi);
 add(r,100970,o=>{sval(o,'buff_name',n);sval(o,'buff_description',desc);sval(o,'mood_type',moodIds[b.mood]);sval(o,'mood_weight',b.strength);sval(o,'icon',String(bi).replace('2f7d0004:','00B2D882:').replaceAll(':','-'));});
 loot('loot_buff_'+b.key,buffOp(b.key));
}

// Daily task counters, each with its own completion state and no decay while off duty.
for(const [key,task] of Object.entries(D.tasks)){
 const r=clone(76227,'taskstat_'+key);replace(r.root,'max_value_tuning',60);set(r.root,'states',L('states',U(null,'')+U(null,T('value',60)+list('loot_list_on_enter_increasing',[id('loot_buff_plan')]))));
 add(r,76227,o=>{sval(o,'max_value_tuning',60);const states=prop(o,'states');sval(states.children[1],'value',60);});
}
loot('reset_tasks',Object.keys(D.tasks).map(k=>V(null,'statistics',V('statistics','statistic_set',U('statistic_set',T('advertise','False')+T('value',0)+T('stat',id('taskstat_'+k)))))).join(''));

// Social mixers use EA's existing conversation animations and relationship outcomes.
for(const s of D.socials){
 const r=clone(26915,'social_'+s.key);replace(r.root,'display_name',S('social_'+s.key,s.name));replace(r.root,'allow_autonomous','False');set(r.root,'display_name_overrides',null);
 set(r.root,'test_globals',L('test_globals',ct(s.branch,s.level)+V(null,'sim_info',U('sim_info',en('who','TargetSim')+V('ages','specified',L('specified',['CHILD','TEEN','YOUNGADULT','ADULT','ELDER'].map(x=>en(null,x)).join('')))))));
 set(r.root,'tests',L('tests',''));
 // Deterministic friendly story animation; ordinary friendship benefit and a short thematic moodlet.
 const originalOutcome=read(26915).root.findChild('outcome').child.findChild('fallback_outcomes').child.findChild('outcome');
 const anim=originalOutcome.findChild('animation_ref').toXml();
 set(r.root,'outcome',V('outcome','single',U('single',U('actions',anim+list('loot_list',[11036,24123,id('loot_buff_'+s.buff)])))));
 set(r.root,'basic_extras',L('basic_extras',''));add(r);
}
const socialBuff=fresh('social_access','Buff','buff','buffs.buff',T('visible','False')+L('actor_mixers',U(null,T('key',13998)+list('value',D.socials.map(s=>id('social_'+s.key))))));
add(socialBuff);
loot('join_socials',V(null,'buff',U('buff',U('buff',T('buff_type',id('social_access'))))));
loot('quit_socials',V(null,'buff_removal',U('buff_removal',list('buffs_to_remove',[id('social_access')]))));

// Computer, mirror, and jogging tasks retain vanilla routing and animation content.
const inject=[];
for(const [key,task] of Object.entries(D.tasks)){
 const r=clone(task.base,'task_'+key);replace(r.root,'display_name',S('task_'+key,task.name));replace(r.root,'allow_autonomous','False');
 for(const field of ['display_name_overrides','_static_commodities','mood_list','test_autonomous','joinable','basic_focus'])set(r.root,field,null);
 set(r.root,'tests',L('tests',''));
 const globals=r.root.findChild('test_globals');if(globals)globals.addChildren(node(ct(null)));else set(r.root,'test_globals',L('test_globals',ct(null)));
 if(task.base!==40145){set(r.root,'skill_loot_data',U('skill_loot_data',T('stat',D.skills[task.skill])));}
 const content=r.root.findChild('basic_content').child;
 const operations=statOp(id('taskstat_'+key),1)+skillOp(task.skill)+(key==='fitness'?statOp(16657,-.4)+statOp(10020,-1):statOp(16655,.15));
 set(content,'periodic_stat_change',V('periodic_stat_change','enabled',U('enabled',L('operations',operations))));
 if(task.base!==40145){set(content,'conditional_actions',L('conditional_actions',V(null,'literal',U('literal',L('conditions',V(null,'time_based',U('time_based',T('min_time',60)+T('max_time',60))))+en('interaction_action','EXIT_NATURALLY')))));replace(content,'start_autonomous_inertial','False');}
 const extras=r.root.findChild('basic_extras');if(extras)extras.children=extras.children.filter(x=>['state_change','outfit_change'].includes(x.type));
 set(r.root,'outcome',V('outcome','single',U('single',U('actions',list('loot_list',[])))));
 add(r);inject.push({base:task.base,add:id('task_'+key)});
}

// Career tones are local copies so renaming or balancing never affects other professions.
const tones=[
 ['normal','Work Normally',75577,1,null,null,'A steady day of safe flying and routine duties.'],
 ['hard','Work Hard',76717,1.5,null,'rough','Improve performance faster, with the usual extra work stress.'],
 ['easy','Take It Easy',76759,0,null,'delivered','Ease off and recover some fun; career performance does not advance.'],
 ['crew','Socialize With Crew',76762,.5,'Charisma','born','Build Charisma and satisfy Social need, with slower career progress.'],
 ['plan','Review Flight Plan',76744,.75,'Logic','plan','Build Logic while maintaining some career progress.'],
 ['procedures','Study Procedures',76744,.5,'Handiness','plan','Build Handiness through systems study, with slower career progress.'],
 ['impress','Impress the Captain',76717,1.25,'Charisma','smooth','Contribute to the briefing, building Charisma and career performance.'],
 ['service','Practice Passenger Service',76744,.75,'Charisma','smooth','Build Charisma by practicing clear passenger communication.'],
 ['cargo','Double-Check Cargo',76744,.75,'Handiness','delivered','Build Handiness through loading and systems checks.']
];
for(const [key,title,base,mult,skill,buff,desc] of tones){
 const r=clone(base,'tone_'+key,['_available_when_instanced','_disabled_when_running','_exit_conditions','_tests','icon_data']);
 replace(r.root,'_display_name',S('tone_'+key,title));replace(r.root,'pie_menu_tooltip',S('tone_'+key+'_desc',desc));replace(r.root,'performance_multiplier',mult);
 const iconData=r.root.findChild('icon_data');if(iconData)replace(iconData.child,'tooltip',S('tone_'+key,title));
 let ops=skill?skillOp(skill,'TonePeriodic'):'';if(key==='hard'||key==='impress')ops+=statOp(16655,-.15);if(key==='easy')ops+=statOp(16655,.4);if(key==='crew')ops+=statOp(16654,.6);
 set(r.root,'_periodic_stat_changes',U('_periodic_stat_changes',L('operations',ops)));
 if(buff)set(r.root,'dominant_tone_loot_actions',list('dominant_tone_loot_actions',[id('loot_buff_'+buff)]));add(r);
}

// Promotion objectives: requirements shown for the CURRENT level, checked before advancing.
const objectives=new Map();
for(const level of D.levels)for(const [skill,n] of Object.entries(level.requirements)){
 const key=`objective_${skill}_${n}`;if(objectives.has(key))continue;
 const r=clone(26463,key,['display_text','objective_completion_type','objective_test','relative_to_unlock_moment','resettable','tooltip']);
 const text=S(key,`Reach Level ${n} ${skill}`),tip=S(key+'_tip',`Build the ${skill} skill to level ${n} to qualify for promotion.`);
 replace(r.root,'display_text',text);replace(r.root,'tooltip',tip);
 set(r.root,'objective_test',V('objective_test','statistic',U('statistic',T('stat',D.skills[skill])+V('threshold','value_threshold',U('value_threshold',en('comparison','GREATER_OR_EQUAL')+T('value',n))))));
 add(r,26463,o=>{sval(o,'display_text',text);sval(o,'tooltip',tip);});objectives.set(key,id(key));
}

// Rewards use money and existing Base Game objects; their original catalog names remain intact.
const objectRewards={shared_3:46377,shared_5:48147,commercial_8:72400,cargo_8:72400,commercial_10:46377,cargo_10:46377};
function reward(key,money,obj){const body=T('icon','2f7d0004:00000000:a6ed756af9cb04a1')+T('name',S('reward_title','Promotion Rewards'))+enabled('reward_description',S('reward_title','Promotion Rewards'))+L('rewards',V(null,'specific_reward',V('specific_reward','money',U('money',V('money','literal',U('literal',T('value',money))))))+(obj?V(null,'specific_reward',V('specific_reward','object_definition',U('object_definition',T('definition',obj))))+V(null,'specific_reward',V('specific_reward','build_buy_object',U('build_buy_object',T('object_definition',obj)))):''));const r=fresh(key,'SimReward','reward','rewards.reward',body);add(r,106681,o=>{sval(o,'name',S('reward_title','Promotion Rewards'));const desc=prop(o,'reward_description');if(desc?.child)desc.child.innerValue=S('reward_title','Promotion Rewards');});}
reward('overmax_reward',1000);
const dayNames=['0 SUNDAY','1 MONDAY','2 TUESDAY','3 WEDNESDAY','4 THURSDAY','5 FRIDAY','6 SATURDAY'];
for(const level of D.levels){
 const {key}=level,goalIds=Object.entries(level.requirements).map(([skill,n])=>id(`objective_${skill}_${n}`));
 add(fresh('aspiration_'+key,'AspirationCareer','aspiration','aspirations.aspiration_tuning',list('objectives',goalIds)),106633,o=>slist(o,'objectives',goalIds));
 if(level.bonus)reward('reward_'+key,level.bonus,objectRewards[key]);
 const r=clone(12859,'level_'+key,['promotion_audio_sting','screen_slam']);
 for(const [n,v] of Object.entries({aspiration:id('aspiration_'+key),ideal_mood:14639,performance_stat:id('performance'),pto_per_day:level.pto,title:S('title_'+key,level.title),title_description:S('desc_'+key,level.description)}))replace(r.root,n,v);
 set(r.root,'pay_type',V('pay_type','simoleons_per_hour',T('simoleons_per_hour',level.pay)));
 const basePerf=[0,60,50,40,30,20,15,10,8,7,6][level.level];
 const taskName=D.tasks[level.task].name;
 const thresholded=[0,1,15,30,45,60].map((n,i)=>U(null,T('text',S(`progress_${level.task}_${n}`,taskName+': '+['Not Started','Just Started','25% Done','50% Done','75% Done','Complete'][i]))+T('threshold',n))).join('');
 const metrics=T('base_performance',basePerf)+T('missed_work_penalty',15)+T('performance_per_completed_goal',0)+L('mood_metrics','')+L('statistic_metrics',U(null,L('performance_curve',U(null,'')+U(null,T('x',60)+T('y',20)))+T('statistic',id('taskstat_'+level.task))+V('tooltip_text','enabled',U('enabled',T('general_description',S('daily_'+level.task,`${taskName} for 60 Sim minutes before work. ${D.tasks[level.task].description}`))+L('thresholded_descriptions',thresholded)))))+L('tested_metrics','');
 set(r.root,'performance_metrics',U('performance_metrics',metrics));
 if(level.bonus)replace(r.root,'promotion_reward',id('reward_'+key));
 set(r.root,'loot_on_join',list('loot_on_join',[id('join_socials')]));set(r.root,'loot_on_quit',list('loot_on_quit',[id('quit_socials'),id('reset_tasks')]));set(r.root,'end_of_day_loot',list('end_of_day_loot',[id('reset_tasks')]));
 const outfit=level.level<=2?159411:level.level<=5?159412:level.level<=7?(level.branch==='cargo'?159412:159424):159423;
 set(r.root,'work_outfit',U('work_outfit',enabled('outfit_generator',outfit)));
 const schedule=U('work_schedule',L('schedule_entries',U(null,U('days_available',dayNames.map((n,i)=>T(n,level.days.includes(i)?'True':'False')).join(''))+T('duration',level.hours)+U('start_time',T('hour',level.start)+T('minute',0)))));
 set(r.root,'work_schedule',schedule);set(r.root,'wakeup_time',U('wakeup_time',T('hour',(level.start+22)%24)+T('minute',0)));
 const selected=['normal','hard','easy','crew','plan','procedures',...(level.level<8?['impress']:[]),...(level.branch==='commercial'?['service']:[]),...(level.branch==='cargo'?['cargo']:[])];
 set(r.root,'tones',V('tones','enabled',U('enabled',L('default_action_list',U(null,T('default_action',id('tone_normal'))))+T('leave_work_early',100837)+list('optional_actions',selected.map(k=>id('tone_'+k))))));
 add(r,12859,o=>{for(const n of ['aspiration','ideal_mood','performance_stat','pto_per_day','title','title_description'])sval(o,n,r.root.findChild(n).innerValue);prop(o,'pay_type').child.innerValue=String(level.pay);const sched=prop(prop(o,'work_schedule'),'schedule_entries').child;sval(sched,'duration',level.hours);sval(prop(sched,'start_time'),'hour',level.start);dayNames.forEach((n,i)=>sval(prop(sched,'days_available'),n,level.days.includes(i)?1:0));});
}
for(const branch of ['shared','commercial','cargo']){
 const r=clone(12897,'track_'+branch,['active_assignment_amount','busy_time_situation_picker_tooltip','icon','icon_high_res','image','show_now_hiring_string']);
 const title=branch==='shared'?'Pilot':branch==='commercial'?'Commercial Aviation':'Cargo Aviation';
 const desc=branch==='shared'?D.description:branch==='commercial'?'Carry passengers from regional departures to international arrivals. Build Charisma, lead the crew, and become the Crown of the Skies.':'Move the world while it sleeps. Build Handiness, master overnight logistics, and rise to Global Freight Commander.';
 const levels=D.levels.filter(x=>x.branch===branch).map(x=>id('level_'+x.key));const branches=branch==='shared'?[id('track_commercial'),id('track_cargo')]:[];
 set(r.root,'branches',list('branches',branches));set(r.root,'career_levels',list('career_levels',levels));replace(r.root,'career_name',S('track_'+branch,title));replace(r.root,'career_name_gender_neutral',S('track_'+branch,title));replace(r.root,'career_description',S('track_desc_'+branch,desc));
 if(branch!=='shared')set(r.root,'overmax',V('overmax','enabled',U('enabled',T('reward',id('overmax_reward'))+T('salary_increase',10))));
 add(r,12897,o=>{slist(o,'branches',branches);slist(o,'career_levels',levels);for(const n of ['career_name','career_name_gender_neutral','career_description'])sval(o,n,r.root.findChild(n).innerValue);});
}

// Chance cards: the native adventure dialog, with native result notifications and loots.
for(const card of cards){
 const actions=card.choices.map((choice,ci)=>U(null,L('action_results',choice.outcomes.map((o,oi)=>{
  const k=`card_${card.key}_${ci}_${oi}`;
  let ops=V(null,'statistics',statOp(id('performance'),o.performance));if(o.buff)ops+=buffOp(o.buff);
  if(o.money)ops+=V(null,'money_loot',U('money_loot',V('amount','literal',U('literal',T('value',o.money)))));
  loot('loot_'+k,ops);
  const resultText=o.text+`\n\nPerformance ${o.performance>=0?'+':''}${o.performance}`+(o.money?` | §${o.money}`:'');
  const notify=fresh('notify_'+k,'Notification','snippet','snippets',U('value',single('text',S(k+'_text',resultText))+enabled('title',S('card_'+card.key+'_title',card.title))+V('icon','enabled',V('enabled','resource_key',U('resource_key',T('key',icon))))));add(notify);
  return U(null,list('loot_actions',[id('loot_'+k)])+V('notification','enabled',V('enabled','reference',T('reference',id('notify_'+k)))));
 }).join(''))+single('display_text',S(`card_${card.key}_${ci}_choice`,choice.label)))).join('');
 add(fresh('card_'+card.key,'AdventureMoment','snippet','snippets',U('value',L('_finish_actions',actions)+V('_visibility','show_dialog',U('show_dialog',single('text',S('card_'+card.key+'_prompt',card.text))+enabled('title',S('card_'+card.key+'_title',card.title)))))));
}
const adventure=V(null,'adventure',U('adventure',L('_adventure_moments',cards.map((c,i)=>U(null,en('key','Career_ChanceCard_'+String(i+1).padStart(2,'0'))+U('value',V('adventure_moment','reference',T('reference',id('card_'+c.key)))))).join(''))+L('_initial_moments',cards.map((c,i)=>U(null,en('adventure_moment_key','Career_ChanceCard_'+String(i+1).padStart(2,'0'))+U('weight',T('base_value',1)+L('multipliers',U(null,T('multiplier',0)+L('tests',L(null,ct(c.branch,c.min,c.max,true)))))))).join(''))+T('_resumable','False')+U('_trigger_interval',T('lower_bound',1)+T('upper_bound',1))+U('success_chance',T('base_chance',35))+V('timing','at_beginning',U('at_beginning',enabled('offset_time',90)))));
const work=clone(13449,'work');
// Preserve the game's routing, career cancellation, and outfit-change mechanics.
replace(work.root,'display_name',S('work','Fly Scheduled Duty'));set(work.root,'basic_extras',L('basic_extras',adventure));
const baseContent=work.root.findChild('basic_content').child;
set(baseContent,'periodic_stat_change',null);
set(baseContent,'content',V('content','staging_content',U('staging_content',U('content_set',list('affordance_links',[23936,36034,23930,36035,26990,35728,36036,36037,36038,36039,36040,36041,36042])))));
const workOutcome=read(13449).root.findChild('outcome').child.findChild('fallback_outcomes').child.findChild('outcome');
// Keep only the standard base-game work completion loots, excluding career-specific benefits.
set(work.root,'outcome',V('outcome','single',U('single',U('actions',list('loot_list',[23925,27270,27252,28740,28742,27421,28741,27439,27271,27272])))));
set(work.root,'tests',L('tests',L(null,ct(null))));add(work);

const career=clone(12893,'career',['career_availablity_tests','career_category','career_messages','career_rabbit_hole','days_to_level_loss','demotion_buff','fired_buff','go_home_to_work_affordance','initial_delay','promotion_buff','quittable_data']);
replace(career.root,'career_affordance',id('work'));replace(career.root,'start_track',id('track_shared'));replace(career.root,'initial_pto',3);
set(career.root,'career_location',V('career_location','company',U('company',list('company_names',[S('company',D.company)]))));
set(career.root,'start_level_modifiers',U('start_level_modifiers',L('modifiers','')));
set(career.root,'early_promotion_chance',U('early_promotion_chance',T('base_value',0)));set(career.root,'early_promotion_modifiers',U('early_promotion_modifiers',T('base_value',0)));
add(career,12893,o=>sval(o,'start_track',id('track_shared')));

// All supported language slots deliberately use English; no missing localization keys.
const stbl=new StringTableResource([...strings].map(([key,value])=>({key,value})));
for(let locale=0;locale<=21;locale++)entries.push({key:{type:0x220557da,group:0,instance:(BigInt(locale)<<56n)|B.stringTableInstance},value:stbl.clone()});
const pkg=new Package(entries);fs.writeFileSync(path.join(OUT,B.fileBase+'.package'),pkg.getBuffer());
const pkgVersion=require('../package.json').version;
fs.writeFileSync(path.join(OUT,'manifest.json'),JSON.stringify({name:B.name,author:B.author,careerName:D.title,version:pkgVersion,status:'test-candidate',gameVersion:process.env.SIMS4_VERSION||'1.130.87.1020',ids,resources:manifest,strings:[...strings].map(([key,text])=>({key,text})),inject,objectRewards},null,2));
const script=fs.readFileSync(path.join(ROOT,'source/pilot_injector.py'),'utf8').replace('__INJECTIONS__',JSON.stringify(inject.map(x=>[x.base,x.add])).replaceAll('"',''));
fs.writeFileSync(path.join(OUT,B.scriptModule+'.py'),script);
const py=process.env.PYTHON37||path.join(ROOT,'tools/python37/python.exe');
cp.execFileSync(py,[path.join(__dirname,'package-script.py'),OUT],{stdio:'inherit'});
console.log(`Built ${entries.length} resources, ${strings.size} strings, ${D.levels.length} levels, ${cards.length} chance cards.`);
