// Pecas, tabuleiro fluido, fim de jogo, bot em segundo plano e icones
/* ---------- peças novas (SVG original) ---------- */
(function(){const base='<path d="M11 39.5q0-4 4-4.5h15q4 .5 4 4.500v1.500H11z"/>',body={
P:'<path d="M17 35q4-6 3.500-13h4q-.5 7 3.500 13z"/><ellipse cx="22.5" cy="21.5" rx="7" ry="2.500"/><circle cx="22.5" cy="13.5" r="6.500"/>',
R:'<path d="M15 35l2-18h11l2 18z"/><path d="M12 8h5v3.500h3V8h5v3.500h3V8h5v8l-3 3H15l-3-3z"/>',
N:'<path d="M14 35c0-8 8-10 8-16l-7 5c-3 2-7-1-5-4l7-10 3-1 1-5 4 4c8 2 11 10 10 17-.5 4-2 7-2 10z"/><circle class="d" cx="19.500" cy="13.500" r="1.400"/><path class="n" d="M27 12c4 4 5 10 2 17"/>',
B:'<path d="M16 35q4-5 4-9h5q0 4 4 9z"/><ellipse cx="22.500" cy="26" rx="8" ry="2.500"/><path d="M22.500 8c6 4 8 8 8 11.500q-1 5-8 6-7-1-8-6c0-3.500 2-7.500 8-11.500z"/><circle cx="22.500" cy="6" r="2.800"/><path class="n" d="M25.500 12l-5 7"/>',
Q:'<path d="M15 35q3-6 2-10h11q-1 4 2 10z"/><path d="M13 26L8 12l8 7 2-11 4.500 10L27 8l2 11 8-7-5 14z"/><circle cx="8" cy="11" r="2.500"/><circle cx="18" cy="7" r="2.500"/><circle cx="27" cy="7" r="2.500"/><circle cx="37" cy="11" r="2.500"/>',
K:'<path d="M15 35q3-6 2-11h11q-1 5 2 11z"/><path d="M14 25c-7-6-3-14 4-12q3 1 4.500 4 1.500-3 4.500-4c7-2 11 6 4 12z"/><path d="M20.800 3h3.400v3.300h3.300v3.400h-3.300V16h-3.400V9.700h-3.300V6.300h3.300z"/>'};
let css='';for(const k in body)for(const[c,a,b,line,det]of[["pw","#ffffff","#d9d0bd","#3d362c","#3d362c"],["pb","#6a6560","#25221f","#0d0c0b","#d8d2c8"]]){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><defs><linearGradient id="g" x1="0" y1="0" x2="45" y2="12" gradientUnits="userSpaceOnUse"><stop offset=".2" stop-color="${a}"/><stop offset=".85" stop-color="${b}"/></linearGradient></defs><style>path,circle,ellipse{fill:url(#g);stroke:${line};stroke-width:1.3;stroke-linejoin:round;stroke-linecap:round}.n{fill:none;stroke:${det}}.d{fill:${det};stroke:none}</style>${body[k]}${base}</svg>`;
 css+=`:is([data-ps="4"] .pc:not(.ps .pc),.ps[data-ps="4"] .pc).${c}[data-p="${k}"]::before{content:"";width:100%;height:100%;background:url("data:image/svg+xml,${encodeURIComponent(svg)}") center/94% no-repeat;filter:drop-shadow(0 1px 1px rgba(0,0,0,.35))}`}
 document.head.append(E("style","",css))})();

/* ---------- tabuleiro fluido: só atualiza o que mudou e anima as peças ---------- */
function paint(box,cells,o={}){
 if(box.children.length!=64){box.innerHTML="";for(let i=0;i<64;i++)box.append(E("div"));box._p=null}
 const els=[...box.children],old=box._p,flip=!!o.flip,at=q=>flip?63-q:q,now=Array(64);
 cells.forEach(c=>now[c.i]=c.p||"");
 cells.forEach((c,n)=>{const el=els[n];el.dataset.i=c.i;if(el.className!=c.cls)el.className=c.cls;if(el._h!==c.html){el._h=c.html;el.innerHTML=c.html}});
 box._p=now;const moved=box._f===flip;box._f=flip;
 if(!old||!moved||o.anim===false||!ST.anim||!els[0].animate)return;
 const from=[],to=[];for(let i=0;i<64;i++){if(old[i]==now[i])continue;if(old[i])from.push(i);if(now[i])to.push(i)}
 if(to.length>4)return;
 const dist=(a,b)=>Math.hypot((a>>3)-(b>>3),(a&7)-(b&7)),used=new Set();
 for(const t of to){const same=from.filter(f=>!used.has(f)&&old[f]==now[t]).sort((a,b)=>dist(a,t)-dist(b,t));
  let f=same[0];if(f==null)f=from.find(f=>!used.has(f)&&colOf(old[f])==colOf(now[t])&&!now[f]);if(f==null)continue;used.add(f);
  if(o.skip==t)continue;const a=els[at(f)],b=els[at(t)],pc=b.querySelector(".pc");if(!pc)continue;
  const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();
  if(old[t]&&colOf(old[t])!=colOf(now[t]))fade(b,old[t],150);
  pc.style.zIndex=6;const an_=pc.animate([{transform:`translate(${ra.left-rb.left}px,${ra.top-rb.top}px)`},{transform:"translate(0,0)"}],{duration:180,easing:"cubic-bezier(.25,.8,.35,1)"});an_.onfinish=()=>pc.style.zIndex=""}
 for(const f of from)if(!used.has(f)&&!now[f])fade(els[at(f)],old[f],0)}
function fade(sq,p,delay){const g=E("span","gone");g.innerHTML=pcs(p);sq.append(g);const a=g.animate([{opacity:1},{opacity:0,transform:"scale(.7)"}],{duration:160,delay,fill:"forwards"});a.onfinish=()=>g.remove()}

/* peças capturadas */
function taken(b,col){const start={P:8,N:2,B:2,R:2,Q:1},pt={P:1,N:3,B:3,R:5,Q:9};let html="",diff=0;
 for(const p of b)if(p&&pt[p.toUpperCase()])diff+=(colOf(p)==col?1:-1)*pt[p.toUpperCase()];
 const foe=opp(col);for(const k in start){const have=b.filter(p=>p==(foe=="w"?k:k.toLowerCase())).length;for(let i=have;i<start[k];i++)html+=pcs(foe=="w"?k:k.toLowerCase())}
 return html+(diff>0?`<em>+${diff}</em>`:"")}

/* fim de jogo */
const xBtn=o=>{const x=E("button","xcl","✕");x.setAttribute("aria-label","Fechar");x.onclick=()=>o.style.display="none";return x};
function showOver(end){const o=$("over"),d=o.firstChild,win=end.r==myc;d.innerHTML="";const g=game;
 d.append(xBtn(o),E("div","ic",end.r=="d"?"🤝":win?"🏆":myc?"🏳️":"♚"),E("b","",end.r=="d"?"Empate":!myc?NAME[end.r]+" vencem":win?"Você venceu!":"Você perdeu"),E("div","mut",end.why||""),myc?coachBox(COACHES[0],COACHES[0].L[end.r=="d"?"draw":win?"win":"lose"]):"",
  Bt("🔍 Analisar partida",()=>{o.style.display="none";location.hash="an-"+g.id}),g.local?"":Bt("🔁 Revanche",()=>{o.style.display="none";rematch(g)}),
  g.local?Bt("Jogar de novo",()=>{o.style.display="none";startBot(g.bot,g.chx)},"sec"):Bt("Nova partida",()=>{o.style.display="none";location.hash="play"},"sec"),
  Bt("Ver tabuleiro",()=>o.style.display="none","sec"));o.style.display="grid"}
$("over").onclick=e=>{if(e.target==$("over"))$("over").style.display="none"};

/* bot em segundo plano para a tela não travar */
let botW=null;
function botAsk(s,L){return new Promise(done=>{const sync=()=>done(botMove(s,L));
 try{if(!botW){const fn=[att,pseudo,apply,ev,nega,botMove].map(String).join("\n");
   const src=`const white=${white},colOf=${colOf},ok=${ok},ksq=${ksq},opp=${opp},ord=${ord},N8=${JSON.stringify(N8)},KD=${JSON.stringify(KD)},BD=KD.slice(4),RD=KD.slice(0,4),PV=${JSON.stringify(PV)},inCheck=${inCheck},legal=${legal};\n${fn}\nonmessage=e=>postMessage(botMove(e.data.s,e.data.L))`;
   botW=new Worker(URL.createObjectURL(new Blob([src],{type:"text/javascript"})))}
  botW.onmessage=e=>done(e.data);botW.onerror=e=>{e.preventDefault();botW=null;sync()};botW.postMessage({s,L})}catch(e){botW=null;sync()}})}

/* ícones do menu e capas das telas */
(function(){const I={play:'<path d="M6 21h12M8 18h8c0-5 3-6 1-10-1-3-4-4-7-4L9 3v3l-4 6 2 2 4-2c0 2-3 3-3 6z"/>',bots:'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4M9 13v1M15 13v1M9 17h6"/>',
 puz:'<path d="M9 4a2 2 0 014 0h5v5a2 2 0 010 4v7h-6a2 2 0 00-4 0H4v-6a2 2 0 000-4V4z"/>',train:'<path d="M2 9l10-5 10 5-10 5zM6 11v5c0 2 3 3 6 3s6-1 6-3v-5M22 9v6"/>',friends:'<circle cx="9" cy="8" r="3.500"/><path d="M3 20c0-8 12-8 12 0M16 5a3 3 0 010 6M18 14c2 1 3 3 3 6"/>',
 games:'<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h4"/>',prof:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-9 16-9 16 0"/>',set:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>'};
 document.querySelectorAll("#nav a[data-h]").forEach(a=>a.querySelector("i").innerHTML=`<svg viewBox="0 0 24 24">${I[a.dataset.h]}</svg>`);
 for(const[v,t,s,p]of[["play","Sua vez de brilhar","Escolha o tempo e encontre um adversário.","N"],["bots","Desafie os bots","Cinco níveis para treinar sem valer rating.","q"],["friends","Amigos","Adicione e desafie quem você conhece.","P"],["games","Suas partidas","Reveja e analise cada lance.","r"],["set","Do seu jeito","Tabuleiro, peças, sons e jogabilidade.","n"]]){
  const d=E("div","hero"),art=E("div","art");art.innerHTML=pcs(p);d.append(E("h1","",t),E("p","",s),art);$("v-"+v).prepend(d)}
 document.querySelectorAll("#v-play .card h2,#v-play .card p.mut,#v-bots .card h2,#v-bots .card p.mut,#v-games .card h2").forEach(x=>x.remove());
 const sel=$("bcol"),row=sel.parentNode,seg=E("div","seg");for(const[v,l]of[["w","♔ Brancas"],["r","🎲 Aleatório"],["b","♚ Pretas"]]){const b=E("button",v=="r"?"on":"",l);b.onclick=()=>{sel.value=v;[...seg.children].forEach(c=>c.classList.toggle("on",c==b))};seg.append(b)}
 row.style.display="none";row.before(seg)})();

