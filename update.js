"use strict";
(() => {
 const RELEASE = {"version": "1.7.0", "title": "The Puffie Care Update", "notes": ["Your v1.6 progress is preserved.", "Puffie images and arcade covers are restored.", "Win four mini-games to earn a Dream Egg. Rare friends are much harder to find.", "Care for individual Puffies, age them up, and optionally make Glow or Mega Glow friends.", "New inventory, random coloring pages and downloadable save backups.", "More furniture and accessories.", "Original music, sound effects and a guide to each egg’s possible Puffies and rarity chances."]};
 const KEY="puffipop-seen-release";
 const web=location.protocol==="https:"||location.hostname==="localhost"||location.hostname==="127.0.0.1";
 let registration=null, pending=null, dismissedVersion=null, deferredRelease=null, autoPrompted=null, checking=false, applying=false;
 const root=document.createElement("div");root.id="update-ui";root.innerHTML='<aside id="update-banner" hidden role="status" class="update-banner"><div class="update-icon" aria-hidden="true">✿</div><div class="update-copy"><strong id="update-heading">New update available!</strong><p id="update-detail"></p></div><button class="btn primary small" id="update-open">View</button><button class="update-close" id="update-dismiss" aria-label="Dismiss update notice">×</button></aside><div id="release-overlay" hidden class="release-overlay"><section class="release-dialog" role="dialog" aria-modal="true" aria-labelledby="release-title"><div class="release-star" aria-hidden="true">☆</div><button type="button" class="update-close release-close" id="release-close" aria-label="Close update details">×</button><span class="release-version" id="release-version"></span><h2 id="release-title"></h2><ul id="release-notes"></ul><button class="btn primary wide" id="release-action"></button><button class="btn ghost wide" id="release-later">Later</button><p class="release-local">Your Puffies, outfits and coins stay on this device.</p></section></div>';
 document.body.append(root);
 const $=id=>document.getElementById(id);
 const activeGame=()=>window.puffipopGameActive?.()===true;
 const tr=s=>window.puffipopTranslate?.(s)||s;
 const current = () => {try{return localStorage.getItem(KEY)}catch{return null}};
 const markSeen=()=>{try{localStorage.setItem(KEY,RELEASE.version)}catch{}};
 const valid=r=>r&&typeof r.version==="string"&&/^\d+\.\d+\.\d+$/.test(r.version)&&typeof r.title==="string"&&Array.isArray(r.notes);
 const newer=(a,b)=>{let x=a.split(".").map(Number),y=b.split(".").map(Number);for(let i=0;i<3;i++){if(x[i]!==y[i])return x[i]>y[i]}return false};
 let priorFocus=null, modalMode="current";
 function banner(){
  if(!pending||dismissedVersion===pending.version||activeGame()){$("update-banner").hidden=true;return}
  $("update-heading").textContent="New update available!";
  $("update-detail").textContent="Puffipop v"+pending.version+" is ready to explore.";
  $("update-banner").hidden=false;window.puffipopLocalize?.(root);
 }
 function show(r,mode){
  if(activeGame()||document.querySelector(".name-overlay")){if(mode==="new")banner();else window.puffipopToast?.("Finish your mini-game first!");return}
  modalMode=mode;priorFocus=document.activeElement;
  $("release-version").textContent="VERSION "+r.version;
  $("release-title").textContent=mode==="available"?"A new update!":mode==="new"?"What's new!":r.title;
  $("release-notes").replaceChildren(...r.notes.slice(0,12).map(n=>{let li=document.createElement("li");li.textContent=String(n).slice(0,250);return li}));
  $("release-action").textContent=mode==="available"?"Update now":"Let's play!";
  $("release-action").disabled=false;$("release-later").hidden=mode!=="available";
  $("release-overlay").hidden=false;window.puffipopLocalize?.(root);$("release-close").focus();
 }
 function close(){let mode=modalMode;$("release-overlay").hidden=true;priorFocus?.focus?.();if(mode==="new"){markSeen();deferredRelease=null;setTimeout(()=>window.puffipopOnboarding?.(),120)}if(mode==="available"){dismissedVersion=pending?.version;banner()}}
 async function check(force=false){
  if(!web||checking||document.hidden)return;checking=true;
  try{
   const response=await fetch("release.json",{cache:"no-store"});
   if(!response.ok)throw new Error("Release unavailable");
   const data=await response.json();
   if(valid(data)&&newer(data.version,RELEASE.version)){
    pending=data;
    if(registration)try{await registration.update()}catch{}
    banner();
    if(autoPrompted!==data.version&&!activeGame()&&!document.querySelector(".name-overlay")&&$("release-overlay").hidden){autoPrompted=data.version;show(data,"available")}
   }
  }catch{}finally{checking=false}
 }
 async function apply(){
  if(activeGame()){window.puffipopToast?.("Finish your mini-game first!");return}
  const action=$("release-action");action.disabled=true;action.textContent="Checking update...";
  try{
   if(registration){
    if(!registration.waiting)await registration.update().catch(()=>{});
    if(registration.waiting){
     applying=true;action.textContent="Updating…";registration.waiting.postMessage({type:"SKIP_WAITING"});return
    }
    // A worker may still be downloading; allow a retry rather than discard progress.
    if(registration.installing){action.disabled=false;action.textContent="Try update again";window.puffipopToast?.("The update is downloading. Try again shortly.");return}
   }
   location.reload();
  }catch{action.disabled=false;action.textContent="Try again";window.puffipopToast?.("Couldn't update yet. Check your connection.")}
 }
 $("update-open").onclick=()=>pending&&show(pending,"available");
 $("update-dismiss").onclick=()=>{dismissedVersion=pending?.version;banner()};
 $("release-close").onclick=close;$("release-later").onclick=close;
 $("release-action").onclick=()=>{if(modalMode==="available")apply();else close()};
 $("release-overlay").addEventListener("click",e=>{if(e.target===$("release-overlay"))close()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("release-overlay").hidden)close();if(e.key==="Tab"&&!$("release-overlay").hidden){let buttons=[...$("release-overlay").querySelectorAll("button:not([hidden]):not(:disabled)")];if(!buttons.length)return;if(e.shiftKey&&document.activeElement===buttons[0]){e.preventDefault();buttons.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===buttons.at(-1)){e.preventDefault();buttons[0].focus()}}});
 document.addEventListener("click",e=>{if(e.target.closest("[data-whats-new]"))show(RELEASE,"current")});
 document.addEventListener("visibilitychange",()=>{if(!document.hidden){check();banner()}});
 window.addEventListener("focus",()=>check());window.addEventListener("online",()=>check());
 if(web&&"serviceWorker" in navigator){
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(applying)location.reload()});
  navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(reg=>{registration=reg;check()}).catch(()=>check());
 }else if(web)check();
 const previous=current();if(!previous||newer(RELEASE.version,previous)){deferredRelease=RELEASE;setTimeout(()=>{if(deferredRelease&&!activeGame()&&$("release-overlay").hidden){show(deferredRelease,"new");deferredRelease=null}},250)}else setTimeout(()=>window.puffipopOnboarding?.(),300);
 setInterval(()=>{if(deferredRelease&&!activeGame()&&$("release-overlay").hidden){show(deferredRelease,"new");deferredRelease=null}banner();if(pending&&autoPrompted!==pending.version&&!activeGame()&&!document.querySelector(".name-overlay")&&$("release-overlay").hidden){autoPrompted=pending.version;show(pending,"available")}},1500);
 if(web)setInterval(check,90000);
})();
