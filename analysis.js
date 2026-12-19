// Analise de partidas (Stockfish no navegador)
/* ---------- análise de partidas (Stockfish no navegador) ---------- */
const SF18="https://cdn.jsdelivr.net/npm/stockfish@18.0.8/bin/stockfish-18-lite-single";
const SF_URLS=[SF18+".js","https://cdnjs.cloudflare.com/ajax/libs/stockfish.js/10.0.2/stockfish.js","https://cdn.jsdelivr.net/npm/stockfish.js@10.0.2/stockfish.js"];
const CLS={brl:["Brilhante","!!","#1baca6"],grt:["Ótimo","!","#5c8bb0"],best:["Melhor","★","#81b64c"],exc:["Excelente","👍","#81b64c"],good:["Bom","✓","#77915f"],book:["Teórico","📖","#a88865"],forced:["Forçado","□","#77915f"],
 inac:["Imprecisão","?!","#e8b01c"],trk:["Traiçoeiro","🪤","#9b59b6"],miss:["Chance perdida","✖","#e8705a"],mist:["Erro","?","#e6892b"],blun:["Capivarada","??","#ca3431"]};
const BOOK=["e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7","e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d3","e2e4 e7e5 g1f3 b8c6 f1c4 g8f6 d2d3","e2e4 e7e5 g1f3 b8c6 d2d4 e5d4 f3d4","e2e4 e7e5 g1f3 g8f6 f3e5 d7d6","e2e4 e7e5 b1c3 g8f6","e2e4 e7e5 f2f4 e5f4",
 "e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6","e2e4 c7c5 g1f3 b8c6 d2d4 c5d4 f3d4","e2e4 c7c5 g1f3 e7e6 d2d4 c5d4 f3d4","e2e4 c7c5 b1c3","e2e4 c7c5 c2c3","e2e4 e7e6 d2d4 d7d5 b1c3","e2e4 e7e6 d2d4 d7d5 e4e5 c7c5","e2e4 c7c6 d2d4 d7d5 b1c3 d5e4","e2e4 c7c6 d2d4 d7d5 e4e5 c8f5","e2e4 d7d5 e4d5 d8d5 b1c3","e2e4 d7d6 d2d4 g8f6",
 "d2d4 d7d5 c2c4 e7e6 b1c3 g8f6","d2d4 d7d5 c2c4 c7c6 g1f3 g8f6","d2d4 d7d5 c2c4 d5c4","d2d4 d7d5 c1f4 g8f6 e2e3","d2d4 d7d5 g1f3 g8f6","d2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6","d2d4 g8f6 c2c4 e7e6 b1c3 f8b4","d2d4 g8f6 c2c4 e7e6 g1f3","c2c4 e7e5 b1c3","c2c4 g8f6","g1f3 d7d5 g2g3","g1f3 g8f6 c2c4"].map(x=>x+" ");
let an=null,engs=[],anRun=0;
const DEPTH={13:13,16:16,18:19},CAP={13:4000,16:9000,18:25000};
const uci=m=>sqn(m.from)+sqn(m.to)+(m.pr?"q":"");
function toFen(s,n){let r=[];for(let y=0;y<8;y++){let t="",e=0;for(let x=0;x<8;x++){const p=s.b[y*8+x];if(!p)e++;else{if(e){t+=e;e=0}t+=p}}r.push(t+(e||""))}
 return r.join("/")+" "+s.t+" "+(s.c||"-")+" "+(s.ep>=0?sqn(s.ep):"-")+" "+s.h+" "+(1+(n>>1))}
function anStop(){anRun++;engs.splice(0).forEach(e=>{e.w.terminate();e.fail(new Error("cancelado"))})}
function engStart(url){return new Promise((ok,no)=>{let w;
 try{const u=URL.createObjectURL(new Blob([`importScripts(${JSON.stringify(url)});`],{type:"text/javascript"}));w=new Worker(url==SF18+".js"?u+"#"+encodeURIComponent(SF18+".wasm"):u)}catch(e){return no(e)}
 const e={w,on:null,fail:x=>{clearTimeout(t);no(x)}};const t=setTimeout(()=>{w.terminate();no(new Error("tempo esgotado"))},90000);
 w.onerror=x=>{x.preventDefault();clearTimeout(t);w.terminate();e.fail(new Error("falha ao carregar o motor"))};
 w.onmessage=m=>{const l=String(m.data);if(e.on)e.on(l);else if(l.startsWith("id name "))e.nome=l.slice(8);else if(l=="uciok"){w.postMessage("setoption name UCI_AnalyseMode value true");w.postMessage("setoption name Contempt value 0");w.postMessage("setoption name MultiPV value 2");w.postMessage("setoption name Hash value 16");clearTimeout(t);ok(e)}};
 engs.push(e);w.postMessage("uci")})}
async function engLoad(){const id=anRun;let err;for(const u of SF_URLS){if(id!=anRun)break;try{return await engStart(u)}catch(e){err=e}}throw err||new Error("cancelado")}
/* avalia uma posição: notas do ponto de vista de quem joga */
function evalPos(e,fen,depth,cap){return new Promise((ok,no)=>{const pv={};const t=setTimeout(()=>no(new Error("o motor parou de responder")),90000);
 e.fail=x=>{clearTimeout(t);no(x)};
 e.on=l=>{if(l.startsWith("info ")&&!/ (upper|lower)bound/.test(l)){const m=l.match(/multipv (\d+).* score (cp|mate) (-?\d+).* pv (.+)/);if(m)pv[m[1]]={type:m[2],v:+m[3],pv:m[4].split(" ")}}
  else if(l.startsWith("bestmove")){clearTimeout(t);e.on=()=>{};ok({a:pv[1],b:pv[2],best:pv[1]?pv[1].pv[0]:l.split(" ")[1]})}};
 e.w.postMessage("position fen "+fen);e.w.postMessage("go depth "+depth+" movetime "+cap)})}
const winP=x=>!x?50:x.type=="mate"?(x.v>0?100:0):100/(1+Math.exp(-.00368208*Math.max(-1500,Math.min(1500,x.v))));
/* material que se ganha capturando numa casa (troca estática) */
const val=p=>({P:1,N:3,B:3,R:5,Q:9,K:100})[p.toUpperCase()];
function see(s,sq,d){if(d>10)return 0;const ms=legal(s).filter(m=>m.to==sq);if(!ms.length||!s.b[sq])return 0;
 ms.sort((a,b)=>val(s.b[a.from])-val(s.b[b.from]));return Math.max(0,val(s.b[sq])-see(apply(s,ms[0],"q"),sq,d+1))}
function isSac(s,m,pr){const got=s.b[m.to]?val(s.b[m.to]):m.ep?1:0,n=apply(s,m,pr),antes={...s,t:s.t=="w"?"b":"w",ep:-1};let worst=0;
 for(let i=0;i<64;i++){const p=n.b[i];if(!p||colOf(p)!=s.t||"PK".includes(p.toUpperCase()))continue;
  const g=see(n,i,0);if(g&&(i==m.to||!see(antes,i,0)))worst=Math.max(worst,g)}
 return worst-got>=2}
/* resposta tentadora: captura que parece ganhar material */
function isca(ns){return legal(ns).filter(m=>ns.b[m.to]).map(m=>({m,g:val(ns.b[m.to])-see(apply(ns,m,"q"),m.to,0)})).filter(x=>x.g>0).sort((a,b)=>b.g-a.g)[0]?.m}
let bookExtra=null;
function inBook(line){if(!bookExtra)bookExtra=(window.LINHAS||[]).filter(l=>l.g!="Armadilhas").map(l=>{let s=replay([]).states[0].s,r="";for(const t of l.m.split(" ")){const m=sanMove(s,t);if(!m)break;r+=uci(m)+" ";s=apply(s,m,"q")}return r});
 return BOOK.concat(bookExtra).some(b=>b.startsWith(line))}
function classify(k){const{R,E,moves}=an,s=R.states[k].s,ns=R.states[k+1].s,mv=moves[k],before=E[k],after=E[k+1];
 const wb=winP(before.a),isBest=!!before.best&&before.best.slice(0,4)==mv.slice(0,4),wa=100-winP(after.a);
 const loss=isBest&&wb-wa<4?0:Math.max(0,wb-wa),lg=legal(s),m=lg.find(x=>uci(x).slice(0,4)==mv.slice(0,4));
 /* queda em centipeões: pega material perdido mesmo com a partida decidida */
 const queda=before.a.type=="cp"&&after.a.type=="cp"?before.a.v+after.a.v:0;
 const line=moves.slice(0,k+1).join(" ")+" ",prevLoss=k?an.res[k-1].loss:0,recap=k&&moves[k-1].slice(2,4)==mv.slice(2,4);
 let c=isBest&&loss<=2?"best":loss<=2?"exc":loss<=5?"good":loss<=10?"inac":loss<=20?"mist":"blun",L=loss;
 if(!isBest&&queda>=250&&(c=="exc"||c=="good"))c="inac";
 if(inBook(line)&&loss<=10){c="book";L=0}
 else if(lg.length==1){c="forced";L=0}
 else{const sec=before.b?winP(before.b):null,mateLost=before.a.type=="mate"&&before.a.v>0&&!(after.a.type=="mate"&&after.a.v<=0),trap=after.trap;
  const muda=sec!=null&&((wb>=65&&sec<55)||(wb>=40&&sec<30))&&wb-sec>=10;
  if(loss<=2&&wa>=45&&!(sec!=null&&sec>=92)&&m&&!m.pr&&!inCheck(s)&&isSac(s,m,mv[4]||"q"))c="brl";
  else if(loss<=2&&muda&&!recap&&!inCheck(s)&&legal(ns).length)c="grt";
  else if(loss<=5&&wa>=50&&trap&&trap.w-wa>=20)c="trk";
  else if(loss>5&&wa>=40&&((prevLoss>=10&&wb>=60&&loss>=10)||(mateLost&&wa>=60)))c="miss"}
 return{c,loss:L,acc:Math.max(0,Math.min(100,103.1668*Math.exp(-.04354*L)-3.1669)),best:before.best,col:s.t}}
function accOf(col){const w=an.res.map((r,k)=>whiteWin(k)),n=w.length,J=Math.max(2,Math.min(8,Math.floor(n/10)));let sw=0,sa=0,h=0,q=0;
 an.res.forEach((r,k)=>{if(r.col!=col)return;const v=w.slice(Math.max(0,k-J+1),k+2),md=v.reduce((a,b)=>a+b,0)/v.length,p=Math.max(.5,Math.min(12,Math.sqrt(v.reduce((a,b)=>a+(b-md)**2,0)/v.length)));
  sw+=p;sa+=p*r.acc;h+=1/Math.max(10,r.acc);q++});return q?(sa/sw+q/h)/2:null}
const anKey=()=>"an3_"+me.id+"_"+an.id+"_"+an.N+"_"+an.moves.join("").slice(-20);
async function anOpen(id){anStop();an=null;const my=anRun;
 for(const x of["anbd","anar","ang","ans","anm","antop","anbot","anc"])$(x).innerHTML="";$("anp").style.display="none";$("anmsg").textContent="Carregando…";$("anctl").style.display="none";
 let g;if(id=="bot")g=bg;else if(String(id).startsWith("cc-"))g=ccGame(id);else{g=(await sb.from("games").select("*").eq("id",id).maybeSingle()).data;if(g)await loadNames([g.white,g.black])}
 if(my!=anRun)return;
 if(!g||!g.moves.length){$("anmsg").textContent="Partida não encontrada ou sem lances.";return}
 if(!g.result&&!replay(g.moves).end){$("anmsg").textContent="A análise só fica disponível depois que a partida termina.";return}
 const R=replay(g.moves),N=R.hist.length;an={id,g,R,N,moves:g.moves.slice(0,N),i:0,E:null,res:null,flip:g.black==me.id};
 $("anctl").style.display="";$("anmsg").textContent="Toque em Analisar. Pode levar alguns minutos; deixe esta tela aberta.";
 try{const c=JSON.parse(localStorage.getItem(anKey()));if(c&&c.E.length==N+1){an.E=c.E;anFinish()}}catch(e){}
 anDraw()}
async function anStart(){if(!an)return;anStop();const my=anRun,A=an,depth=+$("andp").value,bar=$("anp");
 A.E=null;A.res=null;anDraw();$("ang").innerHTML=$("ans").innerHTML="";$("ango").disabled=true;bar.style.display="";bar.firstChild.style.width="0";$("anmsg").textContent="Carregando o motor…";
 let lock=null;try{lock=await navigator.wakeLock.request("screen")}catch(e){}
 try{  const turbo=$("andp").value=="t",E=Array(A.N+1),d=turbo?18:DEPTH[depth]||16,cap=CAP[depth]||9000,cores=navigator.hardwareConcurrency||4;
  const total=Math.max(1,Math.min((navigator.deviceMemory||8)<4?2:4,cores-1,A.N+1));
  async function avalia(e,k,d,cap){
   /* no turbo, teoria e lance único quase não gastam tempo */
   if(turbo&&k<A.N&&(legal(A.R.states[k].s).length==1||inBook(A.moves.slice(0,k+1).join(" ")+" ")))cap=Math.min(cap,100);const s=A.R.states[k].s,lg=legal(s);
   if(!lg.length)return{a:inCheck(s)?{type:"mate",v:0,pv:[]}:{type:"cp",v:0,pv:[]},best:null};
   if(k==A.N&&A.R.end&&A.R.end.r=="d")return{a:{type:"cp",v:0,pv:[]},best:null};
   const r=await evalPos(e,toFen(s,k),d,cap);if(!r.a)throw new Error("o motor não devolveu avaliação");
   /* se o lance anterior deixou uma isca, mede o que acontece se o rival morder */
   const c=k&&isca(s);if(c&&r.best&&uci(c).slice(0,4)!=r.best.slice(0,4)){const t=apply(s,c,"q");if(legal(t).length){const x=await evalPos(e,toFen(t,k+1),Math.min(d,14),turbo?Math.max(80,cap/3|0):cap);if(x.a)r.trap={w:winP(x.a)}}}
   return r}
  const primeiro=await engLoad(),motores=[primeiro];
  (await Promise.allSettled(Array.from({length:total-1},engLoad))).forEach(x=>x.value&&motores.push(x.value));
  const t0=Date.now();
  async function passada(lista,d,cap,txt,prazo){let prox=0,feitas=0;
   await Promise.all(motores.map(async e=>{while(prox<lista.length&&my==anRun){const falta=lista.length-prox,k=lista[prox++];
    E[k]=await avalia(e,k,d,prazo?Math.max(120,Math.min(3000,(prazo-Date.now())*motores.length/falta|0)):cap);feitas++;
    $("anmsg").textContent=txt+" "+feitas+" de "+lista.length+"…";bar.firstChild.style.width=feitas/lista.length*100+"%"}}))}
  await passada([...Array(A.N+1).keys()],d,cap,"Analisando posição",turbo&&t0+8000);
  /* 2ª passada, mais funda, só onde há risco de erro: sacrifícios, peças penduradas e viradas */
  const rever=new Set();
  for(let k=0;k<A.N&&my==anRun;k++){const s=A.R.states[k].s,ns=A.R.states[k+1].s,mv=A.moves[k];if(inBook(A.moves.slice(0,k+1).join(" ")+" "))continue;
   const m=legal(s).find(x=>uci(x).slice(0,4)==mv.slice(0,4)),queda=winP(E[k].a)-(100-winP(E[k+1].a));
   if(queda>=5||(m&&isSac(s,m,mv[4]||"q"))||isca(ns)){rever.add(k);rever.add(k+1)}}
  let lista=[...rever];
  if(turbo){const peso=k=>Math.abs(winP(E[Math.min(k,A.N-1)].a)-(100-winP(E[Math.min(k+1,A.N)].a)));
   lista=lista.sort((a,b)=>peso(b)-peso(a)).slice(0,motores.length*6)}
  if(my==anRun&&lista.length)await passada(lista,turbo?22:d+4,cap*2,"Conferindo lances críticos:",turbo&&t0+12500);
  A.seg=Math.round((Date.now()-t0)/1000);
  A.motor=primeiro.nome;
   if(my!=anRun)return;A.E=E;anFinish();if(A.motor)$("anmsg").textContent="Motor: "+A.motor+" · "+A.seg+" s";try{localStorage.setItem(anKey(),JSON.stringify({E}))}catch(x){}
  anStop();anDraw()}
 catch(x){if(my==anRun){$("anmsg").textContent="Não deu para analisar: "+x.message+". Verifique a internet e tente de novo.";anStop()}}
 finally{if(an==A){$("ango").disabled=false;bar.style.display="none"}if(lock)lock.release().catch(()=>{})}}
function anFinish(){an.res=[];for(let k=0;k<an.N;k++)an.res.push(classify(k));$("anmsg").textContent="";anReport()}
const badge=c=>{const b=E("span","bdg",CLS[c][1]);b.style.background=CLS[c][2];b.title=CLS[c][0];return b};
const whiteWin=k=>{const w=winP(an.E[k].a),t=an.R.states[k].s.t;
 if(an.E[k].a.type=="mate"&&an.E[k].a.v==0)return t=="w"?0:100;return t=="w"?w:100-w};
function evTxt(k){const a=an.E[k].a,sg=an.R.states[k].s.t=="w"?1:-1;
 if(a.type=="mate")return a.v==0?"Xeque-mate":"Mate em "+Math.abs(a.v)+" ("+(a.v*sg>0?"brancas":"pretas")+")";const v=a.v*sg/100;return(v>0?"+":"")+v.toFixed(2)}
function anReport(){const box=$("ans");box.innerHTML="";const g=an.g,acc=E("div","acc");
 for(const c of["w","b"]){const d=E("div",""),v=accOf(c),id=c=="w"?g.white:g.black;d.append(E("small","mut",(names[id]||NAME[c])+" · "+NAME[c]),E("b","",v==null?"–":v.toFixed(1)),E("small","mut","precisão"));acc.append(d)}
 const t=E("div","tal"),cnt=(c,k)=>an.res.filter(r=>r.col==c&&r.c==k).length;
 for(const k in CLS)t.append(E("span","",cnt("w",k)),E("span","",CLS[k][0]),badge(k),E("span",""),E("span","",cnt("b",k)));
 box.append(acc,t)}
function drawGraph(){const box=$("ang");if(!an.res){box.innerHTML="";return}const N=an.N,x=k=>k/N*300,y=k=>100-whiteWin(k);
 let pts="";for(let k=0;k<=N;k++)pts+=` L${x(k).toFixed(1)} ${y(k).toFixed(1)}`;
 let dots="";an.res.forEach((r,k)=>{if(["brl","grt","trk","miss","mist","blun"].includes(r.c))dots+=`<path d="M${x(k+1)} ${y(k+1)}h.01" stroke="${CLS[r.c][2]}" stroke-width="8" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`});
 box.innerHTML=`<svg viewBox="0 0 300 100" preserveAspectRatio="none" role="img" aria-label="Gráfico de vantagem"><path d="M0 100${pts} L300 100Z" fill="#eee"/><path d="M0 50H300" stroke="#888" vector-effect="non-scaling-stroke"/><path d="M${x(an.i)} 0V100" stroke="#81b64c" stroke-width="2" vector-effect="non-scaling-stroke"/>${dots}</svg>`}
function anDraw(){if(!an)return;const{R,i,flip}=an,st=R.states[i],s=st.s,r=an.res&&i?an.res[i-1]:null;
 const cells=[];for(let k=0;k<64;k++){const q=flip?63-k:k,p=s.b[q],rr=k>>3,ff=k&7;let cl="sq "+(((q>>3)+(q&7))%2?"d":"l");
  if(st.last&&st.last.includes(q))cl+=" lm";if(p&&p.toUpperCase()=="K"&&colOf(p)==s.t&&inCheck(s))cl+=" chk";
  const bd=r&&st.last&&q==st.last[1]?`<span class="bdg" style="background:${CLS[r.c][2]}">${CLS[r.c][1]}</span>`:"";
  cells.push({i:q,p,cls:cl,html:`${ff==0?`<b class="rk">${8-(q>>3)}</b>`:""}${rr==7?`<b class="fl">${F[q&7]}</b>`:""}${p?pcs(p):""}${bd}`})}
 paint($("anbd"),cells,{flip});
 const c=flip?["w","b"]:["b","w"];[$("antop"),$("anbot")].forEach((el,n)=>{const id=c[n]=="w"?an.g.white:an.g.black;el.textContent=(names[id]||NAME[c[n]])+" · "+NAME[c[n]]});
 /* seta verde: o melhor lance que existia no lugar do lance jogado */
 let ar="";const bm=r&&!["book","forced"].includes(r.c)&&r.best&&r.best!=an.moves[i-1]?r.best:null;
 if(bm){const P=n=>{const q=flip?63-sqi(n):sqi(n);return[(q&7)+.5,(q>>3)+.5]},[a,b]=P(bm.slice(0,2)),[d,e]=P(bm.slice(2,4)),L=Math.hypot(d-a,e-b),ux=(d-a)/L,uy=(e-b)/L,bx=d-ux*.4,by=e-uy*.4;
  ar=`<g opacity=".8" fill="#5fa82a" stroke="#5fa82a"><path d="M${a} ${b}L${bx} ${by}" stroke-width=".17"/><path stroke="none" d="M${d} ${e}L${bx-uy*.26} ${by+ux*.26}L${bx+uy*.26} ${by-ux*.26}Z"/></g>`}
 $("anar").innerHTML=ar;
 $("evb").classList.toggle("fl",flip);$("evb").firstChild.style.height=(an.res?whiteWin(i):50)+"%";
 const cm=$("anc");cm.innerHTML="";
 if(!i)cm.append(E("span","mut","Posição inicial. Use as setas para ver os lances."));
 else{const t=E("div"),num=Math.ceil(i/2)+(i%2?". ":"... ");
  if(r){cm.append(badge(r.c));t.append(E("b","",num+R.hist[i-1]+" — "+CLS[r.c][0]));let sub="Avaliação: "+evTxt(i);
   if(bm){const prev=R.states[i-1].s,m=legal(prev).find(m=>uci(m).slice(0,4)==bm.slice(0,4));if(m)sub+=" · Melhor era "+san(prev,m,bm[4]||"q",apply(prev,m,bm[4]||"q"))}
   t.append(E("div","mut",sub))}else t.append(E("b","",num+R.hist[i-1]));cm.append(t)}
 coachAn(cm,r,i);const ml=$("anm");ml.innerHTML="";R.hist.forEach((x,k)=>{if(k%2==0)ml.append(E("span","mut",k/2+1+"."));const sp=E("span",k+1==i?"cu":"");sp.dataset.k=k+1;if(an.res)sp.append(badge(an.res[k].c));sp.append(x);ml.append(sp)});
 const cu=ml.querySelector(".cu");ml.scrollTop=cu?cu.offsetTop-ml.clientHeight/2:0;
 drawGraph()}
function anGo(k){if(!an)return;const v=Math.max(0,Math.min(an.N,k));if(v==an.i)return;const fw=v==an.i+1;an.i=v;anDraw();if(fw){const x=an.R.hist[v-1];snd(x.includes("#")?"mate":x.includes("+")?"check":x.includes("x")?"cap":"move")}}
$("annav").onclick=e=>{const b=e.target.closest("[data-n]");if(b&&an)anGo(navK(b.dataset.n,an.i,an.N))};
$("anm").onclick=e=>{const m=e.target.closest("[data-k]");if(m)anGo(+m.dataset.k)};
$("ango").onclick=()=>{$("ango").disabled=false;anStart()};
$("anfl").onclick=()=>{if(an){an.flip=!an.flip;anDraw()}};
{let down=false;const g=$("ang"),go=e=>{if(!an||!an.res)return;const b=g.getBoundingClientRect();anGo(Math.round((e.clientX-b.left)/b.width*an.N))};
 g.onpointerdown=e=>{down=true;g.setPointerCapture(e.pointerId);go(e)};g.onpointermove=e=>{if(down)go(e)};g.onpointerup=g.onpointercancel=()=>down=false}


