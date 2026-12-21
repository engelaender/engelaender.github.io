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
 '#wer-ov p{margin:0 0 18px}#wer-ov button{display:grid;grid-template-columns:88px 1fr;grid-template-rows:auto auto;column-gap:14px;align-items:center;text-align:left;width:100%;margin:12px 0;padding:12px 16px;border-radius:18px;border:0;font-family:"Bebas Neue",Impact,sans-serif;font-size:30px;line-height:1;cursor:pointer}#wer-ov button svg{grid-row:1/3}#wer-ov button span{align-self:end}#wer-ov button small{align-self:start;margin-top:4px}'+
 '#wer-ov .m{background:#ffcc3d;color:#141d4a}#wer-ov .g{background:#f2a7a0;color:#141d4a}#wer-ov small{display:block;font-family:Karla,sans-serif;font-size:14px;color:#141d4a;opacity:.75}'+
 '#wer-chip{position:fixed;top:max(16px,env(safe-area-inset-top));right:18px;z-index:50;background:rgba(12,18,51,.85);color:#fbeee0;border:2px solid #ffcc3d;border-radius:20px;padding:4px 12px;font:700 13px Karla,sans-serif;cursor:pointer}';
 document.head.appendChild(css);
 var JF='<svg viewBox="0 0 120 120" width="88" height="88" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="#141d4a"/>'+
  '<path d="M60 108 Q30 108 34 74 Q38 54 60 52 Q82 54 86 74 Q90 108 60 108Z" fill="#9cc59a"/>'+
  '<circle cx="60" cy="38" r="15" fill="#f7c59f"/><path d="M44 36 Q46 18 62 20 Q78 22 76 40 Q74 30 62 28 Q50 30 46 44Z" fill="#e8826a"/>'+
  '<path d="M86 96 L96 40" stroke="#ffcc3d" stroke-width="3"/>'+[0,1,2,3,4].map(function(k){var y=44+k*8;return '<ellipse cx="'+(95-k*1.6)+'" cy="'+y+'" rx="6" ry="3" fill="#ffcc3d" transform="rotate(-50 '+(95-k*1.6)+' '+y+')"/><ellipse cx="'+(99-k*1.6)+'" cy="'+(y+3)+'" rx="6" ry="3" fill="#ffcc3d" transform="rotate(40 '+(99-k*1.6)+' '+(y+3)+')"/>'}).join('')+
  '<circle cx="28" cy="26" r="2" fill="#fbeee0"/><circle cx="96" cy="22" r="1.6" fill="#fbeee0"/><circle cx="22" cy="70" r="1.4" fill="#fbeee0"/></svg>';
 var FI='<svg viewBox="0 0 120 120" width="88" height="88" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="#141d4a"/>'+
  '<g><animateTransform attributeName="transform" type="rotate" from="0 60 60" to="360 60 60" dur="18s" repeatCount="indefinite"/>'+
  '<g transform="translate(60 32)"><path d="M-24 0 Q-6 -14 14 0 Q-6 14 -24 0Z" fill="#a9beeb"/><path d="M14 0 L26 -10 L24 0 L26 10Z" fill="#a9beeb"/><circle cx="-14" cy="-2" r="2" fill="#141d4a"/></g>'+
  '<g transform="translate(60 88) rotate(180)"><path d="M-24 0 Q-6 -14 14 0 Q-6 14 -24 0Z" fill="#f2a7a0"/><path d="M14 0 L26 -10 L24 0 L26 10Z" fill="#f2a7a0"/><circle cx="-14" cy="-2" r="2" fill="#141d4a"/></g></g>'+
  '<path d="M34 60 Q60 50 86 60" stroke="#ffcc3d" stroke-width="2" fill="none" stroke-dasharray="3 4"/>'+
  '<circle cx="24" cy="30" r="1.6" fill="#fbeee0"/><circle cx="98" cy="90" r="2" fill="#fbeee0"/></svg>';
 function ask(){var o=document.createElement('div');o.id='wer-ov';o.setAttribute('role','dialog');o.setAttribute('aria-label','Als wer möchtest Du die App nutzen?');
  o.innerHTML='<div class="box"><h2>Himmelsschule</h2><p>Als wer möchtest Du die App nutzen? Dann spricht sie Dich direkt an: Dein Tageshoroskop, Deine Planeten.</p>'+
  '<button class="m" data-v="mika">'+JF+'<span>Als Mika nutzen</span><small>♍ Jungfrau · Aszendent Waage</small></button>'+
  '<button class="g" data-v="greta">'+FI+'<span>Als Greta nutzen</span><small>♓ Fische · Aszendent Löwe</small></button></div>';
  o.querySelectorAll('button').forEach(function(b){b.onclick=function(){o.remove();set(b.dataset.v)}});document.body.appendChild(o)}
 function chip(){var c=document.getElementById('wer-chip');if(!c){c=document.createElement('button');c.id='wer-chip';c.onclick=ask;document.body.appendChild(c)}
  c.textContent=(window.WER=='greta'?'♓ Greta':'♍ Mika')+' ⇄';c.setAttribute('aria-label','Ansicht wechseln: als Mika oder als Greta nutzen')}
 function init(){if(!window.WER)ask();else chip()}
 if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
