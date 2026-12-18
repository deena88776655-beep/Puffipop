"use strict";
const CACHE="puffipop-v1.7.0";
const SHELL=["./","index.html","style.css","app.js","update.js","manifest.webmanifest","icon-192.png","icon-512.png","illustrated-icons.webp","glitter-icons.webp","art-patterns.js","thumb-sudoku.jpg","thumb-merge.jpg","thumb-art.jpg","thumb-picnic.jpg","pet-boba.webp","pet-cosmo.webp","pet-dazzle.webp","pet-fae.webp","pet-glimmer.webp","pet-kiwi.webp","pet-luna.webp","pet-mimi.webp","pet-moochi.webp","pet-nori.webp","pet-nova.webp","pet-petal.webp","pet-pip.webp","pet-pom.webp","pet-poyo.webp","pet-wisp.webp","thumb-berry.jpg","thumb-bubble.jpg","thumb-cake.jpg","thumb-cloud.jpg","thumb-dash.jpg","thumb-lily.jpg"];
self.addEventListener("install",event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL.map(path=>new Request(path,{cache:"reload"})))));
});
self.addEventListener("message",event=>{
 if(event.data?.type==="SKIP_WAITING")self.skipWaiting();
});
self.addEventListener("activate",event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("puffipop-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=="GET"||url.origin!==location.origin||!url.href.startsWith(self.registration.scope))return;
 // The release marker must stay network-fresh even when the game shell is cached.
 if(url.pathname.endsWith("/release.json")){event.respondWith(fetch(req,{cache:"no-store"}));return}
 if(req.mode==="navigate"){
  event.respondWith(caches.open(CACHE).then(c=>c.match("./")).then(saved=>saved||fetch(req)));return
 }
 if(SHELL.some(path=>new URL(path,self.registration.scope).pathname===url.pathname)){
  event.respondWith(caches.open(CACHE).then(c=>c.match(req,{ignoreSearch:true})).then(saved=>saved||fetch(req)));return
 }
});
