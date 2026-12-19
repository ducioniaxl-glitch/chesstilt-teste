// Conexão com o chess.com: relatório no perfil + histórico de partidas analisáveis
(function(){
const KEY=()=>"cc_"+me.id,load=()=>{try{return JSON.parse(localStorage.getItem(KEY()))||{u:"",games:[]}}catch(e){return{u:"",games:[]}}},save=d=>{try{localStorage.setItem(KEY(),JSON.stringify(d))}catch(e){}};
const API="https://api.chess.com/pub/player/",CLS={bullet:"Bullet",blitz:"Blitz",rapid:"Rápida",daily:"Diária"};
const START="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
window.ccGame=id=>{const x=load().games.find(g=>"cc-"+g.id==id);if(!x)return null;const o=x.col=="w"?x.b:x.w,r=x.col=="w"?x.br:x.wr;names["cc:"+o]=o;rates["cc:"+o]=r;
 return{id,white:x.col=="w"?me.id:"cc:"+o,black:x.col=="b"?me.id:"cc:"+o,moves:x.mv,result:x.res,ext:1}};
/* PGN -> lista de lances em coordenadas */
function pgnLances(pgn){let s=fenS(START),r=[];const t=pgn.replace(/\[[^\]]*\]/g,"").replace(/\{[^}]*\}/g,"").replace(/\([^)]*\)/g,"").replace(/\$\d+/g,"").replace(/\d+\.(\.\.)?/g,"").split(/\s+/).filter(x=>x&&!/^(1-0|0-1|1\/2-1\/2|\*)$/.test(x));
 for(const k of t){const m=sanMove(s,k);if(!m)return null;r.push(uci(m));s=apply(s,m,"q")}return r}
const pt=r=>r=="win"?1:["checkmated","timeout","resigned","abandoned","lose"].includes(r)?0:.5;
function converte(g,u){if(g.rules!="chess"||!g.pgn)return null;const w=g.white,b=g.black,col=w.username.toLowerCase()==u.toLowerCase()?"w":"b",mv=pgnLances(g.pgn);if(!mv||!mv.length)return null;
 return{id:String(g.url).split("/").pop(),url:g.url,t:g.end_time*1e3,tc:g.time_class,w:w.username,b:b.username,wr:w.rating,br:b.rating,col,res:w.result=="win"?"w":b.result=="win"?"b":"d",acc:g.accuracies?(col=="w"?[g.accuracies.white,g.accuracies.black]:[g.accuracies.black,g.accuracies.white]):null,mv}}
async function atualizar(u){const d=load();if(u)d.u=u;u=d.u;
 const a=await fetch(API+encodeURIComponent(u)+"/games/archives");if(a.status==404)throw new Error("Usuário não encontrado no chess.com.");if(!a.ok)throw new Error("O chess.com não respondeu (código "+a.status+").");
 const arq=(await a.json()).archives.slice(-3).reverse(),mapa=new Map(d.games.map(g=>[g.id,g]));let novos=0;
 for(const url of arq){const r=await fetch(url);if(!r.ok)continue;for(const g of(await r.json()).games||[]){const x=converte(g,u);if(x&&!mapa.has(x.id)){mapa.set(x.id,x);novos++}}}
 d.games=[...mapa.values()].sort((a,b)=>b.t-a.t).slice(0,150);d.at=Date.now();d.novos=novos;save(d);return d}
const dt=t=>new Date(t).toLocaleDateString("pt-BR",{day:"2-digit",month:"short"}),analisada=id=>{const p="an3_"+me.id+"_cc-"+id+"_";for(let i=0;i<localStorage.length;i++)if(localStorage.key(i).startsWith(p))return 1};
function spark(v){if(v.length<2)return"";const mn=Math.min(...v),mx=Math.max(...v),h=mx-mn||1,pts=v.map((y,i)=>`${i/(v.length-1)*300},${70-(y-mn)/h*60}`).join(" ");return`<svg viewBox="0 0 300 80" style="width:100%;height:90px"><polyline points="${pts}" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linejoin="round"/></svg>`}
let aba="v",modo="";
function desenha(box,msg){const d=load();box.innerHTML="";
 if(!d.u){box.innerHTML=`<h3>Chess.com</h3><p class="mut">Conecte seu usuário para trazer suas partidas e ver um relatório. Só lemos dados públicos; não pedimos senha.</p><div class="ops"><input id="ccu" placeholder="Usuário no chess.com" style="flex:2;padding:10px"><button class="btn sm" id="ccb">Conectar</button></div><p class="mut" id="ccm">${msg||""}</p>`;
  $("ccb").onclick=()=>go($("ccu").value.trim());return}
 const cnt={};d.games.forEach(g=>cnt[g.tc]=(cnt[g.tc]||0)+1);if(!cnt[modo])modo=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0]||"";
 const gs=d.games.filter(g=>g.tc==modo),nw=gs.filter(g=>g.res==g.col).length,nd=gs.filter(g=>g.res=="d").length,nl=gs.length-nw-nd,wr=gs.length?Math.round(nw/gs.length*100):0,
  rt=gs.map(g=>g.col=="w"?g.wr:g.br).reverse(),acs=gs.filter(g=>g.acc).map(g=>g.acc[0]),ac=acs.length?(acs.reduce((a,b)=>a+b,0)/acs.length).toFixed(1):"—",
  opp=gs.length?gs.reduce((a,g)=>a+(g.col=="w"?g.br:g.wr),0)/gs.length:0,pp=Math.min(.98,Math.max(.02,(nw+nd/2)/Math.max(1,gs.length))),est=gs.length>=5?Math.round(opp+400*Math.log10(pp/(1-pp))):null,bd=(pzS().bd||[]);
 box.innerHTML=`<div class="phd"><span class="av">${d.u[0].toUpperCase()}</span><div><h3 style="margin:0">${d.u} <small class="mut">· chess.com</small></h3><div class="mut">${d.games.length} partidas guardadas${d.at?" · atualizado "+new Date(d.at).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"}):""}</div></div></div>
 <div class="ops"><button class="btn sm" id="cca">⟳ Atualizar</button><button class="btn sec sm" id="ccd">Desconectar</button></div><p class="mut" id="ccm">${msg||""}</p>
 <div class="ops">${[["v","Visão geral"],["p","Partidas"],["e","Erros"]].map(([k,n])=>`<button class="btn sec sm ${k==aba?"on":""}" data-t="${k}">${n}</button>`).join("")}</div>
 <div id="cct"></div>`;
 const T=$("cct");
 if(aba=="v")T.innerHTML=`<div class="ops" style="flex-wrap:wrap">${Object.keys(cnt).map(k=>`<button class="btn sec sm ${k==modo?"on":""}" data-m="${k}">${CLS[k]||k} ${cnt[k]}</button>`).join("")}</div>
  <div class="sts"><span class="stat"><b>${rt.length?rt[rt.length-1]:"—"}</b>Rating${rt.length>1?` (${rt[rt.length-1]-rt[0]>=0?"+":""}${rt[rt.length-1]-rt[0]})`:""}</span><span class="stat"><b>${wr}%</b>Vitórias</span><span class="stat"><b>${ac}</b>Precisão</span><span class="stat"><b>${est??"—"}</b>Elo estimado</span></div>
  <div style="display:flex;height:12px;border-radius:6px;overflow:hidden;margin:10px 0"><i style="flex:${nw};background:#10b981"></i><i style="flex:${nd};background:#9ca3af"></i><i style="flex:${nl};background:#f87171"></i></div><p class="mut">${nw} vitórias · ${nd} empates · ${nl} derrotas</p>${spark(rt)}
  <p class="mut" style="font-size:12px">Precisão: média do chess.com nas partidas que têm revisão. Elo estimado: desempenho médio contra os seus adversários.</p>`;
 else if(aba=="p")T.innerHTML=d.games.map(g=>{const o=g.col=="w"?g.b:g.w,r=g.res==g.col?"V":g.res=="d"?"E":"D";return`<a class="crow" href="#an-cc-${g.id}"><span class="chip" style="background:${r=="V"?"#10b981":r=="E"?"#9ca3af":"#f87171"};color:#111;border-radius:8px;padding:6px 10px;font-weight:700">${r}</span><span><b class="t">${d.u} vs ${o}</b><small>chess.com · ${CLS[g.tc]||g.tc} · ${dt(g.t)} · ${g.col=="w"?g.wr:g.br}${g.acc?" · "+g.acc[0]+"%":""}</small></span><span class="go">${analisada(g.id)?"✓ analisada":"Analisar ›"}</span></a>`}).join("")||`<p class="mut">Nenhuma partida ainda. Toque em Atualizar.</p>`;
 else T.innerHTML=bd.length?`<p>${bd.length} erros seus guardados das partidas que você analisou: ${bd.filter(x=>x.c=="blun").length} capivaradas e ${bd.filter(x=>x.c=="mist").length} erros.</p><a class="btn sm" href="#train">Treinar meus erros</a>`:`<p class="mut">Analise suas partidas do chess.com na aba Partidas. Os erros viram exercícios em Treinar.</p>`;
 $("cca").onclick=()=>go();$("ccd").onclick=()=>{const x=load();x.u="";x.games=[];save(x);desenha(box)};
 box.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{aba=b.dataset.t;desenha(box)});box.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{modo=b.dataset.m;desenha(box)})}
let box;async function go(u){const m=$("ccm");if(u===""){m.textContent="Digite o usuário.";return}m.textContent="Buscando partidas…";
 try{const d=await atualizar(u);desenha(box,d.novos?`${d.novos} partida(s) nova(s).`:"Nada novo por enquanto.")}catch(e){const d=load();if(!d.games.length)d.u="";save(d);desenha(box,e.message=="Failed to fetch"?"Sem conexão com o chess.com.":e.message)}}
const pf0=window.profile;window.profile=async function(un){await pf0(un);if(un)return;box=document.createElement("div");box.className="card ccbox";document.querySelectorAll(".ccbox").forEach(x=>x.remove());box.style.marginTop="12px";$("pf").parentNode.append(box);desenha(box)};
})();
