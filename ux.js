// UX: arrastar peças nos puzzles e treinos, botões de sair que sempre funcionam e overlays que fecham
(function(){
"use strict";
const $=id=>document.getElementById(id);

/* ---------- 1. links para a tela em que você já está (antes não faziam nada) ---------- */
// Várias telas de Treinar são desenhadas por função e o endereço continua "#train".
// Tocar em "← Treinar" ou no menu mudava o hash para o mesmo valor e nada acontecia.
document.addEventListener("click",e=>{
 const a=e.target.closest&&e.target.closest("a[href^='#'],#nav a[data-h]");
 if(!a||e.defaultPrevented||e.button>0||e.metaKey||e.ctrlKey||e.shiftKey)return;
 const href=a.getAttribute("href"),to=href?href.slice(1):a.dataset.h,cur=location.hash.slice(1)||"play";
 if(!to||to!==cur)return;
 e.preventDefault();
 if(typeof me!="undefined"&&me&&typeof route=="function")route();
});

/* ---------- 2. overlays: Esc, toque fora e botão fechar ---------- */
const promo=$("promo"),over=$("over");
if(promo)promo.addEventListener("click",e=>{if(e.target===promo)promo.style.display=""});
addEventListener("keydown",e=>{
 if(e.key!=="Escape")return;
 if(promo&&promo.style.display==="flex"){promo.style.display="";return}
 if(over&&over.style.display==="grid"){over.style.display="none";return}
 const ov=$("ppov");if(ov&&ov.style.display==="grid"&&ov.querySelector("a[href='#puz']"))location.hash="puz";
});

/* ---------- 3. arrastar peças (puzzles e treinos) ---------- */
// Funciona por cima dos cliques que já existem: o arrastar "toca" na peça, depois "toca" na casa de
// destino. Assim todas as regras de cada treino continuam valendo, sem reescrever nenhuma delas.
const SQ="#ppb .sq,#tb .sq",colOf_=sq=>{const p=sq&&sq.querySelector(":scope > .pc");return p?(p.classList.contains("pw")?"w":"b"):null};
let D=null,hush=0;
const click=el=>el.dispatchEvent(new MouseEvent("click",{bubbles:true,cancelable:true,view:window}));

// durante um lance feito por arrasto a peça já está no destino: sem animação de deslize
if(typeof paint=="function"){const _p=paint;paint=function(box,cells,o){if(box&&box._nm){o=Object.assign({},o,{anim:false});box._nm=0}return _p.call(this,box,cells,o)}}

document.addEventListener("pointerdown",e=>{
 if(!e.isPrimary||e.button>0||D)return;
 const sq=e.target.closest&&e.target.closest(SQ);
 if(!sq||sq.classList.contains("dim")||!sq.querySelector(":scope > .pc"))return;
 D={sq,box:sq.parentNode,x:e.clientX,y:e.clientY,on:0,id:e.pointerId,touch:e.pointerType==="touch"};
});

function begin(){
 const{sq,box}=D,sel=box.querySelector(".sq.sel");
 // com uma peça sua selecionada, só dá para arrastar outra peça da mesma cor (senão seria uma captura)
 if(sel&&sel!==sq&&colOf_(sel)!==colOf_(sq))return false;
 if(sel!==sq)click(sq);
 if(!sq.classList.contains("sel"))return false;      // peça que não pode ser movida agora
 const pc=sq.querySelector(":scope > .pc");if(!pc)return false;
 const r=sq.getBoundingClientRect(),w=r.width*1.22,g=pc.cloneNode(true);
 g.className+=" gh dgg";
 g.style.cssText=`position:fixed;left:0;top:0;width:${w}px;height:${w}px;font-size:${w*.74}px;pointer-events:none;z-index:80;margin:0;transition:none;transform:translate(${r.left+r.width/2-w/2}px,${r.top+r.height/2-w/2}px)`;
 document.body.append(g);
 pc.style.opacity=".22";box.classList.add("dragging");document.body.classList.add("dragon");
 Object.assign(D,{g,w,pc,on:1,lift:D.touch?r.width*.7:0,ov:null});
 return true;
}
addEventListener("pointermove",e=>{
 if(!D||e.pointerId!==D.id)return;
 if(!D.on){if(Math.hypot(e.clientX-D.x,e.clientY-D.y)<7)return;if(!begin()){D=null;return}}
 e.preventDefault();
 D.g.style.transform=`translate(${e.clientX-D.w/2}px,${e.clientY-D.w/2-D.lift}px) scale(${D.touch?1.12:1.04}) rotate(${Math.max(-8,Math.min(8,(e.clientX-D.x)/18))}deg)`;
 const o=document.elementFromPoint(e.clientX,e.clientY),q=o&&o.closest&&o.closest(SQ),ok=q&&q.parentNode===D.box?q:null;
 if(ok!==D.ov){D.ov&&D.ov.classList.remove("dov");ok&&ok!==D.sq&&ok.classList.add("dov");D.ov=ok}
},{passive:false});

function end(e){
 if(!D||(e.pointerId!=null&&e.pointerId!==D.id))return;
 const d=D;D=null;if(!d.on)return;
 d.ov&&d.ov.classList.remove("dov");d.box.classList.remove("dragging");document.body.classList.remove("dragon");
 const o=e.type==="pointerup"?document.elementFromPoint(e.clientX,e.clientY):null,q=o&&o.closest&&o.closest(SQ),
  target=q&&q.parentNode===d.box&&q!==d.sq?q:null;
 hush=1;setTimeout(()=>hush=0,60);                     // o "click" que o navegador solta depois do arrasto não deve contar
 const restore=()=>{d.pc.style.opacity="";};
 if(target){
  d.g.remove();restore();d.box._nm=1;click(target);d.box._nm=0;
 }else{
  // soltou fora, na mesma casa ou cancelou: a peça volta deslizando e continua selecionada
  const r=d.sq.getBoundingClientRect(),a=d.g.animate([{transform:d.g.style.transform},{transform:`translate(${r.left+r.width/2-d.w/2}px,${r.top+r.height/2-d.w/2}px)`}],{duration:160,easing:"cubic-bezier(.2,.8,.3,1)"});
  a.onfinish=a.oncancel=()=>{d.g.remove();restore()};
 }
}
addEventListener("pointerup",end);addEventListener("pointercancel",end);
addEventListener("blur",()=>end({type:"cancel"}));
// engole o clique fantasma que vem logo depois de soltar a peça
document.addEventListener("click",e=>{if(hush&&e.isTrusted&&e.target.closest&&e.target.closest("#ppb,#tb")){e.stopImmediatePropagation();e.preventDefault()}},true);
// não deixa o navegador iniciar "arrastar imagem/texto" nem rolar a página durante o arrasto
document.addEventListener("dragstart",e=>{if(e.target.closest&&e.target.closest("#ppb,#tb"))e.preventDefault()});
})();
