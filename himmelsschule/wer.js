/* Himmelsschule: Wer spielt? Mika oder Greta – gespeichert pro Gerät */
(function(){
 var KEY='himmelsschule_wer';
 function get(){try{return localStorage.getItem(KEY)}catch(e){return null}}
 function set(v){try{localStorage.setItem(KEY,v)}catch(e){}window.WER=v;document.dispatchEvent(new CustomEvent('wer',{detail:v}));chip()}
 window.WER=get();
 window.WERNAME=function(k){return (k||window.WER)=='greta'?'Greta':'Mika'};
 window.ANDERE=function(){return window.WER=='greta'?'mika':'greta'};
 var css=document.createElement('style');
 css.textContent='#wer-ov{position:fixed;inset:0;z-index:99;background:rgba(12,18,51,.96);display:flex;align-items:center;justify-content:center;padding:24px;font-family:Karla,system-ui,sans-serif;color:#fbeee0}'+
 '#wer-ov .box{max-width:380px;width:100%;text-align:center}#wer-ov h2{font-family:"Bebas Neue",Impact,sans-serif;font-weight:400;font-size:46px;color:#ffcc3d;margin:0 0 6px;line-height:1}'+
 '#wer-ov p{margin:0 0 18px}#wer-ov button{display:block;width:100%;margin:10px 0;padding:16px;border-radius:16px;border:0;font-family:"Bebas Neue",Impact,sans-serif;font-size:30px;cursor:pointer}'+
 '#wer-ov .m{background:#ffcc3d;color:#141d4a}#wer-ov .g{background:#f2a7a0;color:#141d4a}#wer-ov small{display:block;font-family:Karla,sans-serif;font-size:14px;color:#141d4a;opacity:.75}'+
 '#wer-chip{position:fixed;top:max(16px,env(safe-area-inset-top));right:18px;z-index:50;background:rgba(12,18,51,.85);color:#fbeee0;border:2px solid #ffcc3d;border-radius:20px;padding:4px 12px;font:700 13px Karla,sans-serif;cursor:pointer}';
 document.head.appendChild(css);
 function ask(){var o=document.createElement('div');o.id='wer-ov';o.setAttribute('role','dialog');o.setAttribute('aria-label','Wer spielt?');
  o.innerHTML='<div class="box"><h2>Wer bist Du?</h2><p>Die Himmelsschule spricht Dich dann direkt an: Dein Tageshoroskop, Deine Planeten.</p>'+
  '<button class="m" data-v="mika">♍ Ich bin Mika<small>Jungfrau · Aszendent Waage</small></button><button class="g" data-v="greta">♓ Ich bin Greta<small>Fische · Aszendent Löwe</small></button></div>';
  o.querySelectorAll('button').forEach(function(b){b.onclick=function(){o.remove();set(b.dataset.v)}});document.body.appendChild(o)}
 function chip(){var c=document.getElementById('wer-chip');if(!c){c=document.createElement('button');c.id='wer-chip';c.onclick=ask;document.body.appendChild(c)}
  c.textContent=(window.WER=='greta'?'♓ Greta':'♍ Mika')+' ⇄';c.setAttribute('aria-label','Spielerin oder Spieler wechseln')}
 function init(){if(!window.WER)ask();else chip()}
 if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
