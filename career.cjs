// Player-facing design is the single source for tuning and the career guide.
const levels=[
 ['shared',1,'Aviation Enthusiast',24,[1,2,3,4,5],8,6,0,.20,'procedures',{Logic:2},'The sky is calling. Unfortunately, so is the supervisor asking who laminated the lunch menu instead of the checklist. Every great pilot starts somewhere.'],
 ['shared',2,'Ground Operations Assistant',32,[1,2,3,4,5],7,7,250,.20,'weather',{Logic:3,Fitness:2},'Keep the departure board moving and the luggage going to the same destination as its owner. A clipboard is surprisingly powerful when held with confidence.'],
 ['shared',3,'Flight School Student',45,[1,2,3,4,5],8,7,450,.20,'navigation',{Logic:4,Fitness:3,Handiness:2},'Today: navigation, checklists, and remembering that the instructor is not a passenger who can be distracted with pretzels. The first solo flight is getting closer.'],
 ['shared',4,'Newly Winged Pilot',65,[1,2,4,5],6,8,750,.25,'emergency',{Logic:5,Fitness:4,Handiness:3},'The licence is official. The celebratory fridge magnet is optional. Short flights build experience, steady nerves, and a healthy respect for weather reports.'],
 ['shared',5,'Right-Seat Rising Star',95,[1,2,4,5],6,8,1100,.25,'fitness',{Logic:6,Fitness:5,Charisma:3,Handiness:3},'The captain handles command; the first officer handles everything the captain asks twice. One more promotion opens a choice: happy passengers or beautifully labelled freight.'],
 ['commercial',6,'Airline First Officer',130,[1,2,4,5],7,8,1600,.30,'announcements',{Logic:7,Fitness:5,Charisma:4},'Welcome aboard! Help fly regional services, support the cabin crew, and discover how many ways a passenger can misunderstand the word boarding.'],
 ['commercial',7,'Senior First Officer',175,[1,3,5,6],6,8,2200,.30,'weather',{Logic:8,Fitness:6,Charisma:5},'Bigger aircraft. Busier routes. The same tiny cup of coffee. Junior crew now look to this Sim for calm answers and convincing estimates of arrival time.'],
 ['commercial',8,'Airline Captain',240,[2,4,6],8,9,3000,.40,'emergency',{Logic:9,Fitness:6,Charisma:7},'The left seat comes with authority, responsibility, and a remarkable number of forms. Make sound decisions, lead the crew, and let the passengers applaud the landing.'],
 ['commercial',9,'International Captain',320,[1,4,6],9,9,4200,.40,'navigation',{Logic:10,Fitness:7,Charisma:8},'Cross oceans, manage long-haul crews, and learn which hotel curtains can defeat the afternoon sun. Home is where the flight bag lands.'],
 ['commercial',10,'Crown of the Skies',425,[2,5],10,9,6500,.50,'announcements',{},'The airline asks for this captain by name. Passengers occasionally do, too. A career built on judgement and smooth landings has reached cruising altitude.'],
 ['cargo',6,'Freight First Officer',135,[1,2,4,5],20,8,1600,.30,'manifest',{Logic:7,Fitness:5,Handiness:4},'The passengers are boxes, and none has asked for a window seat. Work with dispatch to move freight through the night, one carefully checked manifest at a time.'],
 ['cargo',7,'Night Freight Pilot',180,[1,3,5,6],21,8,2200,.30,'weather',{Logic:8,Fitness:6,Handiness:5},'A midnight departure is just another morning meeting. Keep urgent shipments moving while the rest of the neighbourhood debates whether to go back to bed.'],
 ['cargo',8,'Heavy Freight Captain',245,[2,4,6],20,9,3000,.40,'manifest',{Logic:9,Fitness:6,Handiness:7},'Command a heavy freighter carrying everything from spare parts to an inexplicably urgent shipment of garden gnomes. Weight and balance are now a personal philosophy.'],
 ['cargo',9,'Intercontinental Cargo Captain',330,[1,4,6],19,9,4200,.40,'emergency',{Logic:10,Fitness:7,Handiness:8},'Long routes connect warehouses across the globe. A successful delivery depends on careful planning, a capable crew, and knowing when a delay is the right decision.'],
 ['cargo',10,'Global Freight Commander',435,[2,5],20,9,6500,.50,'manifest',{},'If it absolutely has to arrive, dispatch calls this captain. Quiet competence, heavy aircraft, and a legendary ability to locate the one missing signature.']
].map(([branch,level,title,pay,days,start,hours,bonus,pto,task,requirements,description])=>({key:`${branch}_${level}`,branch,level,title,pay,days,start,hours,bonus,pto,task,requirements,description}));
const tasks={
 procedures:{name:'Study Flight Procedures',skill:'Logic',object:'Computer',base:13187,description:'Review the checklist before the checklist starts reviewing you.'},
 weather:{name:'Review Weather Reports',skill:'Logic',object:'Computer',base:13187,description:'Study forecasts and alternate airports. The clouds have declined to make an appointment.'},
 navigation:{name:'Study Navigation Charts',skill:'Logic',object:'Computer',base:13187,description:'Plan the route and check the alternates. Follow the chart, not the suspiciously scenic shortcut.'},
 emergency:{name:'Practice Emergency Procedures',skill:'Handiness',object:'Computer',base:13187,description:'Rehearse system checks and emergency checklists using the operations computer.'},
 fitness:{name:'Maintain Pilot Fitness',skill:'Fitness',object:'Sim (jogging)',base:40145,description:'Complete a preparation jog. Carrying the flight bag is not the entire exercise programme.'},
 manifest:{name:'Review Cargo Manifests',skill:'Handiness',object:'Computer',base:13187,description:'Check loading, restraint, and handling notes. The box marked THIS WAY UP would appreciate it.'},
 announcements:{name:'Practice Passenger Announcements',skill:'Charisma',object:'Mirror',base:13635,description:'Rehearse calm, clear announcements. The mirror has already put its seat upright.'}
};
const buffs=[
 ['smooth','Smooth Landing','Confident',1,240,'A gentle touchdown, a calm cabin, and only one overly enthusiastic round of applause.'],
 ['born','Born to Fly','Inspired',1,240,'For a moment, all those early mornings and careful checklists feel worth it.'],
 ['rough','Rough Flight','Tense',1,180,'The flight is over. The shoulders have yet to receive the announcement.'],
 ['jetlag','Jet Lagged','Uncomfortable',1,180,'The clock says one thing. Every fibre of this Sim says nap.'],
 ['captain','Captain of the Skies','Confident',2,240,'Steady judgement. Capable crew. An excellent day to be in command.'],
 ['delivered','Cargo Delivered','Happy',1,240,'Every crate accounted for. Every signature collected. Beautiful.'],
 ['passengers','Passenger Problems','Tense',1,180,'Apparently a delay is a personal insult, and this Sim has been appointed to receive the feedback.'],
 ['plan','Perfect Flight Plan','Focused',1,240,'Fuel, weather, alternates, and the tiny detail everybody else missed. Ready for departure.']
].map(([key,name,mood,strength,minutes,description])=>({key,name,mood,strength,minutes,description}));
const socials=[
 ['story','Tell Aviation Story',1,null,'born'],
 ['landing','Brag About Smooth Landing',4,null,'smooth'],
 ['turbulence','Complain About Turbulence',4,null,'rough'],
 ['aircraft','Discuss Aircraft',2,null,'plan'],
 ['passengerstory','Tell Passenger Horror Story',6,'commercial','passengers'],
 ['logistics','Discuss Cargo Logistics',6,'cargo','delivered'],
 ['routes','Discuss Flight Routes',3,null,'plan'],
 ['delay','Complain About Delayed Departure',2,null,'rough'],
 ['tips','Share Flying Tips',8,null,'captain']
].map(([key,name,level,branch,buff])=>({key,name,level,branch,buff}));
module.exports={title:'Pilot',company:'Plumbob Air & Freight',description:'Turn a love of the skies into a career with altitude. Learn the ropes on the ground, earn your wings, then choose between welcoming passengers and delivering the world. Branches: Commercial Aviation and Cargo Aviation.',levels,tasks,buffs,socials,skills:{Logic:16706,Fitness:16659,Charisma:16699,Handiness:16704}};
