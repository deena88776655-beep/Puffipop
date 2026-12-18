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
const games=[
 {id:"berry",name:"Berry Catch",host:"mimi",color:"#d7edc6",pos:"1% 33%",time:25,rule:"Drag Mimi and her basket to catch falling strawberries.",emoji:"🍓"},
 {id:"cake",name:"Cake Stack",host:"moochi",color:"#f7d2e5",pos:"50% 33%",time:0,rule:"Tap to stack the moving cake layers. Line each one up with the layer below!",emoji:"🍰"},
 {id:"cloud",name:"Cloud Jump",host:"luna",color:"#e5dcfc",pos:"99% 33%",time:25,rule:"Tap the glowing cloud to jump to it before time runs out.",emoji:"☁️"},
 {id:"lily",name:"Lily Hop",host:"boba",color:"#d9efcd",pos:"1% 85%",time:25,rule:"Tap the glowing lily pad before it sinks. You have three lives!",emoji:"🪷"},
 {id:"bubble",name:"Bubble Pop",host:"poyo",color:"#d4e7fb",pos:"50% 85%",time:25,rule:"Pop as many bubbles as you can before time runs out.",emoji:"🫧"},
 {id:"dash",name:"Plushie Dash",host:"nori",color:"#ffe5bd",pos:"99% 85%",time:30,rule:"Swipe left or right to collect stars and dodge toy blocks. Three lives!",emoji:"🌟"}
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
const init=()=>({coins:250,xp:0,owned:["mimi"],selected:"mimi",high:{},decor:["pink","rose"],wall:"pink",rug:"rose",accessories:[],outfits:{},placements:{},eggProgress:0,played:0,achievements:[]});
let state=init(),storage=true;
try{const raw=localStorage.getItem("puffipop-v1");if(raw){let saved=JSON.parse(raw);if(saved&&Array.isArray(saved.owned)&&typeof saved.coins==="number"){state={...state,...saved};if(!state.owned.includes(state.selected))state.selected="mimi"}}}catch{storage=false}
let page="home",shopTab="eggs",wardTab="all",wardPuff=state.selected,editId=null,drag=null,hatched=null,run=null,raf=0,toastId=0,spriteReady=false;
const EGG_GOAL=3;
state.placements=state.placements||{};state.eggProgress=Math.max(0,Math.min(EGG_GOAL,Number(state.eggProgress)||0));
const pet=id=>puffies.find(p=>p.id===id)||puffies[0];
const game=id=>games.find(g=>g.id===id);
const item=id=>accessories.find(a=>a.id===id);
const persist=()=>{try{localStorage.setItem("puffipop-v1",JSON.stringify(state))}catch{storage=false}$("#coins").textContent=state.coins.toLocaleString()};
const toast=t=>{const el=$("#toast");el.textContent=t;el.classList.add("show");clearTimeout(toastId);toastId=setTimeout(()=>el.classList.remove("show"),2200)};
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
 return '<div class="sprite '+(spriteReady?"":"fallback")+(editor?" editable-sprite":"")+'" data-pet="'+p.id+'" role="'+(editor?"group":"img")+'" aria-label="'+p.name+'" style="--pos:'+p.pos+';--oldpos:'+p.oldpos+'"><div class="art"></div>'+Object.values(outfit).map(key=>{
   let a=item(key);if(!a)return "";
   let q=placement(p.id,a.id),style=posStyle(q);
   return editor?'<button type="button" class="acc custom-acc editor-acc'+(editId===a.id?" selected":"")+'" data-edit="'+a.id+'" aria-label="Move '+a.name+'" aria-pressed="'+(editId===a.id)+'" style="'+style+'"><span class="acc-icon">'+a.icon+'</span><span class="resize-grip" aria-hidden="true">↘</span></button>':'<span class="acc custom-acc" style="'+style+'">'+a.icon+'</span>'
 }).join("")+'</div>'
}
function equippedIds(){return Object.values(state.outfits[wardPuff]||{}).filter(id=>item(id))}
function ensureEdit(){let ids=equippedIds();if(!ids.includes(editId))editId=ids[0]||null}
function editControls(){
 if(!editId)return '<div class="editor-empty">Equip an accessory below to move, resize and rotate it.</div>';
 let a=item(editId),p=placement(wardPuff,editId);
 return '<div class="edit-picker" aria-label="Select an accessory to adjust">'+equippedIds().map(id=>'<button class="'+(id===editId?"active":"")+'" data-edit-pick="'+id+'">'+item(id).icon+' '+item(id).name+'</button>').join("")+'</div><div class="editor-controls"><div class="editor-title"><div><strong>'+a.name+'</strong><small>Drag to move · drag corner to resize</small></div><button class="btn ghost small reset-placement" data-reset-placement>Reset</button></div><label class="adjust-row" for="acc-size"><span>Size</span><input id="acc-size" type="range" min="40" max="220" step="1" value="'+Math.round(p.scale*100)+'" data-adjust="scale"><output id="acc-size-value">'+Math.round(p.scale*100)+'%</output></label><label class="adjust-row" for="acc-angle"><span>Rotate</span><input id="acc-angle" type="range" min="-180" max="180" step="1" value="'+Math.round(p.angle)+'" data-adjust="angle"><output id="acc-angle-value">'+Math.round(p.angle)+'°</output></label></div>';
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
 let remaining=puffies.filter(p=>!state.owned.includes(p.id)).length,ready=state.eggProgress>=EGG_GOAL;
 if(!remaining)return '<section class="egg-card complete"><div class="egg-illustration done-egg" aria-hidden="true">♡</div><div class="egg-info"><h2>Collection complete!</h2><p>All six Puffies are home.</p></div></section>';
 return '<section class="egg-card '+(ready?"ready ":"")+(compact?"compact":"")+'"><div class="egg-illustration" aria-hidden="true"><i></i><span>♡</span></div><div class="egg-info"><h2>'+(ready?"Your egg is ready!":"Puffie egg")+'</h2><p>'+(ready?"Meet your next new friend.":"Score in 3 completed mini-games to hatch a new friend.")+'</p><div class="egg-progress" aria-label="'+state.eggProgress+' of '+EGG_GOAL+' games">'+Array.from({length:EGG_GOAL},(_,i)=>'<span class="'+(i<state.eggProgress?"filled":"")+'"></span>').join("")+'</div><div class="egg-bottom"><small>'+state.eggProgress+'/'+EGG_GOAL+' games</small><button class="btn '+(ready?"pink":"primary")+' small" '+(ready?"data-hatch":'data-page="arcade"')+'>'+(ready?"Hatch egg":"Play")+'</button></div></div></section>';
}
function hatchEgg(){
 if(state.eggProgress<EGG_GOAL)return;
 let next=puffies.find(p=>!state.owned.includes(p.id));if(!next){toast("All Puffies collected!");return}
 state.eggProgress=0;state.owned.push(next.id);hatched=next.id;go("hatch");
}
function room(edit=true){let p=pet(state.selected),w=decor.find(d=>d.id===state.wall)||decor[0],r=decor.find(d=>d.id===state.rug)||decor[4];return '<div class="room-scene" style="--wall:'+w.color+';--rug:'+r.color+'"><div class="room-wall"></div><div class="room-floor"></div><div class="window"><i class="cloud"></i><i class="cloud"></i></div><div class="curtain left"></div><div class="curtain right"></div><div class="shelf">🪴 <span>📚</span> 🕯️</div><div class="frame">♡</div><div class="rug"></div><div class="room-puff"><button class="puff-btn" data-react aria-label="Play with '+p.name+'">'+sprite(p.id)+'</button><span class="name-tag">'+p.name+' ♡</span></div>'+(edit?'<button class="room-edit" data-page="wardrobe">🎀 Dress up</button>':"")+'</div>'}
function stop(){if(raf)cancelAnimationFrame(raf);raf=0;run=null}
function go(p){stop();page=p;if(p==="wardrobe"){wardPuff=state.selected;editId=null;ensureEdit()}render();window.scrollTo({top:0,behavior:"instant"})}
function render(){persist();document.querySelectorAll(".nav button").forEach(b=>{const active=b.dataset.page===page||((page==="wardrobe"||page==="hatch")&&b.dataset.page==="collection")||(page==="game"&&b.dataset.page==="arcade");b.classList.toggle("active",active);if(active)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
 if(page==="home"){
 main.innerHTML='<div class="welcome"><div><h1>Hello, Puffie friend!</h1><p class="sub">Tap your Puffie to say hello.</p></div><div class="level-badge">Level '+level()+'</div></div>'+room()+'<div class="xp"><span>Level '+level()+'</span><div class="xp-track"><div style="width:'+state.xp%100+'%"></div></div><span>'+state.xp%100+'/100 XP</span></div><button class="btn primary wide home-play" data-page="arcade">🎮 Play mini-games</button><div class="quickgrid"><button class="quick" data-page="wardrobe"><span class="em">🎀</span><span><strong>Dress up</strong><small>Make a cute outfit</small></span></button><button class="quick green" data-page="collection"><span class="em">🧸</span><span><strong>My Puffies</strong><small>'+state.owned.length+' of '+puffies.length+' collected</small></span></button></div>'+eggCard(true)+'<div class="section-head"><h2>Your favorites</h2><small>Personal bests</small></div><div class="cards">'+[games[0],games[4]].map(gameCard).join("")+'</div>';
 }else if(page==="arcade"){main.innerHTML='<h1>Little Arcade</h1><p class="sub">Play mini-games to earn coins and hatch your next Puffie.</p><div class="cards">'+games.map(gameCard).join("")+'</div>'}
 else if(page==="collection"){main.innerHTML='<h1>My Puffies</h1><p class="sub">'+state.owned.length+' of '+puffies.length+' friends collected</p>'+eggCard()+'<div class="section-head"><h2>Collection</h2><small>Every egg brings a new friend</small></div><div class="cards">'+puffies.map(puffCard).join("")+'</div><button class="btn primary wide" style="margin-top:17px" data-page="wardrobe">🎀 Open wardrobe</button>'}
 else if(page==="hatch"){let p=pet(hatched);main.innerHTML='<div class="hatch-screen card"><h1>A new Puffie!</h1><div class="hatch-art"><div class="hatch-shell egg-illustration" aria-hidden="true"><i></i><span>♡</span></div>'+sprite(p.id)+'</div><h2>'+p.name+' ♡</h2><p class="sub">'+p.species+'</p><p class="hatch-bio">'+p.bio+'</p><button class="btn primary wide" data-meet="'+p.id+'">Choose '+p.name+'</button><button class="btn ghost wide" data-page="collection">Back to collection</button></div>'}
 else if(page==="room"){main.innerHTML='<h1>My little room</h1><p class="sub">Choose colors and customize your cozy space.</p>'+room()+'<div class="section-head"><h2>Wallpaper</h2></div>'+decor.filter(d=>d.type==="wall").map(decorRow).join("")+'<div class="section-head"><h2>Rugs</h2></div>'+decor.filter(d=>d.type==="rug").map(decorRow).join("")}
 else if(page==="wardrobe"){ensureEdit();let current=pet(wardPuff),outfit=state.outfits[current.id]||{};let options=accessories.filter(a=>wardTab==="all"||a.slot===wardTab);main.innerHTML='<div class="game-top"><h1>Dress up</h1><button class="btn ghost small" data-page="collection">Done ✓</button></div><div class="wardrobe-preview editor-preview">'+sprite(current.id,true,true)+'<span class="name-tag">'+current.name+' ♡</span></div><div id="editor-adjustments">'+editControls()+'</div><div class="puff-picker" aria-label="Choose Puffie">'+puffies.filter(p=>state.owned.includes(p.id)).map(p=>'<button class="'+(p.id===wardPuff?"active":"")+'" data-wardpuff="'+p.id+'">'+p.name+'</button>').join("")+'</div><div class="section-head"><h2>Accessories</h2><small>'+state.accessories.length+' owned</small></div><div class="segmented">'+[["all","All"],["hat","Head"],["face","Face"],["neck","Neck"],["side","Pins"],["extra","Effects"]].map(([id,label])=>'<button class="'+(wardTab===id?"active":"")+'" data-wardtab="'+id+'">'+label+'</button>').join("")+'</div><div class="item-grid">'+options.map(a=>accessoryCard(a,true,outfit)).join("")+'</div><button class="btn ghost wide" data-clear-outfit style="margin-top:16px" '+(!Object.keys(outfit).length?"disabled":"")+'>Remove all accessories</button>'}
 else if(page==="shop"){main.innerHTML='<h1>Puffie Shop</h1><p class="sub">Spend your earned coins on accessories and decor. Hatch eggs to meet new Puffies.</p><div class="segmented">'+[["eggs","Eggs"],["accessories","Accessories"],["decor","Room decor"]].map(([id,label])=>'<button class="'+(shopTab===id?"active":"")+'" data-shop="'+id+'">'+label+'</button>').join("")+'</div>'+(shopTab==="eggs"?eggCard()+'<p class="egg-note">No coins needed. Every earned egg unlocks a Puffie you don’t own yet.</p>':shopTab==="accessories"?'<div class="item-grid">'+accessories.map(a=>accessoryCard(a,false,{})).join("")+'</div>':decor.map(decorRow).join(""))}
 else if(page==="settings"){main.innerHTML='<h1>Settings</h1><p class="sub">Puffipop · Version 1.3.0 public beta</p><button class="btn pink wide" style="margin:4px 0 10px" data-whats-new>✿ What’s new?</button><div class="listrow card"><div class="rowtext"><h3>Saved progress</h3><p>'+ (storage?"Progress stays on this browser and device.":"Progress is available during this session only.")+'</p></div>💾</div><div class="listrow card"><div class="rowtext"><h3>Games played</h3><p>'+state.played+' games</p></div>🎮</div><div class="listrow card"><div class="rowtext"><h3>Closet</h3><p>'+state.accessories.length+' accessories collected</p></div>🎀</div><div class="card install-info"><strong>Add Puffipop to iPhone</strong><p style="margin-top:7px">Open Puffipop in Safari, tap Share, then choose Add to Home Screen. Your progress is device-local, not synced to an account.</p></div><button class="btn primary wide" style="margin-top:15px" data-page="home">Back home</button>'}
}
function gameCard(g){return '<button class="game-card" data-game="'+g.id+'"><div class="game-thumb" style="--gamepos:'+g.pos+';background-color:'+g.color+'"><span class="playBadge">PLAY</span></div><div class="game-detail"><strong>'+g.name+'</strong><small>'+pet(g.host).name+' · Best '+(state.high[g.id]||0)+'</small></div></button>'}
function puffCard(p){let owned=state.owned.includes(p.id);return '<div class="card puff-card" style="background:linear-gradient('+p.color+',#fffaf7)"><span class="tag">'+p.rarity+'</span><div class="'+(owned?"":"locked")+'" style="width:100%;display:grid;justify-items:center;margin-top:13px">'+sprite(p.id,owned)+'</div><h3>'+p.name+'</h3><div class="species">'+p.species+'</div>'+(owned?'<button class="btn pink" '+(state.selected===p.id?"disabled":'data-select="'+p.id+'"')+'>'+(state.selected===p.id?"♥ Selected":"Select")+'</button>':'<div class="locked-egg-label">🥚 Hatch to unlock</div>')+'<button class="btn ghost small" style="margin-top:7px" data-profile="'+p.id+'">About '+p.name+'</button></div>'}
function accessoryCard(a,inWardrobe,outfit){let own=state.accessories.includes(a.id),equipped=outfit[a.slot]===a.id;return '<div class="card item-card '+(equipped?"equipped":"")+'"><span class="item-icon">'+a.icon+'</span><h3>'+a.name+'</h3><button class="btn small '+(own?"pink":"gold")+'" '+(own&&!inWardrobe?"disabled":'data-accessory="'+a.id+'"')+'>'+(equipped?"Remove":own?(inWardrobe?"Equip":"Owned"):"★ "+a.price)+'</button></div>'}
function decorRow(d){let own=state.decor.includes(d.id),on=state[d.type]===d.id;return '<div class="listrow card"><span class="swatch" style="background:'+d.color+'"></span><div class="rowtext"><h3>'+d.name+'</h3></div><button class="btn small '+(own?"pink":"gold")+'" '+(on?"disabled":'data-decor="'+d.id+'"')+'>'+(on?"Equipped":own?"Equip":"★ "+d.price)+'</button></div>'}
function buyAccessory(id){let a=item(id);if(!a)return;let owned=state.accessories.includes(id);if(!owned){if(state.coins<a.price){toast("Not enough coins yet!");return}state.coins-=a.price;state.accessories.push(id);toast(a.name+" unlocked!")}if(page==="wardrobe"){let o=state.outfits[wardPuff]||{};if(o[a.slot]===id){delete o[a.slot];if(editId===id)editId=null}else{o[a.slot]=id;editId=id}state.outfits[wardPuff]=o;ensureEdit();}render()}
function equipDecor(id){let d=decor.find(d=>d.id===id);if(!d)return;if(!state.decor.includes(id)){if(state.coins<d.price){toast("Not enough coins yet!");return}state.coins-=d.price;state.decor.push(id)}state[d.type]=id;render()}
function react(btn){btn.classList.remove("bounce");void btn.offsetHeight;btn.classList.add("bounce");const e=document.createElement("span");e.className="bubble-reaction";e.textContent=["♡","♥","💕","✿"][Math.floor(Math.random()*4)];btn.append(e);setTimeout(()=>e.remove(),900)}
function launch(id){stop();let g=game(id);if(!g)return;page="game";document.querySelectorAll(".nav button").forEach(b=>b.classList.toggle("active",b.dataset.page==="arcade"));
 main.innerHTML='<div class="game-top"><button class="icon-btn" data-page="arcade" aria-label="Back to arcade">‹</button><h1>'+g.name+'</h1><span style="width:40px"></span></div><div class="scorebar"><div class="scorebox">Score<strong id="score">0</strong></div><div class="scorebox">'+(g.time?"Time":"Layers")+'<strong id="time">'+(g.time?g.time+"s":"0")+'</strong></div><div class="scorebox">Best<strong id="best">'+(state.high[id]||0)+'</strong></div></div><div class="arena '+id+'" id="arena">'+intro(g)+'</div><p class="gamehelp">'+g.rule+'</p><div id="gamecontrols"></div>';
 window.scrollTo({top:0,behavior:"instant"})
}
function intro(g){return '<div class="game-overlay">'+sprite(g.host)+'<h2>'+g.name+'</h2><p>'+g.rule+'</p><button class="btn primary" data-start="'+g.id+'">Play!</button></div>'}
function scene(id){if(id==="berry")return '<div class="scene-deco"><span style="left:-8%;bottom:21%;font-size:100px">🌳</span><span style="right:-8%;bottom:21%;font-size:100px">🌳</span><span style="left:4%;bottom:1%">🌷</span><span style="right:4%;bottom:2%">🌼</span><span style="left:29%;top:9%">☁️</span></div>';if(id==="cake")return '<div class="scene-deco"><span style="top:6%;left:6%">🧁</span><span style="top:6%;right:6%">🍒</span></div><div class="plate"></div>';if(id==="cloud")return '<div class="scene-deco"><span style="left:4%;top:5%">☁️</span><span style="right:7%;top:15%">⭐</span><span style="left:17%;bottom:2%">🌈</span></div>';if(id==="lily")return '<div class="scene-deco"><span style="left:3%;top:5%">🌸</span><span style="right:4%;bottom:4%">🪷</span></div>';if(id==="dash")return '<div class="runner-road"></div><div class="scene-deco"><span style="left:-7%;top:6%">🏠</span><span style="right:-8%;top:6%">🏠</span></div>';return ''}
function start(id){stop();let g=game(id),a=$("#arena");if(!g||!a)return;
 run={id,g,a,start:performance.now(),last:performance.now(),score:0,x:50,spawn:0,items:[],lives:3,lane:1,layers:[],moving:null,hop:0,lastHop:0};a.innerHTML=scene(id);if(id==="bubble"||id==="cake")a.insertAdjacentHTML("beforeend",'<div class="game-mascot '+id+'-mascot">'+sprite(g.host)+'</div>');a.onpointermove=null;a.onpointerdown=null;a.onpointerup=null;
 $("#score").textContent=0;$("#time").textContent=g.time?g.time+"s":"0"; $("#gamecontrols").innerHTML="";if(id==="lily"||id==="dash")a.insertAdjacentHTML("beforeend",'<div id="lives" class="life-counter" aria-label="3 lives">♥ ♥ ♥</div>');
 if(id==="berry"){a.insertAdjacentHTML("beforeend",'<div class="basket">'+sprite(g.host)+'<div class="basketemoji">🧺</div></div>');const move=e=>{if(!run||run.id!=="berry")return;let r=a.getBoundingClientRect();run.x=Math.max(12,Math.min(88,(e.clientX-r.left)/r.width*100));a.querySelector(".basket").style.left=run.x+"%"};a.onpointerdown=e=>{a.setPointerCapture?.(e.pointerId);move(e)};a.onpointermove=move;controlButtons("berry")}
 if(id==="bubble"){for(let i=0;i<4;i++)spawnBubble()}
 if(id==="cake"){run.layers=[{x:19,w:62}];drawLayer(19,62,23,"#f4b0cf");newLayer();a.onpointerdown=()=>{if(run?.id==="cake")placeLayer()};$("#gamecontrols").innerHTML='<button class="btn primary wide" data-stack>Stack layer</button>'}
 if(id==="cloud"||id==="lily"){a.insertAdjacentHTML("beforeend",'<div class="hop-tile" style="left:35%">'+(id==="cloud"?"☁️":"🪷")+'</div><div class="runner" style="left:50%;bottom:28%">'+sprite(g.host)+'</div>');makeHop()}
 if(id==="dash"){a.insertAdjacentHTML("beforeend",'<div class="runner" style="left:50%">'+sprite(g.host)+'</div>');let down=0;a.onpointerdown=e=>{down=e.clientX;a.setPointerCapture?.(e.pointerId)};a.onpointerup=e=>{if(!run||run.id!=="dash")return;let delta=e.clientX-down;if(Math.abs(delta)>12)moveDash(delta>0?1:-1);else {let r=a.getBoundingClientRect(),target=Math.round((e.clientX-r.left)/r.width*2);moveDash(Math.sign(target-run.lane));}};controlButtons("dash")}
 raf=requestAnimationFrame(tick)
}
function controlButtons(id){$("#gamecontrols").innerHTML='<div class="gamecontrols"><button class="btn primary" data-move="-1" aria-label="Move left">←</button><button class="btn primary" data-move="1" aria-label="Move right">→</button></div>'}
function score(n){if(!run)return;run.score+=n;$("#score").textContent=run.score}
function spawnBubble(){if(!run||run.id!=="bubble")return;let r=run,e=document.createElement("button");e.className="bubble-target";e.setAttribute("aria-label","Pop bubble");let colors=["#efaed8","#a8dbf7","#b6e6bc","#f7db8d","#d1b4f2"];let x=12+Math.random()*76,y=12+Math.random()*68;e.style.cssText="left:"+x+"%;top:"+y+"%;--b:"+colors[Math.floor(Math.random()*colors.length)];e.textContent=Math.random()<.2?"♡":"";e.onclick=()=>{if(run!==r||!e.isConnected)return;e.remove();score(1);spawnBubble()};r.a.append(e)}
function drawLayer(x,w,bottom,color){let e=document.createElement("div");e.className="cake-layer";e.style.cssText="left:"+x+"%;width:"+w+"%;bottom:"+bottom+"px;--icing:"+color;run.a.append(e);return e}
function newLayer(){let r=run,p=r.layers[r.layers.length-1],w=p.w,colors=["#eab2ca","#f3d78c","#c9afe9","#b3dfbe"];r.moving={w,x:0,dir:1,el:drawLayer(0,w,23+r.layers.length*25,colors[r.layers.length%4])}}
function placeLayer(){let r=run;if(!r||r.id!=="cake")return;let m=r.moving,p=r.layers[r.layers.length-1],l=Math.max(m.x,p.x),rr=Math.min(m.x+m.w,p.x+p.w),w=rr-l;if(w<5){finish();return}if(Math.abs(m.x-p.x)<2){l=p.x;w=p.w}m.el.style.left=l+"%";m.el.style.width=w+"%";r.layers.push({x:l,w});score(1);$("#time").textContent=r.score;if(r.score>=Math.min(10,Math.floor((r.a.clientHeight-65)/25))){finish();return}newLayer()}
function makeHop(){let r=run;if(!r||!["cloud","lily"].includes(r.id))return;r.a.querySelectorAll(".target").forEach(t=>t.remove());const e=document.createElement("button");e.className="hop-tile target";let x=[5,35,65][Math.floor(Math.random()*3)],limit=r.id==="lily"?Math.max(620,1600-r.score*55):Math.max(1000,2200-r.score*55);e.style.left=x+"%";e.textContent=r.id==="lily"?"🪷":"☁️";e.setAttribute("aria-label","Jump to "+(r.id==="lily"?"lily pad":"cloud"));e.onclick=()=>{if(run!==r||!e.isConnected)return;r.a.querySelector(".runner").style.left=x+15+"%";r.a.querySelector(".runner").animate([{transform:"translateX(-50%) translateY(0)"},{transform:"translateX(-50%) translateY(-28px)"},{transform:"translateX(-50%) translateY(0)"}],{duration:340});score(1);makeHop()};r.a.append(e);r.lastHop=performance.now();r.hop=limit}
function moveDash(delta){if(!run||run.id!=="dash")return;run.lane=Math.max(0,Math.min(2,run.lane+delta));run.a.querySelector(".runner").style.left=(20+30*run.lane)+"%"}
function moveBerry(delta){if(!run||run.id!=="berry")return;run.x=Math.max(12,Math.min(88,run.x+delta*14));run.a.querySelector(".basket").style.left=run.x+"%"}
function loseLife(){if(!run)return;run.lives--;if($("#lives")){$("#lives").textContent="♥ ".repeat(run.lives)+"♡ ".repeat(3-run.lives);$("#lives").setAttribute("aria-label",run.lives+" lives")};toast("♥ ".repeat(Math.max(0,run.lives))+(run.lives===0?"Out of lives":"lives left"));if(run.lives<=0)finish()}
function tick(now){let r=run;if(!r)return;let dt=Math.min(40,now-r.last);r.last=now;
 if(r.g.time){let sec=r.g.time-(now-r.start)/1000;$("#time").textContent=Math.max(0,Math.ceil(sec))+"s";if(sec<=0){finish();return}}
 if(r.id==="berry"){r.spawn+=dt;if(r.spawn>Math.max(330,660-r.score*8)){r.spawn=0;let el=document.createElement("div"),x=10+Math.random()*80;el.className="fruit";el.textContent="🍓";el.style.left=x+"%";r.a.append(el);r.items.push({el,x,y:-15})}r.items=r.items.filter(o=>{o.y+=dt*(.115+Math.min(.10,r.score*.003));o.el.style.top=o.y+"px";if(o.y>=r.a.clientHeight-45&&o.y<r.a.clientHeight-10&&Math.abs(o.x-r.x)<14){o.el.remove();score(1);return false}if(o.y>r.a.clientHeight+20){o.el.remove();return false}return true})}
 if(r.id==="cake"){const m=r.moving;if(m){m.x+=m.dir*dt*(.048+r.score*.008);if(m.x>100-m.w){m.x=100-m.w;m.dir=-1}if(m.x<0){m.x=0;m.dir=1}m.el.style.left=m.x+"%"}}
 if(r.id==="cloud"||r.id==="lily"){if(now-r.lastHop>r.hop){if(r.id==="lily"){loseLife();if(!run)return}makeHop()}}
 if(r.id==="dash"){r.spawn+=dt;if(r.spawn>Math.max(350,650-r.score*5)){r.spawn=0;let lane=Math.floor(Math.random()*3),good=Math.random()<.65,e=document.createElement("div");e.className="obstacle";e.textContent=good?"⭐":"🧱";e.style.left=(20+30*lane)+"%";r.a.append(e);r.items.push({el:e,y:10,lane,good})}r.items=r.items.filter(o=>{o.y+=dt*.035;o.el.style.top=o.y+"%";if(o.y>76&&o.y<91&&o.lane===r.lane){o.el.remove();if(o.good)score(1);else loseLife();return false}if(o.y>105){o.el.remove();return false}return true});if(!run)return}
 raf=requestAnimationFrame(tick)}
function finish(){if(!run)return;let r=run,id=r.id,points=r.score,a=r.a,reward=(id==="cake"?points*9:points*3)+5,old=state.high[id]||0,best=points>old;state.coins+=reward;state.xp+=points*3+5;state.played++;let eggAdded=points>0&&state.owned.length<puffies.length&&state.eggProgress<EGG_GOAL;if(eggAdded)state.eggProgress++;state.high[id]=Math.max(old,points);if($("#best"))$("#best").textContent=state.high[id];stop();a.onpointerdown=null;a.onpointermove=null;a.onpointerup=null;persist();$("#gamecontrols").innerHTML="";a.innerHTML='<div class="game-overlay">'+sprite(r.g.host)+'<h2>'+(best?"New high score!":"Good game!")+'</h2><p>Score: <strong>'+points+'</strong> · ★ +'+reward+' coins</p>'+ (eggAdded?'<p class="result-egg">🥚 '+(state.eggProgress>=EGG_GOAL?'Your egg is ready to hatch!':'+1 egg progress · '+state.eggProgress+'/'+EGG_GOAL)+'</p>':'')+(state.eggProgress>=EGG_GOAL&&state.owned.length<puffies.length?'<button class="btn pink" data-hatch>Hatch egg</button>':'')+'<button class="btn primary" data-start="'+id+'">Play again</button><button class="btn ghost" data-page="arcade">Back to Arcade</button></div>'}
document.addEventListener("click",e=>{let b=e.target.closest("button");if(!b||b.disabled)return;let d=b.dataset;
 if("react" in d)react(b);else if(d.page)go(d.page);else if(d.game)launch(d.game);else if(d.start)start(d.start);else if("hatch" in d)hatchEgg();else if(d.meet){if(state.owned.includes(d.meet)){state.selected=d.meet;go("home")}}else if(d.select){if(state.owned.includes(d.select)){state.selected=d.select;render();toast(pet(d.select).name+" selected!")}}else if(d.shop){shopTab=d.shop;render()}else if(d.decor)equipDecor(d.decor);else if(d.accessory)buyAccessory(d.accessory);else if(d.wardpuff){wardPuff=d.wardpuff;editId=null;render()}else if(d.editPick||d.edit)selectEdit(d.editPick||d.edit);else if("resetPlacement" in d){if(editId){delete state.placements[wardPuff]?.[editId];syncEditor();persist()}}else if(d.wardtab){wardTab=d.wardtab;render()}else if("clearOutfit" in d){state.outfits[wardPuff]={};editId=null;render()}else if(d.profile){let p=pet(d.profile);toast(p.bio)}else if("stack" in d)placeLayer();else if(d.move){if(run?.id==="berry")moveBerry(Number(d.move));else moveDash(Number(d.move))}});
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
document.addEventListener("keydown",e=>{if(!run)return;if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();let delta=e.key==="ArrowLeft"?-1:1;run.id==="berry"?moveBerry(delta):moveDash(delta)}else if(e.key===" "&&run.id==="cake"){e.preventDefault();placeLayer()}});
const testSprite=new Image();testSprite.onload=()=>{spriteReady=true;if(page!=="game")render()};testSprite.src="puffies.png";
render();
window.puffipopGameActive=()=>Boolean(run);
window.puffipopToast=toast;
