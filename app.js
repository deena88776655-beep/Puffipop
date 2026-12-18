"use strict";
const $=s=>document.querySelector(s),main=$("#main");
const puffies=[
 {id:"mimi",name:"Mimi",species:"Strawberry bunny",bio:"Cheerful, kind and full of energy.",color:"#fbe1ed",rarity:"Starter",price:0,pos:"0% 0%",oldpos:"1% 26%"},
 {id:"moochi",name:"Moochi",species:"Sweet cow",bio:"Playful, friendly and a little clumsy.",color:"#ffeddc",rarity:"Common",price:150,pos:"50% 0%",oldpos:"22% 26%"},
 {id:"luna",name:"Luna",species:"Sleepy kitty",bio:"Calm, imaginative and loves the stars.",color:"#ede0fa",rarity:"Uncommon",price:220,pos:"100% 0%",oldpos:"42% 26%"},
 {id:"boba",name:"Boba",species:"Mint frog",bio:"Curious, chill and loves exploring.",color:"#e2f1d0",rarity:"Uncommon",price:250,pos:"0% 100%",oldpos:"61% 26%"},
 {id:"poyo",name:"Poyo",species:"Little penguin",bio:"Gentle, loyal and just a little shy.",color:"#d9e8fb",rarity:"Rare",price:350,pos:"50% 100%",oldpos:"81% 26%"},
 {id:"nori",name:"Nori",species:"Peach dog",bio:"Brave, helpful and always ready to play.",color:"#ffead1",rarity:"Rare",price:400,pos:"100% 100%",oldpos:"100% 26%"}
];
puffies.push(
 {id:"pip",name:"Pip",species:"Buttercup duck",bio:"Collects little sunshine treasures.",color:"#fff0b2",rarity:"Common",asset:"pip"},
 {id:"pom",name:"Pom",species:"Bubblegum axolotl",bio:"A curious friend from the lily ponds.",color:"#ffd8e8",rarity:"Uncommon",asset:"pom"},
 {id:"kiwi",name:"Kiwi",species:"Mint dinosaur",bio:"Loves tiny adventures.",color:"#d4f0d8",rarity:"Rare",asset:"kiwi"},
 {id:"fae",name:"Fae",species:"Apricot fox",bio:"Makes the sweetest little discoveries.",color:"#ffe0c3",rarity:"Epic",asset:"fae"},
 {id:"petal",name:"Petal",species:"Blush bunny",bio:"Always brings a little flower.",color:"#ffdaec",rarity:"Epic",asset:"petal"},
 {id:"wisp",name:"Wisp",species:"Glitter frost seal",bio:"Leaves a trail of magical shimmer.",color:"#d2efff",rarity:"Legendary",asset:"wisp",glitter:true},
 {id:"nova",name:"Nova",species:"Glitter stardust bear",bio:"A little friend from the starry sky.",color:"#e5dcff",rarity:"Mythic",asset:"nova",glitter:true}
);
const games=[
 {id:"berry",name:"Berry Catch",host:"mimi",color:"#d7edc6",pos:"1% 33%",time:25,rule:"Drag Mimi and her basket to catch falling strawberries.",emoji:"🍓"},
 {id:"cake",name:"Cake Stack",host:"moochi",color:"#f7d2e5",pos:"50% 33%",time:0,rule:"Tap to stack the moving cake layers. Line each one up with the layer below!",emoji:"🍰"},
 {id:"cloud",name:"Cloud Jump",host:"luna",color:"#e5dcfc",pos:"99% 33%",time:25,rule:"Bounce across the clouds! Drag left or right to steer and land on the next cloud.",emoji:"☁️"},
 {id:"lily",name:"Lily Hop",host:"boba",color:"#d9efcd",pos:"1% 85%",time:25,rule:"Choose the next lily pad and jump across the sparkling pond. Avoid sinking pads!",emoji:"🪷"},
 {id:"bubble",name:"Bubble Pop",host:"poyo",color:"#d4e7fb",pos:"50% 85%",time:25,rule:"Pop as many bubbles as you can before time runs out.",emoji:"🫧"},
 {id:"dash",name:"Plushie Dash",host:"nori",color:"#ffe5bd",pos:"99% 85%",time:30,rule:"Move left or right, jump over toy blocks, and collect stars. Three lives!",emoji:"🌟"},
 {id:"sudoku",name:"Sweet Sudoku",host:"luna",color:"#eee1fa",time:0,rule:"Fill every row, column and 2×3 box with the numbers 1 to 6.",asset:"book"},
 {id:"merge",name:"Puffie Merge",host:"moochi",color:"#ffe4bd",time:60,rule:"Aim and drop tiny Puffies. Matching Puffies combine into a bigger friend!",asset:"pip"},
 {id:"art",name:"Puffie Art",host:"mimi",color:"#f9d9eb",time:0,rule:"Choose a color and paint the matching numbered squares.",asset:"flower"},
 {id:"picnic",name:"Puffie Picnic",host:"boba",color:"#e1f0ce",time:45,rule:"Flip two picnic cards at a time. Find all six matching pairs before time runs out!",asset:"berry"}
];
const accessories=[
 {id:"roseBow",name:"Rose bow",icon:"🎀",slot:"hat",price:40},
 {id:"starCrown",name:"Star crown",icon:"👑",slot:"hat",price:100},
 {id:"sunHat",name:"Sunny hat",icon:"👒",slot:"hat",price:80},
 {id:"partyHat",name:"Party hat",icon:"🎉",slot:"hat",price:70},
 {id:"pinkGlasses",name:"Round specs",icon:"👓",slot:"face",price:60},
 {id:"sunGlasses",name:"Sunny shades",icon:"🕶️",slot:"face",price:80},
 {id:"headphones",name:"Music ears",icon:"🎧",slot:"hat",price:120},
 {id:"warmScarf",name:"Cozy scarf",icon:"🧣",slot:"neck",price:55},
 {id:"bowTie",name:"Velvet bow",icon:"🎀",slot:"neck",price:65},
 {id:"flower",name:"Blossom clip",icon:"🌸",slot:"side",price:35},
 {id:"hibiscus",name:"Tropical clip",icon:"🌺",slot:"side",price:50},
 {id:"sparkles",name:"Twinkle stars",icon:"✨",slot:"extra",price:90},
 {id:"heart",name:"Little hearts",icon:"💕",slot:"extra",price:75},
 {id:"star",name:"Gold star pin",icon:"⭐",slot:"side",price:60}
];
const decor=[
 {id:"pink",type:"wall",name:"Strawberry walls",color:"#f6d8e9",price:0},
 {id:"lilac",type:"wall",name:"Lavender walls",color:"#e8d9f9",price:60},
 {id:"mint",type:"wall",name:"Mint walls",color:"#d7eed7",price:60},
 {id:"bluewall",type:"wall",name:"Cloud walls",color:"#d6e9fa",price:70},
 {id:"rose",type:"rug",name:"Candy rug",color:"#efacd2",price:0},
 {id:"blue",type:"rug",name:"Cloud rug",color:"#b3d7f0",price:80},
 {id:"butter",type:"rug",name:"Buttercup rug",color:"#f6da93",price:80},
 {id:"mintRug",type:"rug",name:"Mint rug",color:"#acd8b9",price:80}
];
const ART_KEYS=["cloud","lily","berry","star","block","bow","flower","heart","home","arcade","room","shop","garden","basket","crown","glasses","shades","hat","headphones","scarf","party","mug","tree","book","sparkle","pip","pom","kiwi","fae","wisp","nova","petal","dream","picnic","pond","bubble"];
const artPosition=k=>{let i=Math.max(0,ART_KEYS.indexOf(k));return ((i%8)*100/7)+"% "+Math.floor(i/8)*25+"%"};
const icon=k=>'<span class="asset-icon" aria-hidden="true" style="--asset-pos:'+artPosition(k)+'"></span>';
const ICON_MAP={"🎀":"bow","👑":"crown","👒":"hat","🎉":"party","👓":"glasses","🕶️":"shades","🎧":"headphones","🧣":"scarf","🌸":"flower","🌺":"flower","✨":"sparkle","💕":"heart","⭐":"star","🌟":"star","🍓":"berry","🧺":"basket","🌳":"tree","🌷":"flower","🌼":"flower","☁️":"cloud","🪷":"lily","🏠":"home","🧱":"block","🎮":"arcade","🧸":"pip","🛋":"room","🛍":"shop","🥚":"garden","🪴":"flower","📚":"book","🕯️":"mug","🧁":"mug","🍒":"berry","🌈":"sparkle","💾":"book"};
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const cleanName=v=>String(v??"").trim().slice(0,24);
const init=()=>({coins:250,xp:0,owned:["mimi"],selected:"mimi",high:{},decor:["pink","rose"],wall:"pink",rug:"rose",accessories:[],outfits:{},placements:{},eggProgress:0,played:0,achievements:[],eggTrack:"garden",eggProgressBy:{},nicknames:{},playerName:"",artCompleted:[],lang:"en",theme:"light",nameAsked:false,eggInventory:{garden:1},eggSchema:2});
let state=init(),storage=true;
try{const raw=localStorage.getItem("puffipop-v1");if(raw){let saved=JSON.parse(raw);if(saved&&Array.isArray(saved.owned)&&typeof saved.coins==="number"){state={...state,...saved};if(!state.owned.includes(state.selected))state.selected="mimi"}}}catch{storage=false}
let page="home",shopTab="eggs",wardTab="all",wardPuff=state.selected,editId=null,drag=null,hatched=null,run=null,raf=0,toastId=0,spriteReady=false;
const EGGS=[
 {id:"garden",name:"Garden Egg",goal:3,desc:"Buy with earned coins, then finish scored games.",ids:["moochi","pip","luna","wisp"],color:"#ffdfeb",cost:100},
 {id:"dream",name:"Dream Egg",goal:5,desc:"Finish scored games to earn this egg.",ids:["nori","petal","fae","nova"],color:"#e4d7ff"},
 {id:"picnic",name:"Picnic Egg",goal:1,desc:"Find all six pairs in Puffie Picnic.",ids:["pom","kiwi"],color:"#ffedc4",challenge:"picnic"},
 {id:"pond",name:"Pond Egg",goal:1,desc:"Score at least 6 in Lily Hop.",ids:["boba","poyo"],color:"#d2f1eb",challenge:"lily"}
];
state.placements=state.placements||{};state.nicknames=state.nicknames||{};state.eggProgressBy=state.eggProgressBy||{};state.playerName=cleanName(state.playerName);
state.lang=state.lang==="ar"?"ar":"en";state.theme=state.theme==="dark"?"dark":"light";
state.nameAsked=!!(state.nameAsked||state.playerName);
state.eggInventory=state.eggInventory||{garden:1};
if(state.eggProgressBy.garden===undefined)state.eggProgressBy.garden=Math.max(0,Math.min(3,Number(state.eggProgress)||0));
if(state.eggTrack==="starlight")state.eggTrack="dream";
if(!state.glitterCredit && state.eggProgressBy.starlight){state.glitterCredit=Number(state.eggProgressBy.starlight)||0;delete state.eggProgressBy.starlight}
const nextPuff=e=>puffies.find(p=>e.ids.includes(p.id)&&p.id===e.ids.find(id=>!state.owned.includes(id)));
const availableEgg=e=>!!nextPuff(e);
const egg=()=>EGGS.find(e=>e.id===state.eggTrack&&availableEgg(e))||EGGS.find(availableEgg)||EGGS[0];
const eggGoal=e=>nextPuff(e)?.glitter?(e.id==="garden"?9:12):e.goal;
const eggProgress=e=>Math.max(0,Math.min(eggGoal(e),(Number(state.eggProgressBy[e.id])||0)+(nextPuff(e)?.glitter?Math.min(state.glitterCredit||0,eggGoal(e)-1):0)));
const eggOwned=e=>!e.cost||!!state.eggInventory[e.id];
const eggReady=e=>availableEgg(e)&&eggOwned(e)&&eggProgress(e)>=eggGoal(e);
function buyEgg(id){let e=EGGS.find(x=>x.id===id);if(!e||!e.cost||eggOwned(e)||!availableEgg(e))return;if(state.coins<e.cost){toast("Not enough coins yet!");return}state.coins-=e.cost;state.eggInventory[e.id]=1;render();toast("Egg added to your nursery!")}
function progressEggs(id,points){let changed=[];for(let e of EGGS){if(!availableEgg(e)||!eggOwned(e)||eggReady(e))continue;if(e.challenge?(id===e.challenge&&points>=6):points>0){state.eggProgressBy[e.id]=(Number(state.eggProgressBy[e.id])||0)+1;changed.push(e)}}return changed}
const displayName=id=>state.owned.includes(id)&&state.nicknames[id]?esc(state.nicknames[id]):esc((puffies.find(p=>p.id===id)||puffies[0]).name);
const pet=id=>{let p=puffies.find(p=>p.id===id)||puffies[0];return {...p,name:displayName(p.id)}};
const emojiArt=e=>icon(ICON_MAP[e]||"sparkle");
const game=id=>games.find(g=>g.id===id);
const item=id=>accessories.find(a=>a.id===id);
const persist=()=>{try{localStorage.setItem("puffipop-v1",JSON.stringify(state))}catch{storage=false}$("#coins").textContent=state.coins.toLocaleString()};
const toast=t=>{const el=$("#toast");el.textContent=tr(t);el.classList.add("show");clearTimeout(toastId);toastId=setTimeout(()=>el.classList.remove("show"),2200)};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const level=()=>1+Math.floor(state.xp/100);
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
function basePlacement(p,a){
 const heads={mimi:13,moochi:18,luna:24,boba:18,poyo:23,nori:20};
 const eyes={mimi:[56,51],moochi:[51,45],luna:[48,49],boba:[52,32],poyo:[50,43],nori:[45,44]};
 const sizes={roseBow:25,starCrown:28,sunHat:37,partyHat:29,pinkGlasses:35,sunGlasses:36,headphones:48,warmScarf:35,bowTie:26,flower:19,hibiscus:20,sparkles:23,heart:21,star:18};
 let [x,y]=a.slot==="hat"?[50,heads[p.id]||16]:a.slot==="face"?(eyes[p.id]||[50,46]):a.slot==="neck"?[51,68]:a.slot==="side"?[24,28]:[85,29];
 if(a.id==="headphones")y=37;
 return {x,y,scale:1,angle:a.slot==="side"?-16:a.slot==="hat"?-8:0,size:sizes[a.id]||25};
}
function placement(puffId,id){
 let a=item(id),base=basePlacement(pet(puffId),a),custom=state.placements[puffId]?.[id]||{};
 return {...base,x:clamp(Number.isFinite(custom.x)?custom.x:base.x,3,97),y:clamp(Number.isFinite(custom.y)?custom.y:base.y,3,97),scale:clamp(Number.isFinite(custom.scale)?custom.scale:1,.4,2.2),angle:clamp(Number.isFinite(custom.angle)?custom.angle:base.angle,-180,180)};
}
function storePlacement(puffId,id,values){let q=placement(puffId,id);state.placements[puffId]??={};state.placements[puffId][id]={x:clamp(values.x??q.x,3,97),y:clamp(values.y??q.y,3,97),scale:clamp(values.scale??q.scale,.4,2.2),angle:clamp(values.angle??q.angle,-180,180)}}
function posStyle(p){return '--acc-x:'+p.x+'%;--acc-y:'+p.y+'%;--acc-size:'+(p.size*p.scale)+'cqw;--acc-angle:'+p.angle+'deg'}
function sprite(id,showOutfit=true,editor=false){
 let p=pet(id),outfit=showOutfit?(state.outfits[p.id]||{}):{};
 return '<div class="sprite '+(spriteReady?"":"fallback")+(editor?" editable-sprite":"")+(p.asset?" render-pet":"")+(p.glitter?" glitter-pet":"")+'" data-pet="'+p.id+'" role="'+(editor?"group":"img")+'" aria-label="'+p.name+'" style="--pos:'+p.pos+';--oldpos:'+p.oldpos+';--asset-pos:'+artPosition(p.asset)+'"><div class="art"></div>' +Object.values(outfit).map(key=>{
   let a=item(key);if(!a)return "";
   let q=placement(p.id,a.id),style=posStyle(q);
   return editor?'<button type="button" class="acc custom-acc editor-acc'+(editId===a.id?" selected":"")+'" data-edit="'+a.id+'" aria-label="Move '+a.name+'" aria-pressed="'+(editId===a.id)+'" style="'+style+'"><span class="acc-icon">'+emojiArt(a.icon)+'</span><span class="resize-grip" aria-hidden="true">↘</span></button>':'<span class="acc custom-acc" style="'+style+'">'+emojiArt(a.icon)+'</span>'
 }).join("")+'</div>'
}
function equippedIds(){return Object.values(state.outfits[wardPuff]||{}).filter(id=>item(id))}
function ensureEdit(){let ids=equippedIds();if(!ids.includes(editId))editId=ids[0]||null}
function editControls(){
 if(!editId)return '<div class="editor-empty">Equip an accessory below to move, resize and rotate it.</div>';
 let a=item(editId),p=placement(wardPuff,editId);
 return '<div class="edit-picker" aria-label="Select an accessory to adjust">'+equippedIds().map(id=>'<button class="'+(id===editId?"active":"")+'" data-edit-pick="'+id+'">'+emojiArt(item(id).icon)+' '+item(id).name+'</button>').join("")+'</div><div class="editor-controls"><div class="editor-title"><div><strong>'+a.name+'</strong><small>Drag to move · drag corner to resize</small></div><button class="btn ghost small reset-placement" data-reset-placement>Reset</button></div><label class="adjust-row" for="acc-size"><span>Size</span><input id="acc-size" type="range" min="40" max="220" step="1" value="'+Math.round(p.scale*100)+'" data-adjust="scale"><output id="acc-size-value">'+Math.round(p.scale*100)+'%</output></label><label class="adjust-row" for="acc-angle"><span>Rotate</span><input id="acc-angle" type="range" min="-180" max="180" step="1" value="'+Math.round(p.angle)+'" data-adjust="angle"><output id="acc-angle-value">'+Math.round(p.angle)+'°</output></label></div>';
}
function syncEditor(rebuild=false){
 if(page!=="wardrobe")return;
 ensureEdit();document.querySelectorAll(".editor-acc").forEach(el=>{
  let active=el.dataset.edit===editId;el.classList.toggle("selected",active);el.setAttribute("aria-pressed",active);
  let q=placement(wardPuff,el.dataset.edit);
  el.style.setProperty("--acc-x",q.x+"%");el.style.setProperty("--acc-y",q.y+"%");el.style.setProperty("--acc-size",q.size*q.scale+"cqw");el.style.setProperty("--acc-angle",q.angle+"deg")
 });
 let box=$("#editor-adjustments");if(rebuild&&box)box.innerHTML=editControls();
 if(editId){let q=placement(wardPuff,editId);if($("#acc-size"))$("#acc-size").value=Math.round(q.scale*100);if($("#acc-angle"))$("#acc-angle").value=Math.round(q.angle);if($("#acc-size-value"))$("#acc-size-value").textContent=Math.round(q.scale*100)+"%";if($("#acc-angle-value"))$("#acc-angle-value").textContent=Math.round(q.angle)+"°"}
}
function selectEdit(id){if(!equippedIds().includes(id))return;let changed=editId!==id;editId=id;syncEditor(changed)}
function eggCard(compact=false){
 const current=egg(),remaining=puffies.filter(p=>!state.owned.includes(p.id)).length;
 if(!remaining)return '<section class="egg-card complete"><div class="egg-illustration done-egg">♡</div><div class="egg-info"><h2>Collection complete!</h2><p>All '+puffies.length+' Puffies are home.</p></div></section>';
 let progress=eggProgress(current),goal=eggGoal(current),ready=eggReady(current),own=eggOwned(current),next=nextPuff(current);
 const action=!own?'<button class="btn gold small" data-buy-egg="'+current.id+'">Buy · ★ '+current.cost+'</button>':ready?'<button class="btn pink small" data-hatch>Hatch egg</button>':'<button class="btn primary small" data-game="'+(current.challenge||"berry")+'">Play</button>';
 return '<section class="egg-card '+(ready?"ready ":"")+(compact?"compact":"")+'" style="--egg-color:'+current.color+'"><div class="egg-illustration egg-render">'+icon(current.id)+'</div><div class="egg-info"><h2>'+(ready?"Ready to hatch!":current.name)+'</h2><p>'+current.desc+'</p><p class="egg-next">Next friend: <strong>'+next.name+'</strong> · <span>'+next.rarity+'</span></p><div class="egg-progress" aria-label="'+progress+' of '+goal+'">'+Array.from({length:goal},(_,i)=>'<span class="'+(i<progress?"filled":"")+'"></span>').join("")+'</div><div class="egg-bottom"><small>'+progress+'/'+goal+' '+(current.challenge?"challenges":"games")+'</small>'+action+'</div></div></section>'+(!compact?'<div class="egg-choices">'+EGGS.map(e=>'<button class="egg-choice '+(current.id===e.id?"active":"")+'" data-egg="'+e.id+'" '+(!availableEgg(e)?"disabled":"")+'>'+icon(e.id)+'<span><strong>'+e.name+'</strong><small>'+e.desc+' · '+(availableEgg(e)?eggProgress(e)+"/"+eggGoal(e):"Complete")+'</small></span></button>').join("")+'</div>':'');
}
function hatchEgg(){
 const e=egg();if(!eggReady(e))return;
 let next=nextPuff(e);if(!next)return;
 if(next.glitter)state.glitterCredit=0;
 state.eggProgressBy[e.id]=0;if(e.cost)state.eggInventory[e.id]=0;
 state.owned.push(next.id);hatched=next.id;persist();go("hatch");
}
function room(edit=true){let p=pet(state.selected),w=decor.find(d=>d.id===state.wall)||decor[0],r=decor.find(d=>d.id===state.rug)||decor[4];return '<div class="room-scene" style="--wall:'+w.color+';--rug:'+r.color+'"><div class="room-wall"></div><div class="room-floor"></div><div class="window"><i class="cloud"></i><i class="cloud"></i></div><div class="curtain left"></div><div class="curtain right"></div><div class="shelf">🪴 <span>📚</span> 🕯️</div><div class="frame">♡</div><div class="rug"></div><div class="room-puff"><button class="puff-btn" data-react aria-label="Play with '+p.name+'">'+sprite(p.id)+'</button><span class="name-tag">'+p.name+' ♡</span></div>'+(edit?'<button class="room-edit" data-page="wardrobe">🎀 Dress up</button>':"")+'</div><div class="pet-name-row"><strong class="pet-name">'+p.name+'</strong><button class="btn ghost small" data-rename="'+p.id+'">Rename</button></div>'}
function stop(){if(raf)cancelAnimationFrame(raf);raf=0;run=null}
function go(p){stop();page=p;if(p==="wardrobe"){wardPuff=state.selected;editId=null;ensureEdit()}render();window.scrollTo({top:0,behavior:"instant"})}
function render(){applyPreferences();persist();document.querySelectorAll(".nav button").forEach(b=>{const active=b.dataset.page===page||((page==="wardrobe"||page==="hatch")&&b.dataset.page==="collection")||(page==="game"&&b.dataset.page==="arcade");b.classList.toggle("active",active);if(active)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
 if(page==="home"){
 main.innerHTML='<div class="welcome"><div><h1>Hello, '+(state.playerName?'<span class="player-name">'+esc(state.playerName)+'</span>':"Puffie friend")+'!</h1><p class="sub">Tap your Puffie to say hello.</p></div><div class="level-badge">Level '+level()+'</div></div>'+room()+'<div class="xp"><span>Level '+level()+'</span><div class="xp-track"><div style="width:'+state.xp%100+'%"></div></div><span>'+state.xp%100+'/100 XP</span></div><button class="btn primary wide home-play" data-page="arcade">🎮 Play mini-games</button><div class="quickgrid"><button class="quick" data-page="wardrobe"><span class="em">🎀</span><span><strong>Dress up</strong><small>Make a cute outfit</small></span></button><button class="quick green" data-page="collection"><span class="em">🧸</span><span><strong>My Puffies</strong><small>'+state.owned.length+' of '+puffies.length+' collected</small></span></button></div>'+eggCard(true)+'<div class="section-head"><h2>Your favorites</h2><small>Personal bests</small></div><div class="cards">'+[games[0],games[4]].map(gameCard).join("")+'</div>';
 }else if(page==="arcade"){main.innerHTML='<h1>Little Arcade</h1><p class="sub">Play mini-games to earn coins and hatch your next Puffie.</p><div class="cards">'+games.map(gameCard).join("")+'</div>'}
 else if(page==="collection"){main.innerHTML='<h1>My Puffies</h1><p class="sub">'+state.owned.length+' of '+puffies.length+' friends collected</p>'+eggCard()+'<div class="section-head"><h2>Collection</h2><small>Every egg brings a new friend</small></div><div class="cards">'+puffies.map(puffCard).join("")+'</div><button class="btn primary wide" style="margin-top:17px" data-page="wardrobe">🎀 Open wardrobe</button>'}
 else if(page==="hatch"){let p=pet(hatched);main.innerHTML='<div class="hatch-screen card"><h1>A new Puffie!</h1><div class="hatch-art"><div class="hatch-shell egg-illustration" aria-hidden="true"><i></i><span>♡</span></div>'+sprite(p.id)+'</div><h2>'+p.name+' ♡</h2><p class="sub">'+p.species+'</p><p class="hatch-bio">'+p.bio+'</p><button class="btn primary wide" data-meet="'+p.id+'">Choose '+p.name+'</button><button class="btn ghost wide" data-page="collection">Back to collection</button></div>'}
 else if(page==="room"){main.innerHTML='<h1>My little room</h1><p class="sub">Choose colors and customize your cozy space.</p>'+room()+'<div class="section-head"><h2>Wallpaper</h2></div>'+decor.filter(d=>d.type==="wall").map(decorRow).join("")+'<div class="section-head"><h2>Rugs</h2></div>'+decor.filter(d=>d.type==="rug").map(decorRow).join("")}
 else if(page==="wardrobe"){ensureEdit();let current=pet(wardPuff),outfit=state.outfits[current.id]||{};let options=accessories.filter(a=>wardTab==="all"||a.slot===wardTab);main.innerHTML='<div class="game-top"><h1>Dress up</h1><button class="btn ghost small" data-page="collection">Done ✓</button></div><div class="wardrobe-preview editor-preview">'+sprite(current.id,true,true)+'<span class="name-tag">'+current.name+' ♡</span><button class="btn ghost small" data-rename="'+current.id+'">Rename</button></div><div id="editor-adjustments">'+editControls()+'</div><div class="puff-picker" aria-label="Choose Puffie">'+puffies.filter(p=>state.owned.includes(p.id)).map(p=>'<button class="'+(p.id===wardPuff?"active":"")+'" data-wardpuff="'+p.id+'">'+displayName(p.id)+'</button>').join("")+'</div><div class="section-head"><h2>Accessories</h2><small>'+state.accessories.length+' owned</small></div><div class="segmented">'+[["all","All"],["hat","Head"],["face","Face"],["neck","Neck"],["side","Pins"],["extra","Effects"]].map(([id,label])=>'<button class="'+(wardTab===id?"active":"")+'" data-wardtab="'+id+'">'+label+'</button>').join("")+'</div><div class="item-grid">'+options.map(a=>accessoryCard(a,true,outfit)).join("")+'</div><button class="btn ghost wide" data-clear-outfit style="margin-top:16px" '+(!Object.keys(outfit).length?"disabled":"")+'>Remove all accessories</button>'}
 else if(page==="shop"){main.innerHTML='<h1>Puffie Shop</h1><p class="sub">Spend earned coins on eggs, accessories and decor. Complete challenges to meet new Puffies.</p><div class="segmented">'+[["eggs","Eggs"],["accessories","Accessories"],["decor","Room decor"]].map(([id,label])=>'<button class="'+(shopTab===id?"active":"")+'" data-shop="'+id+'">'+label+'</button>').join("")+'</div>'+(shopTab==="eggs"?eggCard()+'<p class="egg-note">Each egg has a guaranteed next friend. No duplicates or real-money purchases.</p>':shopTab==="accessories"?'<div class="item-grid">'+accessories.map(a=>accessoryCard(a,false,{})).join("")+'</div>':decor.map(decorRow).join(""))}
 else if(page==="settings"){main.innerHTML='<h1>Settings</h1><p class="sub">Puffipop · Version 1.5.0 public beta</p><div class="card listrow"><div class="rowtext"><h3>'+(state.playerName?'<span class="player-name">'+esc(state.playerName)+'</span>':"Your player profile")+'</h3><p>Local nickname · saved on this device</p></div><button class="btn small pink" data-player-name>'+(state.playerName?"Edit":"Set name")+'</button></div>'+preferenceCards()+'<button class="btn pink wide" style="margin:4px 0 10px" data-whats-new>✿ What’s new?</button><div class="listrow card"><div class="rowtext"><h3>Saved progress</h3><p>'+ (storage?"Progress stays on this browser and device.":"Progress is available during this session only.")+'</p></div>💾</div><div class="listrow card"><div class="rowtext"><h3>Games played</h3><p>'+state.played+' games</p></div>🎮</div><div class="listrow card"><div class="rowtext"><h3>Closet</h3><p>'+state.accessories.length+' accessories collected</p></div>🎀</div><div class="card install-info"><strong>Add Puffipop to iPhone</strong><p style="margin-top:7px">Open Puffipop in Safari, tap Share, then choose Add to Home Screen. Your progress is device-local, not synced to an account.</p></div><button class="btn primary wide" style="margin-top:15px" data-page="home">Back home</button>'}
 if(page==="settings")main.insertAdjacentHTML("beforeend",'<footer class="developer-credit" dir="ltr">deveᥣ᥆ρed ᑲy deeᥒᥲ h.</footer>');
 replaceIcons(main);localize(main);
}
function replaceIcons(root){
 if(!root)return;
 let walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement?.closest(".name-tag,.puff-card h3,.welcome h1,.puff-picker,.rowtext h3,.asset-icon")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
 const list=[];while(walker.nextNode())list.push(walker.currentNode);
 const rex=new RegExp(Object.keys(ICON_MAP).sort((a,b)=>b.length-a.length).join("|"),"g");
 for(const node of list){let v=node.nodeValue;if(!rex.test(v)){rex.lastIndex=0;continue}rex.lastIndex=0;const frag=document.createDocumentFragment();let last=0;for(const m of v.matchAll(rex)){frag.append(document.createTextNode(v.slice(last,m.index)));let el=document.createElement("span");el.className="asset-icon";el.setAttribute("aria-hidden","true");el.style.setProperty("--asset-pos",artPosition(ICON_MAP[m[0]]));frag.append(el);last=m.index+m[0].length}frag.append(document.createTextNode(v.slice(last)));node.replaceWith(frag);rex.lastIndex=0;}
}
function nameDialog(id,onboard=false){
 let isPlayer=id==="player";if(!isPlayer&&!state.owned.includes(id))return;
 if(document.querySelector(".name-overlay"))return;
 let overlay=document.createElement("div");overlay.className="name-overlay";let heading=isPlayer?"What should we call you?":"Rename your Puffie",initial=isPlayer?state.playerName:(state.nicknames[id]||puffies.find(p=>p.id===id).name);
 overlay.innerHTML='<section class="name-dialog" role="dialog" aria-modal="true" aria-labelledby="name-title"><form><h2 id="name-title">'+heading+'</h2><p class="sub">'+(isPlayer?"Choose a nickname, not your real name.":"You can rename this friend whenever you like.")+'</p><label for="nickname">Nickname</label><input id="nickname" maxlength="24" autocomplete="off" enterkeyhint="done" required><button class="btn primary wide" type="submit">Save name</button><button class="btn ghost wide" type="button" data-cancel-name>'+(onboard?"Maybe later":"Cancel")+'</button></form></section>';
 document.body.append(overlay);let input=overlay.querySelector("input");input.value=initial;localize(overlay);
 const dismiss=()=>{overlay.remove();if(isPlayer){state.nameAsked=true;persist()}};
 overlay.querySelector("[data-cancel-name]").onclick=dismiss;
 overlay.addEventListener("keydown",e=>{if(e.key==="Escape")dismiss()});
 overlay.querySelector("form").onsubmit=e=>{e.preventDefault();let name=cleanName(input.value);if(!name){input.focus();return}if(isPlayer){state.playerName=name;state.nameAsked=true}else state.nicknames[id]=name;dismiss();persist();render();toast("Name saved!")};
 // Avoid requiring native dialog support on Safari or file previews.
 requestAnimationFrame(()=>{if(!onboard)input.select();else input.focus()});
}
function preferenceCards(){return '<div class="card pref-card"><h3>Language</h3><div class="segmented"><button data-lang="en" class="'+(state.lang==="en"?"active":"")+'">English</button><button data-lang="ar" class="'+(state.lang==="ar"?"active":"")+'">العربية</button></div><h3>Appearance</h3><div class="segmented"><button data-theme="light" class="'+(state.theme==="light"?"active":"")+'">Light</button><button data-theme="dark" class="'+(state.theme==="dark"?"active":"")+'">Dark</button></div></div>'}
function applyPreferences(){document.documentElement.lang=state.lang;document.documentElement.dir=state.lang==="ar"?"rtl":"ltr";document.documentElement.dataset.theme=state.theme;document.querySelector('meta[name="theme-color"]')?.setAttribute("content",state.theme==="dark"?"#2f243d":"#fff0f8")}
window.puffipopOnboarding=()=>{if(!state.nameAsked&&!state.playerName&&!run)nameDialog("player",true)};
function gameCard(g){return '<button class="game-card" data-game="'+g.id+'"><div class="game-thumb '+(g.asset?"illustrated-thumb":"")+'" style="--gamepos:'+(g.pos||"center")+';background-color:'+g.color+';'+(g.asset?'--thumb:url(thumb-'+g.id+'.jpg)':'')+'"><span class="playBadge">PLAY</span></div><div class="game-detail"><strong>'+g.name+'</strong><small><span class="pet-name">'+pet(g.host).name+'</span> · Best '+(state.high[g.id]||0)+'</small></div></button>'}
function puffCard(p){let owned=state.owned.includes(p.id);return '<div class="card puff-card" style="background:linear-gradient('+p.color+',#fffaf7)"><span class="tag rarity-'+p.rarity.toLowerCase()+'">'+p.rarity+'</span><div class="'+(owned?"":"locked")+'" style="width:100%;display:grid;justify-items:center;margin-top:13px">'+sprite(p.id,owned)+'</div><h3>'+displayName(p.id)+'</h3><div class="species">'+p.species+'</div>'+(owned?'<button class="btn pink" '+(state.selected===p.id?"disabled":'data-select="'+p.id+'"')+'>'+(state.selected===p.id?"♥ Selected":"Select")+'</button>':'<div class="locked-egg-label">🥚 Hatch to unlock</div>')+'<button class="btn ghost small" style="margin-top:7px" data-profile="'+p.id+'">About</button>'+(owned?'<button class="btn ghost small rename-pet" data-rename="'+p.id+'">Rename</button>':"")+'</div>'}
function accessoryCard(a,inWardrobe,outfit){let own=state.accessories.includes(a.id),equipped=outfit[a.slot]===a.id;return '<div class="card item-card '+(equipped?"equipped":"")+'"><span class="item-icon">'+emojiArt(a.icon)+'</span><h3>'+a.name+'</h3><button class="btn small '+(own?"pink":"gold")+'" '+(own&&!inWardrobe?"disabled":'data-accessory="'+a.id+'"')+'>'+(equipped?"Remove":own?(inWardrobe?"Equip":"Owned"):"★ "+a.price)+'</button></div>'}
function decorRow(d){let own=state.decor.includes(d.id),on=state[d.type]===d.id;return '<div class="listrow card"><span class="swatch" style="background:'+d.color+'"></span><div class="rowtext"><h3>'+d.name+'</h3></div><button class="btn small '+(own?"pink":"gold")+'" '+(on?"disabled":'data-decor="'+d.id+'"')+'>'+(on?"Equipped":own?"Equip":"★ "+d.price)+'</button></div>'}
function buyAccessory(id){let a=item(id);if(!a)return;let owned=state.accessories.includes(id);if(!owned){if(state.coins<a.price){toast("Not enough coins yet!");return}state.coins-=a.price;state.accessories.push(id);toast(a.name+" unlocked!")}if(page==="wardrobe"){let o=state.outfits[wardPuff]||{};if(o[a.slot]===id){delete o[a.slot];if(editId===id)editId=null}else{o[a.slot]=id;editId=id}state.outfits[wardPuff]=o;ensureEdit();}render()}
function equipDecor(id){let d=decor.find(d=>d.id===id);if(!d)return;if(!state.decor.includes(id)){if(state.coins<d.price){toast("Not enough coins yet!");return}state.coins-=d.price;state.decor.push(id)}state[d.type]=id;render()}
function react(btn){btn.classList.remove("bounce");void btn.offsetHeight;btn.classList.add("bounce");const e=document.createElement("span");e.className="bubble-reaction";e.textContent=["♡","♥","💕","✿"][Math.floor(Math.random()*4)];btn.append(e);setTimeout(()=>e.remove(),900)}
function launch(id){stop();let g=game(id);if(!g)return;page="game";document.querySelectorAll(".nav button").forEach(b=>b.classList.toggle("active",b.dataset.page==="arcade"));
 main.innerHTML='<div class="game-top"><button class="icon-btn" data-page="arcade" aria-label="Back to arcade">‹</button><h1>'+g.name+'</h1><span style="width:40px"></span></div><div class="scorebar"><div class="scorebox">Score<strong id="score">0</strong></div><div class="scorebox">'+(g.time?"Time":g.id==="sudoku"?"Moves":g.id==="art"?"Painted":"Layers")+'<strong id="time">'+(g.time?g.time+"s":"0")+'</strong></div><div class="scorebox">Best<strong id="best">'+(state.high[id]||0)+'</strong></div></div><div class="arena '+id+'" id="arena">'+intro(g)+'</div><p class="gamehelp">'+g.rule+'</p><div id="gamecontrols"></div>';
 replaceIcons(main);localize(main);window.scrollTo({top:0,behavior:"instant"})
}
function intro(g){return '<div class="game-overlay">'+sprite(g.host)+'<h2>'+g.name+'</h2><p>'+g.rule+'</p><button class="btn primary" data-start="'+g.id+'">Play!</button></div>'}
function scene(id){if(id==="berry")return '<div class="scene-deco"><span style="left:-8%;bottom:21%;font-size:100px">🌳</span><span style="right:-8%;bottom:21%;font-size:100px">🌳</span><span style="left:4%;bottom:1%">🌷</span><span style="right:4%;bottom:2%">🌼</span><span style="left:29%;top:9%">☁️</span></div>';if(id==="cake")return '<div class="scene-deco"><span style="top:6%;left:6%">🧁</span><span style="top:6%;right:6%">🍒</span></div><div class="plate"></div>';if(id==="cloud")return '<div class="scene-deco"><span style="left:4%;top:5%">☁️</span><span style="right:7%;top:15%">⭐</span><span style="left:17%;bottom:2%">🌈</span></div>';if(id==="lily")return '<div class="scene-deco"><span style="left:3%;top:5%">🌸</span><span style="right:4%;bottom:4%">🪷</span></div>';if(id==="dash")return '<div class="runner-road"></div><div class="scene-deco"><span style="left:-7%;top:6%">🏠</span><span style="right:-8%;top:6%">🏠</span></div>';return ''}
function start(id){stop();let g=game(id),a=$("#arena");if(!g||!a)return;
 a.classList.remove("sudoku-playing","merge-playing","art-playing","hop-arena","cloud-playing","picnic-playing");run={id,g,a,start:performance.now(),last:performance.now(),score:0,x:50,spawn:0,items:[],lives:3,lane:1,layers:[],moving:null,hop:0,lastHop:0};a.innerHTML=scene(id);if(id==="bubble"||id==="cake")a.insertAdjacentHTML("beforeend",'<div class="game-mascot '+id+'-mascot">'+sprite(g.host)+'</div>');a.onpointermove=null;a.onpointerdown=null;a.onpointerup=null;
 $("#score").textContent=0;$("#time").textContent=g.time?g.time+"s":"0"; $("#gamecontrols").innerHTML="";if(id==="lily"||id==="dash")a.insertAdjacentHTML("beforeend",'<div id="lives" class="life-counter" aria-label="3 lives">♥ ♥ ♥</div>');
 if(id==="berry"){a.insertAdjacentHTML("beforeend",'<div class="basket">'+sprite(g.host)+'<div class="basketemoji">🧺</div></div>');const move=e=>{if(!run||run.id!=="berry")return;let r=a.getBoundingClientRect();run.x=Math.max(12,Math.min(88,(e.clientX-r.left)/r.width*100));a.querySelector(".basket").style.left=run.x+"%"};a.onpointerdown=e=>{a.setPointerCapture?.(e.pointerId);move(e)};a.onpointermove=move;controlButtons("berry")}
 if(id==="bubble"){for(let i=0;i<4;i++)spawnBubble()}
 if(id==="cake"){run.layers=[{x:19,w:62}];drawLayer(19,62,23,"#f4b0cf");newLayer();a.onpointerdown=()=>{if(run?.id==="cake")placeLayer()};$("#gamecontrols").innerHTML='<button class="btn primary wide" data-stack>Stack layer</button>'}
 if(id==="cloud"){cloudSetup(run)}
 if(id==="lily"){a.classList.add("hop-arena");run.current={x:50,y:78};run.jumping=false;run.hop=3000;a.insertAdjacentHTML("beforeend",'<div class="hop-points"></div><div class="runner hop-runner">'+sprite(state.selected)+'</div>');setHopPosition(run.current);makeHop()}
 if(id==="dash"){a.insertAdjacentHTML("beforeend",'<div class="runner" style="left:50%">'+sprite(state.selected)+'</div>');let down=0;a.onpointerdown=e=>{down=e.clientX;a.setPointerCapture?.(e.pointerId)};a.onpointerup=e=>{if(!run||run.id!=="dash")return;let delta=e.clientX-down;if(Math.abs(delta)>12)moveDash(delta>0?1:-1);else jumpDash();};controlButtons("dash")}
 if(["sudoku","merge","art","picnic"].includes(id))startSpecial(id);
 replaceIcons(a);replaceIcons($("#gamecontrols"));localize(a);localize($("#gamecontrols"));
 raf=requestAnimationFrame(tick)
}
function controlButtons(id){$("#gamecontrols").innerHTML='<div class="gamecontrols"><button class="btn primary" data-move="-1" aria-label="Move left">←</button><button class="btn primary" data-move="1" aria-label="Move right">→</button>'+(id==="dash"?'<button class="btn primary jump-button" data-jump aria-label="Jump">Jump ↑</button>':"")+'</div>'}
function score(n){if(!run)return;run.score+=n;$("#score").textContent=run.score}
function spawnBubble(){
 if(!run||run.id!=="bubble")return;let r=run,e=document.createElement("button");e.className="bubble-target";e.setAttribute("aria-label",tr("Pop bubble"));let x=14+Math.random()*72,y=13+Math.random()*67;
 // avoid overlapping another live bubble when possible
 for(let i=0;i<20;i++){if(!Array.from(r.a.querySelectorAll(".bubble-target:not(.popping)")).some(b=>Math.hypot(parseFloat(b.style.left)-x,parseFloat(b.style.top)-y)<20))break;x=14+Math.random()*72;y=13+Math.random()*67}
 e.style.cssText="left:"+x+"%;top:"+y+"%;--b:"+["#efaed8","#a8dbf7","#b6e6bc","#f7db8d","#d1b4f2"][Math.floor(Math.random()*5)];e.innerHTML=icon("bubble");e.onclick=()=>{if(run!==r||!e.isConnected||e.classList.contains("popping"))return;burstBubble(r,e);score(1);setTimeout(()=>{if(run===r)spawnBubble()},220)};r.a.append(e);
}
function drawLayer(x,w,bottom,color){let e=document.createElement("div");e.className="cake-layer";e.style.cssText="left:"+x+"%;width:"+w+"%;bottom:"+bottom+"px;--icing:"+color;run.a.append(e);return e}
function newLayer(){let r=run,p=r.layers[r.layers.length-1],w=p.w,colors=["#eab2ca","#f3d78c","#c9afe9","#b3dfbe"];r.moving={w,x:0,dir:1,el:drawLayer(0,w,23+r.layers.length*25,colors[r.layers.length%4])}}
function placeLayer(){let r=run;if(!r||r.id!=="cake")return;let m=r.moving,p=r.layers[r.layers.length-1],l=Math.max(m.x,p.x),rr=Math.min(m.x+m.w,p.x+p.w),w=rr-l;if(w<5){finish();return}if(Math.abs(m.x-p.x)<2){l=p.x;w=p.w}m.el.style.left=l+"%";m.el.style.width=w+"%";r.layers.push({x:l,w});score(1);$("#time").textContent=r.score;if(r.score>=Math.min(10,Math.floor((r.a.clientHeight-65)/25))){finish();return}newLayer()}
function setHopPosition(pos){
 if(!run)return;let runner=run.a.querySelector(".hop-runner");if(!runner)return;
 runner.style.left=pos.x+"%";runner.style.top=(pos.y-9)+"%";
}
function makeHop(){
 let r=run;if(!r||!["cloud","lily"].includes(r.id)||r.jumping)return;
 const layer=r.a.querySelector(".hop-points"),kind=r.id==="cloud"?"cloud":"lily";
 let x=[19,50,81].filter(x=>Math.abs(x-r.current.x)>12);let target={x:x[Math.floor(Math.random()*x.length)],y:Math.max(23,r.current.y-29)};
 if(r.current.y<42)target.y=74;
 r.target=target;layer.innerHTML='<div class="hop-platform current-platform" style="left:'+r.current.x+'%;top:'+r.current.y+'%">'+icon(kind)+'</div><button class="hop-platform next-platform" style="left:'+target.x+'%;top:'+target.y+'%" aria-label="Jump to '+kind+'">'+icon(kind)+'</button>';
 const other=[19,50,81].find(x=>x!==target.x&&Math.abs(x-r.current.x)>10)|| (target.x===19?81:19);layer.insertAdjacentHTML("beforeend",'<button class="hop-platform sinking-platform" style="left:'+other+'%;top:'+target.y+'%" aria-label="Sinking lily pad">'+icon("lily")+'<span>!</span></button>');
 const button=layer.querySelector(".next-platform");button.onclick=()=>jumpHop(r,button);layer.querySelector(".sinking-platform").onclick=()=>{if(run!==r||r.jumping)return;loseLife();if(run)makeHop()};r.lastHop=performance.now();r.hop=Math.max(1250,(r.id==="lily"?2600:3500)-r.score*65)
}
function jumpHop(r,button){
 if(run!==r||r.jumping||!button.isConnected)return;
 r.jumping=true;button.disabled=true;button.classList.add("landed");const runner=r.a.querySelector(".hop-runner"),old={...r.current},destination={...r.target},width=r.a.clientWidth,height=r.a.clientHeight,dx=(destination.x-old.x)*width/100,dy=(destination.y-old.y)*height/100;
 let motion=runner.animate([{transform:"translate(-50%,-50%) scale(1.08,.94)"},{transform:"translate(calc(-50% + "+dx*.5+"px),calc(-50% + "+(dy*.5-36)+"px)) scale(.96,1.06)",offset:.5},{transform:"translate(calc(-50% + "+dx+"px),calc(-50% + "+dy+"px)) scale(1.07,.94)"}],{duration:430,easing:"cubic-bezier(.25,.7,.4,1)",fill:"forwards"});
 motion.onfinish=()=>{
 if(run!==r)return;motion.cancel();r.current=destination;setHopPosition(r.current);score(1);if(r.id==="lily"){let ripple=document.createElement("i");ripple.className="water-ripple";ripple.style.cssText="left:"+destination.x+"%;top:"+destination.y+"%";r.a.append(ripple);setTimeout(()=>ripple.remove(),650)}
 if(r.id==="cloud"&&r.current.y<=25){
   const layer=r.a.querySelector(".hop-points"),dy=(78-r.current.y)*r.a.clientHeight/100;
   const pan=layer.animate([{transform:"translateY(0)"},{transform:"translateY("+dy+"px)"}],{duration:280,easing:"ease-out",fill:"forwards"});
   const ride=runner.animate([{transform:"translate(-50%,-50%)"},{transform:"translate(-50%,calc(-50% + "+dy+"px))"}],{duration:280,easing:"ease-out",fill:"forwards"});
   pan.onfinish=()=>{if(run!==r)return;pan.cancel();ride.cancel();r.current.y=78;setHopPosition(r.current);r.jumping=false;makeHop();};
 }else{r.jumping=false;makeHop()}
};
}
function burstBubble(r,e){
 const x=e.offsetLeft,y=e.offsetTop,burst=document.createElement("div");burst.className="bubble-burst";burst.style.cssText="left:"+x+"px;top:"+y+"px;--burst-color:"+e.style.getPropertyValue("--b");burst.innerHTML='<i class="pop-ring"></i><b class="pop-word">'+tr("Pop!")+'</b>'+Array.from({length:10},(_,i)=>'<i class="pop-drop" style="--a:'+i*36+'deg"></i>').join("");e.classList.add("popping");e.disabled=true;r.a.append(burst);setTimeout(()=>e.remove(),320);setTimeout(()=>burst.remove(),760)
}
function jumpDash(){
 let r=run;if(!r||r.id!=="dash"||performance.now()<(r.jumpUntil||0))return;
 r.jumpUntil=performance.now()+650;let el=r.a.querySelector(".runner");el.classList.add("dash-jumping");setTimeout(()=>{if(run===r)el.classList.remove("dash-jumping")},650)
}
function moveDash(delta){if(!run||run.id!=="dash")return;run.lane=Math.max(0,Math.min(2,run.lane+delta));run.a.querySelector(".runner").style.left=(20+30*run.lane)+"%"}
function moveBerry(delta){if(!run||run.id!=="berry")return;run.x=Math.max(12,Math.min(88,run.x+delta*14));run.a.querySelector(".basket").style.left=run.x+"%"}
function loseLife(){if(!run)return;run.lives--;if($("#lives")){$("#lives").textContent="♥ ".repeat(run.lives)+"♡ ".repeat(3-run.lives);$("#lives").setAttribute("aria-label",run.lives+" lives")};toast("♥ ".repeat(Math.max(0,run.lives))+(run.lives===0?"Out of lives":"lives left"));if(run.lives<=0)finish()}
function tick(now){let r=run;if(!r)return;let dt=Math.min(40,now-r.last);r.last=now;
 if(r.g.time){let sec=r.g.time-(now-r.start)/1000;$("#time").textContent=tr(Math.max(0,Math.ceil(sec))+"s");if(sec<=0){finish();return}}
 if(r.id==="berry"){r.spawn+=dt;if(r.spawn>Math.max(330,660-r.score*8)){r.spawn=0;let el=document.createElement("div"),x=10+Math.random()*80;el.className="fruit";el.innerHTML=icon("berry");el.style.left=x+"%";r.a.append(el);r.items.push({el,x,y:-15})}r.items=r.items.filter(o=>{o.y+=dt*(.115+Math.min(.10,r.score*.003));o.el.style.top=o.y+"px";if(o.y>=r.a.clientHeight-45&&o.y<r.a.clientHeight-10&&Math.abs(o.x-r.x)<14){o.el.remove();score(1);return false}if(o.y>r.a.clientHeight+20){o.el.remove();return false}return true})}
 if(r.id==="cake"){const m=r.moving;if(m){m.x+=m.dir*dt*(.048+r.score*.008);if(m.x>100-m.w){m.x=100-m.w;m.dir=-1}if(m.x<0){m.x=0;m.dir=1}m.el.style.left=m.x+"%"}}
 if(r.id==="cloud")tickCloud(r,dt);
 if(r.id==="lily"){if(!r.jumping&&now-r.lastHop>r.hop){if(r.id==="lily"){loseLife();if(!run)return}makeHop()}}
 if(r.id==="dash"){r.spawn+=dt;if(r.spawn>Math.max(350,650-r.score*5)){r.spawn=0;let lane=Math.floor(Math.random()*3),good=Math.random()<.65,e=document.createElement("div");e.className="obstacle";e.innerHTML=icon(good?"star":"block");e.style.left=(20+30*lane)+"%";r.a.append(e);r.items.push({el:e,y:10,lane,good})}r.items=r.items.filter(o=>{o.y+=dt*.035;o.el.style.top=o.y+"%";if(o.y>76&&o.y<91&&o.lane===r.lane){o.el.remove();if(o.good)score(1);else if(now<(r.jumpUntil||0))score(2);else loseLife();return false}if(o.y>105){o.el.remove();return false}return true});if(!run)return}
 if(r.id==="merge")tickMerge(r,dt);
 if(run&&!["sudoku","art"].includes(r.id))raf=requestAnimationFrame(tick)}
function finish(){if(!run)return;let r=run,id=r.id,points=r.score,a=r.a,reward=(id==="art"?Math.min(points,140):id==="merge"?Math.min(points*2,180):id==="cake"?points*9:points*3)+5,old=state.high[id]||0,best=points>old;state.coins+=reward;state.xp+=Math.min(points*3+5,180);state.played++;let changed=progressEggs(id,points),current=egg(),eggAdded=changed.length>0;state.high[id]=Math.max(old,points);if($("#best"))$("#best").textContent=state.high[id];stop();a.classList.remove("sudoku-playing","merge-playing","art-playing","hop-arena","cloud-playing","picnic-playing");a.onpointerdown=null;a.onpointermove=null;a.onpointerup=null;persist();$("#gamecontrols").innerHTML="";a.innerHTML='<div class="game-overlay">'+sprite(r.g.host)+'<h2>'+(best?"New high score!":"Good game!")+'</h2><p>Score: <strong>'+points+'</strong> · ★ +'+reward+' coins</p>'+ (eggAdded?'<p class="result-egg">🥚 '+(changed.some(eggReady)?'An egg is ready to hatch!':'+1 egg progress')+'</p>':'')+(eggReady(current)?'<button class="btn pink" data-hatch>Hatch egg</button>':changed.some(eggReady)?'<button class="btn pink" data-page="collection">My Puffies</button>':'')+'<button class="btn primary" data-start="'+id+'">Play again</button><button class="btn ghost" data-page="arcade">Back to Arcade</button></div>';replaceIcons(a);localize(a)}
document.addEventListener("click",e=>{let b=e.target.closest("button");if(!b||b.disabled)return;let d=b.dataset;
 if(d.lang){state.lang=d.lang;render();localizeNav()}else if(d.theme){state.theme=d.theme;render()}else if(d.buyEgg)buyEgg(d.buyEgg);else if("jump" in d){if(run?.id==="cloud")cloudJump();else jumpDash()}else if(d.egg){state.eggTrack=d.egg;render()}else if("playerName" in d)nameDialog("player");else if(d.rename)nameDialog(d.rename);else if("react" in d)react(b);else if(d.page)go(d.page);else if(d.game)launch(d.game);else if(d.start)start(d.start);else if("hatch" in d)hatchEgg();else if(d.meet){if(state.owned.includes(d.meet)){state.selected=d.meet;go("home")}}else if(d.select){if(state.owned.includes(d.select)){state.selected=d.select;render();toast((state.nicknames[d.select]||puffies.find(p=>p.id===d.select).name)+" selected!")}}else if(d.shop){shopTab=d.shop;render()}else if(d.decor)equipDecor(d.decor);else if(d.accessory)buyAccessory(d.accessory);else if(d.wardpuff){wardPuff=d.wardpuff;editId=null;render()}else if(d.editPick||d.edit)selectEdit(d.editPick||d.edit);else if("resetPlacement" in d){if(editId){delete state.placements[wardPuff]?.[editId];syncEditor();persist()}}else if(d.wardtab){wardTab=d.wardtab;render()}else if("clearOutfit" in d){state.outfits[wardPuff]={};editId=null;render()}else if(d.profile){let p=pet(d.profile);toast(p.bio)}else if("stack" in d)placeLayer();else if(d.move){if(run?.id==="berry")moveBerry(Number(d.move));else if(run?.id==="cloud")cloudMove(Number(d.move));else moveDash(Number(d.move))}});
document.addEventListener("input",e=>{
 let key=e.target.dataset.adjust;if(page!=="wardrobe"||!editId||!key)return;
 let n=Number(e.target.value);storePlacement(wardPuff,editId,{[key]:key==="scale"?n/100:n});syncEditor();persist()
});
document.addEventListener("pointerdown",e=>{
 let el=e.target.closest(".editor-acc");if(page!=="wardrobe"||!el||e.button!==0||drag)return;
 e.preventDefault();const id=el.dataset.edit;selectEdit(id);
 const parent=el.closest(".editable-sprite"),rect=parent.getBoundingClientRect(),q=placement(wardPuff,id),resize=!!e.target.closest(".resize-grip");
 const cx=rect.left+rect.width*q.x/100,cy=rect.top+rect.height*q.y/100;
 drag={id,puff:wardPuff,el,pointer:e.pointerId,rect,q,x:e.clientX,y:e.clientY,resize,cx,cy,distance:Math.max(8,Math.hypot(e.clientX-cx,e.clientY-cy))};
 el.setPointerCapture?.(e.pointerId);el.classList.add("dragging");
});
document.addEventListener("pointermove",e=>{
 if(!drag||drag.pointer!==e.pointerId)return;e.preventDefault();
 let d=drag;if(d.resize){let ratio=Math.hypot(e.clientX-d.cx,e.clientY-d.cy)/d.distance;storePlacement(d.puff,d.id,{scale:d.q.scale*ratio})}else{storePlacement(d.puff,d.id,{x:d.q.x+(e.clientX-d.x)/d.rect.width*100,y:d.q.y+(e.clientY-d.y)/d.rect.height*100})}syncEditor();
},{passive:false});
function finishDrag(e){if(!drag||e.pointerId!==drag.pointer)return;drag.el.classList.remove("dragging");if(drag.el.hasPointerCapture?.(e.pointerId))drag.el.releasePointerCapture(e.pointerId);drag=null;persist();syncEditor()}
document.addEventListener("pointerup",finishDrag);document.addEventListener("pointercancel",finishDrag);
document.addEventListener("keydown",e=>{
 let key=e.key,el=e.target.closest?.(".editor-acc");if(page!=="wardrobe"||!el||!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(key))return;
 e.preventDefault();selectEdit(el.dataset.edit);let q=placement(wardPuff,editId),change=e.shiftKey?5:2;
 storePlacement(wardPuff,editId,{x:q.x+(key==="ArrowRight"?change:key==="ArrowLeft"?-change:0),y:q.y+(key==="ArrowDown"?change:key==="ArrowUp"?-change:0)});syncEditor();persist()
});
document.addEventListener("keydown",e=>{if(!run)return;if(["berry","dash","cloud"].includes(run.id)&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){e.preventDefault();let delta=e.key==="ArrowLeft"?-1:1;run.id==="berry"?moveBerry(delta):run.id==="cloud"?cloudMove(delta):moveDash(delta)}else if((e.key===" "||e.key==="ArrowUp")&&["dash","cloud"].includes(run.id)){e.preventDefault();run.id==="cloud"?cloudJump():jumpDash()}else if(e.key===" "&&run.id==="cake"){e.preventDefault();placeLayer()}});
// Three new original mini-games.
// A different, solvable 6x6 sudoku is generated on each play.
function sudokuPuzzle(){
 const n=6,base=[0,1,2,3,4,5],nums=[1,2,3,4,5,6].sort(()=>Math.random()-.5);
 let solution=Array.from({length:36},(_,i)=>nums[(Math.floor(i/6)*3+Math.floor(Math.floor(i/6)/2)+i%6)%6]);
 let puzzle=solution.slice(),order=base.flatMap(x=>base.map(y=>x*6+y)).sort(()=>Math.random()-.5);
 const options=(board,i)=>{let r=Math.floor(i/6),c=i%6,used=new Set();for(let j=0;j<6;j++){used.add(board[r*6+j]);used.add(board[j*6+c])}for(let y=Math.floor(r/2)*2;y<Math.floor(r/2)*2+2;y++)for(let x=Math.floor(c/3)*3;x<Math.floor(c/3)*3+3;x++)used.add(board[y*6+x]);return nums.filter(v=>!used.has(v))};
 function count(b){let best=-1,opts;for(let i=0;i<36;i++)if(!b[i]){let o=options(b,i);if(!o.length)return 0;if(!opts||o.length<opts.length){best=i;opts=o;if(o.length===1)break}}if(best<0)return 1;let total=0;for(let v of opts){b[best]=v;total+=count(b);b[best]=0;if(total>=2)return 2}return total}
 let removed=0;for(let i of order){if(removed>=18)break;let v=puzzle[i];puzzle[i]=0;if(count(puzzle.slice())!==1)puzzle[i]=v;else removed++}
 return {solution,puzzle,values:puzzle.slice(),selected:puzzle.findIndex(v=>!v),moves:0,filled:0,total:removed};
}
function sudokuDraw(r){
 let s=r.sudoku;const board=r.a.querySelector(".sudoku-board");board.innerHTML=s.values.map((v,i)=>'<button class="sudoku-cell '+(s.puzzle[i]?"fixed ":"")+(s.selected===i?"chosen ":"")+(v&&!s.puzzle[i]&&v===s.solution[i]?"correct":"")+'" style="--cell-color:'+["#fff7f3","#fde2ed","#e5d8fa","#d5f0e1","#ffecbe","#dbeaff","#ffdbc8"][v]+'" data-cell="'+i+'" aria-label="Row '+(Math.floor(i/6)+1)+', column '+(i%6+1)+(v?', '+v:', empty')+'" '+(s.puzzle[i]?"disabled":"")+'>'+ (v||"")+'</button>').join("");
 board.querySelectorAll("[data-cell]").forEach(b=>b.onclick=()=>{s.selected=Number(b.dataset.cell);sudokuDraw(r)});
 r.a.querySelector(".special-caption").textContent=s.filled+"/"+s.total+" squares completed";
 $("#time").textContent=s.moves;
}
function sudokuNumber(r,v){
 if(run!==r)return;let s=r.sudoku,i=s.selected;if(i<0||s.puzzle[i]||s.values[i])return;s.moves++;
 if(v!==s.solution[i]){toast("Not quite — check the row and box.");sudokuDraw(r);return}
 s.values[i]=v;s.filled++;score(1);if(s.filled===s.total){finish();return}
 s.selected=s.values.findIndex(v=>!v);sudokuDraw(r)
}
function artSetup(r){
 // Original pixel portrait templates, not copies of a reference.
 const patterns=[
 ["..............","...11....11...","..1221..1221..","..1221111221..","...11111111...","..1333333331..",".133433343331.",".133333333331.",".133535353331.",".133355553331.",".133555555331.","..1355555531..","...11111111...",".............."],
 ["..............","..............","....111111....","..1122222211..",".122222222221.",".123222223221.",".122422242221.",".122222222221.",".122555555221.",".122555555221.","..1255555521..","..1122222211..","....111111....",".............."],
 ["..............","...11....11...","..1221..1221..","..1221111221..","..1222222221..",".122333333221.",".123433343321.",".123333333321.",".123535353321.",".123355553321.",".123555555321.","..1355555531..","...11111111...",".............."]
 ];
 const palettes=[["#9b81c7","#edb7db","#cbb7f3","#51405b","#fff0ef"],["#7496ad","#f8d486","#ce9e67","#614757","#fff4dd"],["#a57698","#f4b8d3","#fbd0e4","#66445b","#fff3df"]];
 let index=(state.artCompleted?.length||0)%patterns.length;
 const cells=patterns[index].join("").split("").map(c=>Number(c)||0);
 r.art={cells,palette:palettes[index],painted:new Set(),selected:1,total:cells.filter(Boolean).length};
 r.a.classList.add("art-playing");
 r.a.innerHTML='<div class="special-caption"></div><div class="pixel-board" aria-label="Color by number art"></div><div class="paint-palette"></div>';
 const board=r.a.querySelector(".pixel-board");board.innerHTML=cells.map((v,i)=>v?'<button class="pixel-cell" data-pixel="'+i+'" aria-label="Paint square, color '+v+'">'+v+'</button>':'<span class="pixel-blank"></span>').join("");
 const fill=b=>{if(run!==r||!b)return;let i=Number(b.dataset.pixel),a=r.art;if(a.painted.has(i))return;if(a.cells[i]!==a.selected){return}
  a.painted.add(i);b.style.background=a.palette[a.selected-1];b.textContent="";b.classList.add("painted");r.score=a.painted.size;$("#score").textContent=r.score;$("#time").textContent=a.painted.size+"/"+a.total;r.a.querySelector(".special-caption").textContent=Math.round(a.painted.size/a.total*100)+"% painted";if(a.painted.size===a.total){state.artCompleted??=[];state.artCompleted.push(index);finish()}
 };
 board.addEventListener("click",e=>fill(e.target.closest("[data-pixel]")));
 board.addEventListener("pointerdown",e=>{let b=e.target.closest("[data-pixel]");if(b){e.preventDefault();fill(b);board.setPointerCapture?.(e.pointerId);r.paintPointer=e.pointerId}});
 board.addEventListener("pointermove",e=>{if(r.paintPointer!==e.pointerId)return;fill(document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-pixel]"))});
 board.addEventListener("pointerup",()=>r.paintPointer=null);board.addEventListener("pointercancel",()=>r.paintPointer=null);
 let palette=r.a.querySelector(".paint-palette");palette.innerHTML=r.art.palette.map((color,i)=>'<button class="paint-color '+(i===0?"active":"")+'" style="--paint:'+color+'" data-color="'+(i+1)+'" aria-label="Color '+(i+1)+'">'+(i+1)+'</button>').join("");
 palette.querySelectorAll("button").forEach(b=>b.onclick=()=>{r.art.selected=Number(b.dataset.color);palette.querySelectorAll("button").forEach(x=>x.classList.toggle("active",x===b))});
 r.a.querySelector(".special-caption").textContent="Choose a color and paint the matching squares.";
}
const MERGE_TYPES=["mimi","moochi","luna","boba","nori","pip","pom","kiwi","fae","petal","wisp","nova"];
const mergeArt=i=>sprite(MERGE_TYPES[i],false);
function mergeSetup(r){
 const width=r.a.clientWidth,height=r.a.clientHeight;
 r.merge={w:width,h:height,pieces:[],aim:width*.5,next:0,following:1,lastDrop:-1000,full:0,serial:0};
 r.a.classList.add("merge-playing");
 r.a.innerHTML='<div class="merge-limit"></div><div class="merge-next">Next <span></span></div><div class="merge-drop-guide"></div><div class="merge-aim"></div><div class="swipe-note">Slide to aim · tap to drop</div>';
 function aim(e){let b=r.a.getBoundingClientRect();r.merge.aim=clamp(e.clientX-b.left,24,r.merge.w-24);mergeDraw(r)}
 r.a.onpointerdown=e=>{if(run!==r)return;r.a.setPointerCapture(e.pointerId);aim(e)};
 r.a.onpointermove=e=>{if(run===r&&e.buttons)aim(e)};
 r.a.onpointerup=e=>{if(run!==r)return;aim(e);mergeDrop(r)};
 $("#gamecontrols").innerHTML='<button class="btn pink wide" id="merge-finish">Finish game</button>';
 $("#merge-finish").onclick=()=>{if(run===r)finish()};mergeDraw(r);
}
function mergeRadius(r,i){return r.merge.w*(.06+i*.0105)}
function mergeDraw(r){
 let m=r.merge;if(!m)return;let aim=r.a.querySelector(".merge-aim");if(aim){aim.innerHTML=mergeArt(m.next);aim.style.left=m.aim+"px";aim.style.width=aim.style.height=(mergeRadius(r,m.next)*2)+"px";r.a.querySelector(".merge-drop-guide").style.left=m.aim+"px";r.a.querySelector(".merge-next span").innerHTML=mergeArt(m.following)}
 for(let p of m.pieces){p.el.style.left=p.x+"px";p.el.style.top=p.y+"px";p.el.style.width=p.el.style.height=(p.r*2)+"px";}
}
function mergeAdd(r,i,x,y){let m=r.merge,e=document.createElement("div");e.className="merge-piece";e.style.setProperty("--tier",i);e.innerHTML=mergeArt(i);r.a.append(e);let p={el:e,id:m.serial++,i,r:mergeRadius(r,i),x,y,vx:0,vy:0};m.pieces.push(p);return p}
function mergeDrop(r){let m=r.merge,now=performance.now();if(now-m.lastDrop<450)return;m.lastDrop=now;let rad=mergeRadius(r,m.next);mergeAdd(r,m.next,clamp(m.aim,rad+3,m.w-rad-3),48);m.next=m.following;m.following=Math.floor(Math.random()*3);mergeDraw(r)}
function tickMerge(r,dt){
 let m=r.merge;if(!m)return;let d=Math.min(dt,25)/1000;
 for(let p of m.pieces){p.vy+=700*d;p.x+=p.vx*d;p.y+=p.vy*d;p.vx*=.98;if(p.x<p.r+2){p.x=p.r+2;p.vx=Math.abs(p.vx)*.3}if(p.x>m.w-p.r-2){p.x=m.w-p.r-2;p.vx=-Math.abs(p.vx)*.3}if(p.y>m.h-p.r-3){p.y=m.h-p.r-3;p.vy=-Math.abs(p.vy)*.17}}
 // Resolve circle collisions with small substeps. Matching pieces combine once per frame.
 for(let pass=0;pass<3;pass++){
  let combined=false;
  outer:for(let i=0;i<m.pieces.length;i++)for(let j=i+1;j<m.pieces.length;j++){
   let a=m.pieces[i],b=m.pieces[j],dx=b.x-a.x,dy=b.y-a.y,dist=Math.hypot(dx,dy),sum=a.r+b.r;if(dist>=sum||dist===0)continue;
   if(a.i===b.i&&a.i<MERGE_TYPES.length-1){let n=a.i+1,x=(a.x+b.x)/2,y=(a.y+b.y)/2;a.el.remove();b.el.remove();m.pieces.splice(j,1);m.pieces.splice(i,1);let p=mergeAdd(r,n,x,y);p.vy=-30;p.el.classList.add("merge-spark");score(n*2);combined=true;break outer}
   let ux=dx/dist,uy=dy/dist,over=(sum-dist)*.5+.01;a.x-=ux*over;a.y-=uy*over;b.x+=ux*over;b.y+=uy*over;let impulse=(b.vx-a.vx)*ux+(b.vy-a.vy)*uy;if(impulse<0){let f=impulse*.52;a.vx+=f*ux;a.vy+=f*uy;b.vx-=f*ux;b.vy-=f*uy}
  }if(combined)break;
 }
 for(let p of m.pieces){p.x=clamp(p.x,p.r+2,m.w-p.r-2);if(p.y>m.h-p.r-3){p.y=m.h-p.r-3;p.vy=0}}
 // Avoid declaring a game over while a fresh piece is falling through the line.
 let tooHigh=m.pieces.some(p=>p.y-p.r<66&&Math.abs(p.vy)<40&&performance.now()-m.lastDrop>750);
 m.full=tooHigh?m.full+dt:Math.max(0,m.full-dt*2);if(m.full>1100||m.pieces.length>35){finish();return}
 mergeDraw(r)
}
function startSpecial(id){
 let r=run;if(!r)return;
 if(id==="sudoku"){r.sudoku=sudokuPuzzle();r.a.classList.add("sudoku-playing");r.a.innerHTML='<div class="special-caption"></div><div class="sudoku-board"></div><div class="sudoku-keypad">'+[1,2,3,4,5,6].map(i=>'<button class="btn pink" data-digit="'+i+'">'+i+'</button>').join("")+'</div>';r.a.querySelectorAll("[data-digit]").forEach(b=>b.onclick=()=>sudokuNumber(r,Number(b.dataset.digit)));sudokuDraw(r)}
 if(id==="art")artSetup(r);
 if(id==="merge")mergeSetup(r);if(id==="picnic")picnicSetup(r)
}

// Cloud Jump: actual platform physics, automatic bouncing, steer by dragging or arrow controls.
function cloudSetup(r){
 let w=r.a.clientWidth,h=r.a.clientHeight;
 r.a.classList.add("cloud-playing");r.a.innerHTML='<div class="cloud-landscape"><i></i><i></i><i></i><i></i></div><div class="cloud-platforms"></div><div class="cloud-player">'+sprite(state.selected)+'</div><div class="cloud-tip">Drag to steer</div>';
 r.cloud={w,h,x:w/2,y:h*.79,vx:0,vy:-465,cam:0,targetCam:0,aim:w/2,platforms:[],highest:0,serial:0};
 cloudPlatform(r,w/2,h*.79,0);
 for(let i=1;i<10;i++){let prev=r.cloud.platforms.at(-1);cloudPlatform(r,clamp(prev.x+(i%2===1?1:-1)*(w*(.16+Math.random()*.13)),w*.17,w*.83),h*.79-i*88,i)}
 const steer=e=>{if(run!==r)return;let bounds=r.a.getBoundingClientRect();r.cloud.aim=clamp(e.clientX-bounds.left,r.cloud.w*.09,r.cloud.w*.91)};
 r.a.onpointerdown=e=>{r.a.setPointerCapture?.(e.pointerId);steer(e)};r.a.onpointermove=e=>{if(e.buttons||e.pointerType==="touch")steer(e)};
 controlButtons("cloud");cloudDraw(r);
}
function cloudPlatform(r,x,y,index){
 let el=document.createElement("div");el.className="cloud-platform";el.innerHTML=icon("cloud")+(index>0?'<span class="cloud-star">'+icon("star")+'</span>':'');r.a.querySelector(".cloud-platforms").append(el);r.cloud.platforms.push({el,x,y,index,landed:index===0,w:r.cloud.w*.31});
}
function cloudMove(delta){if(run?.id!=="cloud")return;let c=run.cloud;c.aim=clamp(c.aim+delta*c.w*.20,c.w*.09,c.w*.91)}
function cloudJump(){if(run?.id==="cloud")run.cloud.vy=Math.min(run.cloud.vy,-370)}
function cloudDraw(r){
 let c=r.cloud,player=r.a.querySelector(".cloud-player");player.style.left=c.x+"px";player.style.top=(c.y+c.cam)+"px";
 for(let p of c.platforms){p.el.style.left=p.x+"px";p.el.style.top=(p.y+c.cam)+"px";p.el.style.width=p.w+"px"}
}
function tickCloud(r,dt){
 let c=r.cloud;if(!c)return;let t=dt/1000,oldY=c.y;c.x+=clamp(c.aim-c.x,-360*t,360*t);c.vy+=990*t;c.y+=c.vy*t;
 if(c.vy>0){for(let p of c.platforms){if(oldY<=p.y&&c.y>=p.y&&Math.abs(c.x-p.x)<p.w*.43){c.y=p.y;c.vy=-480;if(!p.landed){p.landed=true;p.el.classList.add("visited");p.el.querySelector(".cloud-star")?.remove();if(p.index>c.highest){score(p.index-c.highest);c.highest=p.index;c.targetCam=Math.max(c.targetCam,c.h*.57-p.y)}}break}}}
 c.cam+=(c.targetCam-c.cam)*Math.min(1,dt*.012);
 while(c.platforms.length&&c.platforms[0].y+c.cam>c.h+100)c.platforms.shift().el.remove();
 while(c.platforms.length<10){let p=c.platforms.at(-1);if(!p)break;cloudPlatform(r,clamp(p.x+(p.index%2===0?1:-1)*c.w*(.18+Math.random()*.1),c.w*.15,c.w*.85),p.y-88,p.index+1)}
 if(c.y+c.cam>c.h+70){toast("You fell into the clouds!");finish();return}
 cloudDraw(r);
}
function picnicSetup(r){
 let kinds=["berry","flower","star","bow","bubble","lily"],deck=[...kinds,...kinds];for(let i=deck.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
 r.picnic={deck,matched:new Set(),opened:[],busy:false};r.a.classList.add("picnic-playing");
 r.a.innerHTML='<div class="picnic-header">'+sprite("boba",false)+'<div><strong>Find the matching pairs!</strong><p class="picnic-count">0/6 pairs</p></div></div><div class="picnic-grid"></div>';
 const grid=r.a.querySelector(".picnic-grid");grid.innerHTML=deck.map((k,i)=>'<button class="picnic-card" data-memory="'+i+'" aria-label="Card '+(i+1)+'"><span class="memory-back">'+icon("flower")+'</span><span class="memory-face">'+icon(k)+'</span></button>').join("");
 grid.querySelectorAll("button").forEach(b=>b.onclick=()=>picnicFlip(r,Number(b.dataset.memory),b));
}
function picnicFlip(r,i,b){
 let p=r.picnic;if(run!==r||p.busy||p.matched.has(i)||p.opened.includes(i))return;
 p.opened.push(i);b.classList.add("flipped");b.setAttribute("aria-label",tr(p.deck[i]));
 if(p.opened.length<2)return;p.busy=true;
 const [a,c]=p.opened,buttons=r.a.querySelectorAll(".picnic-card");
 if(p.deck[a]===p.deck[c]){p.matched.add(a);p.matched.add(c);buttons[a].classList.add("matched");buttons[c].classList.add("matched");score(1);r.a.querySelector(".picnic-count").textContent=tr(r.score+"/6 pairs");p.opened=[];p.busy=false;if(p.matched.size===12)setTimeout(()=>{if(run===r)finish()},500)}
 else setTimeout(()=>{if(run!==r)return;for(let j of p.opened){buttons[j].classList.remove("flipped");buttons[j].setAttribute("aria-label",tr("Card "+(j+1)))}p.opened=[];p.busy=false},750);
}
// Arabic translations. Keep user-entered names and the creator credit untouched.
const AR={
"The Pastel Picnic Update":"تحديث النزهة الباستيلية",
"New hand-painted Puffies, eggs, accessories and arcade covers.":"رسومات جديدة للدمى والبيض والإكسسوارات وأغلفة الألعاب.",
"Bounce and steer in Cloud Jump, hop between lily pads and pop animated bubbles.":"اقفز وتحكّم في قفز الغيوم، واقفز بين أوراق الزنابق وفرقع الفقاعات المتحركة.",
"Puffie Merge uses illustrated plushies. Meet Puffie Picnic, a memory matching game.":"دمج الدمى برسومات لطيفة، ولعبة نزهة البافي الجديدة لمطابقة البطاقات.",
"Buy Garden Eggs with earned coins or earn Dream, Picnic and Pond Eggs through gameplay. Glitter friends have longer milestones.":"اشترِ بيض الحديقة بالعملات المكتسبة، واكسب بيض الأحلام والنزهة والبركة من اللعب. تحتاج الدمى اللامعة إلى تحديات أطول.",
"Rename your Puffies, choose a player nickname, and switch between English and Arabic or light and dark appearance.":"غيّر أسماء دماك واختر اسمًا مستعارًا وبدّل بين العربية والإنجليزية والوضع الفاتح والداكن.",
"Score:":"النقاط:", "Puffie friend!":"صديق البافي!", "Back to arcade":"العودة للألعاب", "Move left":"تحرك لليسار","Move right":"تحرك لليمين","Jump":"اقفز","Sinking lily pad":"ورقة زنبق غارقة","Jump to lily":"اقفز إلى الزنبق","Choose Puffie":"اختر دمية","Pop bubble":"فرقع الفقاعة","Select an accessory to adjust":"اختر إكسسوارًا لتعديله",

"Home":"الرئيسية","Arcade":"الألعاب","Puffies":"الدمى","Room":"الغرفة","Shop":"المتجر","Settings":"الإعدادات","English":"English","العربية":"العربية","Language":"اللغة","Appearance":"المظهر","Light":"فاتح","Dark":"داكن",
"Hello,":"مرحبًا،","Puffie friend":"صديق البافي","Tap your Puffie to say hello.":"اضغط على دميتك لإلقاء التحية.","Play mini-games":"العب الألعاب","Make a cute outfit":"نسّق إطلالة لطيفة","Dress up":"تلبيس","My Puffies":"دماي","Your favorites":"ألعابك المفضلة","Personal bests":"أفضل النتائج","Little Arcade":"صالة الألعاب","Play mini-games to earn coins and hatch your next Puffie.":"العب واجمع العملات وافقس بيضتك التالية.","Collection":"المجموعة","Every egg brings a new friend":"كل بيضة تمنحك صديقًا جديدًا","Open wardrobe":"افتح خزانة الملابس","My little room":"غرفتي الصغيرة","Choose colors and customize your cozy space.":"اختر الألوان وزيّن غرفتك.","Wallpaper":"ورق الجدران","Rugs":"السجاد","Accessories":"الإكسسوارات","All":"الكل","Head":"الرأس","Face":"الوجه","Neck":"العنق","Pins":"المشابك","Effects":"المؤثرات","Done ✓":"تم ✓","Remove all accessories":"إزالة كل الإكسسوارات","Puffie Shop":"متجر البافي","Eggs":"البيض","Room decor":"ديكور الغرفة","Spend earned coins on eggs, accessories and decor. Complete challenges to meet new Puffies.":"استخدم العملات المكتسبة لشراء البيض والإكسسوارات والديكور. أكمل التحديات لتقابل دمى جديدة.","Each egg has a guaranteed next friend. No duplicates or real-money purchases.":"لكل بيضة صديق محدد ومضمون. بلا تكرار أو مشتريات بأموال حقيقية.",
"Your player profile":"ملفك الشخصي","Local nickname · saved on this device":"اسم مستعار محفوظ على هذا الجهاز","Edit":"تعديل","Set name":"اختيار اسم","What’s new?":"ما الجديد؟","What's new!":"ما الجديد!","Saved progress":"التقدم المحفوظ","Progress stays on this browser and device.":"يُحفظ تقدمك على هذا المتصفح والجهاز.","Progress is available during this session only.":"تقدمك متاح خلال الجلسة الحالية فقط.","Games played":"الألعاب التي لعبتها","Closet":"الخزانة","Add Puffipop to iPhone":"إضافة بافي بوب إلى آيفون","Open Puffipop in Safari, tap Share, then choose Add to Home Screen. Your progress is device-local, not synced to an account.":"افتح بافي بوب في سفاري، واضغط مشاركة ثم إضافة إلى الشاشة الرئيسية. تقدمك محفوظ على جهازك وليس في حساب متزامن.","Back home":"العودة للرئيسية",
"Rename":"تغيير الاسم","Rename your Puffie":"غيّر اسم دميتك","What should we call you?":"بماذا نناديك؟","Choose a nickname, not your real name.":"اختر اسمًا مستعارًا بدلًا من اسمك الحقيقي.","You can rename this friend whenever you like.":"يمكنك تغيير اسم دميتك في أي وقت.","Nickname":"الاسم المستعار","Save name":"حفظ الاسم","Cancel":"إلغاء","Maybe later":"لاحقًا","Name saved!":"تم حفظ الاسم!",
"Garden Egg":"بيضة الحديقة","Dream Egg":"بيضة الأحلام","Picnic Egg":"بيضة النزهة","Pond Egg":"بيضة البركة","Buy with earned coins, then finish scored games.":"اشترِ بالعملات المكتسبة ثم أكمل الألعاب بنتيجة.","Finish scored games to earn this egg.":"أكمل الألعاب بنتيجة لتحصل على البيضة.","Find all six pairs in Puffie Picnic.":"اعثر على الأزواج الستة في نزهة البافي.","Score at least 6 in Lily Hop.":"حقق ٦ نقاط على الأقل في قفز الزنابق.","Ready to hatch!":"جاهزة للفقس!","Hatch egg":"افقس البيضة","Next friend:":"الصديق التالي:","Buy":"شراء","Play":"العب","PLAY":"العب","Play!":"العب!","Complete":"مكتمل","Collection complete!":"اكتملت المجموعة!","Egg added to your nursery!":"تمت إضافة البيضة إلى الحضانة!","Not enough coins yet!":"لا توجد عملات كافية!",
"Starter":"بداية","Common":"عادي","Uncommon":"غير شائع","Rare":"نادر","Epic":"ملحمي","Legendary":"أسطوري","Mythic":"خرافي","Hatch to unlock":"افقس البيض لفتحها","About":"نبذة","♥ Selected":"♥ محددة","Select":"اختر","A new Puffie!":"دمية جديدة!","Back to collection":"العودة للمجموعة","Choose":"اختر",
"Rose bow":"فيونكة وردية","Star crown":"تاج النجوم","Sunny hat":"قبعة الشمس","Party hat":"قبعة الحفلة","Round specs":"نظارة دائرية","Sunny shades":"نظارة شمسية","Music ears":"سماعات موسيقية","Cozy scarf":"وشاح دافئ","Velvet bow":"فيونكة مخملية","Blossom clip":"مشبك زهرة","Tropical clip":"مشبك استوائي","Twinkle stars":"نجوم لامعة","Little hearts":"قلوب صغيرة","Gold star pin":"مشبك نجمة ذهبية","Strawberry walls":"جدران الفراولة","Lavender walls":"جدران اللافندر","Mint walls":"جدران النعناع","Cloud walls":"جدران الغيوم","Candy rug":"سجادة الحلوى","Cloud rug":"سجادة الغيوم","Buttercup rug":"سجادة الزبدة","Mint rug":"سجادة النعناع","Equip":"ارتداء","Equipped":"مُستخدم","Owned":"مملوك","Remove":"إزالة","Reset":"إعادة ضبط","Size":"الحجم","Rotate":"التدوير","Drag to move · drag corner to resize":"اسحب للتحريك · اسحب الزاوية لتغيير الحجم","Equip an accessory below to move, resize and rotate it.":"اختر إكسسوارًا لتحريكه وتغيير حجمه وتدويره.",
"Berry Catch":"صيد الفراولة","Cake Stack":"برج الكعك","Cloud Jump":"قفز الغيوم","Lily Hop":"قفز الزنابق","Bubble Pop":"فرقعة الفقاعات","Plushie Dash":"سباق الدمى","Sweet Sudoku":"سودوكو الحلوى","Puffie Merge":"دمج الدمى","Puffie Art":"فن البافي","Puffie Picnic":"نزهة البافي",
"Drag Mimi and her basket to catch falling strawberries.":"اسحب ميمي وسلتها لالتقاط الفراولة المتساقطة.","Tap to stack the moving cake layers. Line each one up with the layer below!":"اضغط لتكديس طبقات الكعك المتحركة فوق بعضها.","Bounce across the clouds! Drag left or right to steer and land on the next cloud.":"اقفز بين الغيوم! اسحب يمينًا أو يسارًا للتحكم والهبوط على الغيمة التالية.","Choose the next lily pad and jump across the sparkling pond. Avoid sinking pads!":"اختر ورقة الزنبق التالية واقفز عبر البركة. تجنب الأوراق الغارقة!","Pop as many bubbles as you can before time runs out.":"فرقع أكبر عدد ممكن من الفقاعات قبل انتهاء الوقت.","Move left or right, jump over toy blocks, and collect stars. Three lives!":"تحرك يمينًا ويسارًا واقفز فوق المكعبات واجمع النجوم. لديك ثلاث محاولات!","Fill every row, column and 2×3 box with the numbers 1 to 6.":"املأ كل صف وعمود ومربع ٢×٣ بالأرقام من ١ إلى ٦.","Aim and drop tiny Puffies. Matching Puffies combine into a bigger friend!":"صوّب وأسقط الدمى الصغيرة. تندمج الدمى المتطابقة لتصبح أكبر!","Choose a color and paint the matching numbered squares.":"اختر لونًا ولوّن المربعات المرقمة المطابقة.","Flip two picnic cards at a time. Find all six matching pairs before time runs out!":"اقلب بطاقتين في كل مرة واعثر على الأزواج الستة قبل انتهاء الوقت!",
"Score":"النقاط","Time":"الوقت","Best":"الأفضل","Moves":"الحركات","Painted":"المُلوّن","Layers":"الطبقات","Stack layer":"كدّس طبقة","Jump ↑":"اقفز ↑","Drag to steer":"اسحب للتحكم","You fell into the clouds!":"سقطت بين الغيوم!","Out of lives":"انتهت المحاولات","lives left":"محاولات متبقية","Pop bubble":"فرقع الفقاعة","Pop!":"فرقعة!","Next":"التالي","Slide to aim · tap to drop":"اسحب للتصويب · اضغط للإسقاط","Finish game":"إنهاء اللعبة","Not quite — check the row and box.":"ليس صحيحًا — تحقق من الصف والمربع.","Choose a color and paint the matching squares.":"اختر لونًا ولوّن المربعات المطابقة.","Find the matching pairs!":"اعثر على الأزواج المتطابقة!","New high score!":"رقم قياسي جديد!","Good game!":"أحسنت!","An egg is ready to hatch!":"بيضة جاهزة للفقس!","+1 egg progress":"+١ تقدم البيضة","Play again":"العب مرة أخرى","Back to Arcade":"العودة للألعاب",
"New update available!":"تحديث جديد متاح!","View":"عرض","A new update!":"تحديث جديد!","Update now":"حدّث الآن","Let's play!":"لنلعب!","Later":"لاحقًا","Your Puffies, outfits and coins stay on this device.":"تبقى دماك وملابسك وعملاتك على هذا الجهاز.","Checking update...":"جارٍ التحقق من التحديث...","Updating…":"جارٍ التحديث…","Try update again":"أعد محاولة التحديث","Try again":"حاول مجددًا","Finish your mini-game first!":"أنهِ لعبتك أولًا!",
"Strawberry bunny":"أرنب الفراولة","Sweet cow":"بقرة لطيفة","Sleepy kitty":"قطة نعسانة","Mint frog":"ضفدع النعناع","Little penguin":"بطريق صغير","Peach dog":"كلب الخوخ","Buttercup duck":"بطة صفراء","Bubblegum axolotl":"أكسولوتل وردي","Mint dinosaur":"ديناصور النعناع","Apricot fox":"ثعلب المشمش","Blush bunny":"أرنب وردي","Glitter frost seal":"فقمة ثلجية لامعة","Glitter stardust bear":"دب غبار النجوم اللامع",
"Cheerful, kind and full of energy.":"مرح ولطيف ومليء بالطاقة.","Playful, friendly and a little clumsy.":"مرح وودود وقليلًا ما يتعثر.","Calm, imaginative and loves the stars.":"هادئ ومبدع ويحب النجوم.","Curious, chill and loves exploring.":"فضولي ويحب الاستكشاف.","Gentle, loyal and just a little shy.":"لطيف ومخلص وخجول قليلًا.","Brave, helpful and always ready to play.":"شجاع ومتعاون وجاهز للعب.","Collects little sunshine treasures.":"يجمع كنوز أشعة الشمس الصغيرة.","A curious friend from the lily ponds.":"صديق فضولي من برك الزنابق.","Loves tiny adventures.":"يحب المغامرات الصغيرة.","Makes the sweetest little discoveries.":"يكتشف أشياء لطيفة.","Always brings a little flower.":"يحمل زهرة صغيرة دائمًا.","Leaves a trail of magical shimmer.":"يترك أثرًا سحريًا لامعًا.","A little friend from the starry sky.":"صديق صغير من السماء المرصعة بالنجوم."
};
function tr(value){if(state.lang!=="ar")return value;let s=String(value),trim=s.trim();if(!trim)return s;
 let translated=AR[trim];if(translated)return s.replace(trim,translated);
 let out=trim.replace(/^Hello,\s*Puffie friend!$/,"مرحبًا، صديق البافي!").replace(/^Hello,\s*/,"مرحبًا، ").replace(/^Level (\d+)$/,"المستوى $1").replace(/^(\d+) of (\d+) (?:friends )?collected$/,"$1 من $2 دمى مجمّعة").replace(/^(\d+) owned$/,"$1 مملوكة").replace(/^(\d+) accessories collected$/,"$1 إكسسوارات مجمّعة").replace(/^(\d+|\d+\/\d+) games$/,"$1 ألعاب").replace(/^(\d+\/\d+) challenges$/,"$1 تحديات").replace(/^(\d+\/\d+) pairs$/,"$1 أزواج").replace(/^(\d+\/\d+) squares completed$/,"$1 مربعات مكتملة").replace(/^(\d+)% painted$/,"$1% مُلوّن").replace(/^· Best (\d+)$/,"· الأفضل $1").replace(/^Score:\s*/,"النقاط: ").replace(/coins$/,"عملات").replace(/^Choose /,"اختر ").replace(/^Buy ·/,"شراء ·").replace(/^VERSION /,"الإصدار ").replace(/^Puffipop v([\d.]+) is ready to explore\.$/,"بافي بوب $1 جاهز للاستكشاف.").replace(/^Puffipop · Version ([\d.]+) public beta$/,"بافي بوب · الإصدار $1 التجريبي").replace(/^Card (\d+)$/,"بطاقة $1").replace(/^(\d+)s$/,"$1 ث").replace(/^([\s♥♡]*)lives left$/,"$1 محاولات متبقية").replace(/ selected!$/," تم اختياره!").replace(/ unlocked!$/," تم فتحه!");
 for(let e of EGGS){if(out.startsWith(e.desc+" ·"))out=out.replace(e.desc,AR[e.desc]);}
 return s.replace(trim,out);
}
function localize(root){if(state.lang!=="ar"||!root)return;
 let walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement?.closest(".name-tag,.pet-name,.player-name,.puff-card h3,.puff-picker,.developer-credit,.brand-credit,script,style,input")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
 let nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);for(let n of nodes){let v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}
 for(let el of root.querySelectorAll?.("[aria-label]")||[]){let raw=el.getAttribute("aria-label"),v=tr(raw);if(v!==raw)el.setAttribute("aria-label",v)}
}
function localizeNav(){let labels={home:"Home",arcade:"Arcade",collection:"Puffies",room:"Room",shop:"Shop"};document.querySelectorAll(".nav button").forEach(b=>{let n=[...b.childNodes].find(n=>n.nodeType===3&&n.nodeValue.trim());if(n)n.nodeValue=tr(labels[b.dataset.page]);})}
window.puffipopTranslate=tr;window.puffipopLocalize=localize;
const translationWatcher=new MutationObserver(changes=>{if(state.lang!=="ar")return;for(let change of changes){for(let n of change.addedNodes){if(n.nodeType===1)localize(n);else if(n.nodeType===3&&!n.parentElement?.closest(".name-tag,.pet-name,.player-name,.puff-card h3,.puff-picker,.developer-credit,.brand-credit")){let v=tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v}}}});
translationWatcher.observe(document.body,{childList:true,subtree:true});

const testSprite=new Image();testSprite.onload=()=>{spriteReady=true;if(page!=="game")render()};testSprite.src="puffies.png";
render();
replaceIcons(document.querySelector(".nav"));localizeNav();
window.puffipopGameActive=()=>Boolean(run);
window.puffipopToast=toast;
