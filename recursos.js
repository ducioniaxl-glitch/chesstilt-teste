// Sparring, Escudo anti-capivarada e cartões novos do menu Treinar
(function(){
const sorteia=a=>a[Math.random()*a.length|0],start=()=>fenS("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKB1R w KQkq - 0 1".replace("RNBQKB1R","RNBQKBNR"));
document.head.insertAdjacentHTML("beforeend",`<style>.rcg{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0}.rc{position:relative;text-align:left;background:#262421;color:var(--text);border:0;border-bottom:5px solid #111;border-radius:16px;padding:16px;font:inherit;cursor:pointer;min-height:150px}.rc i{font-size:38px;font-style:normal}.rc b{display:block;font-size:18px;margin:8px 0 4px}.rc small{color:var(--mut)}.rc.lk{opacity:.75}.rc em{position:absolute;top:-10px;left:50%;transform:translateX(-50%);background:#fbbf24;color:#111;font-style:normal;font-weight:700;padding:4px 12px;border-radius:10px;font-size:13px;white-space:nowrap}</style>`);
const hub=window.tHub;
window.tHub=function(){hub();const S=pzS(),bd=S.bd||[],cv=bd.filter(x=>x.w>=70).length,n=Object.keys(S.sp||{}).length,card=(id,ic,t,d,st,lk)=>`<button class="rc ${lk?"lk":""}" data-r="${id}">${lk?"<em>🔒 Bloqueado</em>":""}<i>${ic}</i><b>${t}</b><small>${d}</small>${st?`<br><small>${st}</small>`:""}</button>`;
 $("v-train").querySelector(".th").insertAdjacentHTML("afterend",`<div class="rcg">${card("sp","🤖","Sparring","Suba uma escada de rivais",n?n+" de 5 vencidos":"Não começou")}${card("sh","🛡️","Escudo anti-capivarada","Pare de errar em partidas reais",S.sh?"Recorde: "+S.sh:"")}${card("bt","♟️","Treino de erros","Nunca repita seus próprios erros",bd.length?bd.length+(bd.length==1?" erro seu":" erros seus"):"Analise partidas para liberar",!bd.length)}${card("ct","👑","Conversão","Vença as partidas que você estava ganhando",cv?cv+(cv==1?" posição":" posições"):"Analise partidas para liberar",!cv)}</div>`);
 $("v-train").querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>({sp:sparring,sh:escudo,bt:()=>treino("bt"),ct:()=>treino("ct")})[b.dataset.r]())};
const um=(s,u)=>legal(s).find(x=>uci(x).slice(0,4)==u.slice(0,4)),GAPD=[1,3,7,14],DIA=864e5;
const af=window.anFinish;window.anFinish=function(){af.apply(this,arguments);try{colher()}catch(e){}};
function colher(){const mc=an.g.white==me.id?"w":an.g.black==me.id?"b":null;if(!mc)return;const S=pzS();S.bd=S.bd||[];
 an.res.forEach((r,k)=>{const best=an.E[k].best,mv=an.moves[k],id=an.id+":"+k;if(r.col!=mc||!best||r.loss<12||best.slice(0,4)==mv.slice(0,4)||S.bd.some(x=>x.i==id))return;
  S.bd.push({i:id,f:toFen(an.R.states[k].s,k),p:mv,b:best,c:r.c,l:Math.round(r.loss),w:Math.round(winP(an.E[k].a)),d:0,n:0})});
 S.bd=S.bd.slice(-200);pzW()}
/* ---------- Treino de erros e Conversão: refazer os seus próprios erros ---------- */
function treino(modo){const x={};TO=x;const todos=(pzS().bd||[]).filter(e=>modo=="bt"||e.w>=70);
 const T=modo=="bt"?["Treino de erros","Vamos refazer os momentos em que você errou."]:["Conversão","Posições em que você estava ganhando e deixou escapar."];
 if(!todos.length){tShow(`<h1>${T[0]}</h1><p class="mut">Ainda não há posições suas. Abra uma partida em <a href="#games">Partidas</a> e toque em Analisar: os seus erros aparecem aqui sozinhos.</p><p><button class="btn sec sm" id="tvv">← Treinar</button></p>`,"openlist");return $("tvv").onclick=()=>tHub()}
 tShow(tFrame(`<h2>${T[0]}</h2><p class="mut">${T[1]}</p><div class="ppm" id="tom"></div><div class="ppa"><button class="btn sec sm" id="tdi">Dica</button><button class="btn sm" id="tnx" style="display:none">Próxima</button><button class="btn sec sm" id="tvv">Voltar</button></div>`,"open"));
 let it,s,sel,err,fim,flip;const say=(t,c,v)=>{$("tom").textContent=t;$("tom").className="ppm "+(c||"");if(v)falar(t,c=="bad"?"bravo":"feliz",$("tc"))},draw=(cls,lm,st)=>tDraw($("tb"),st||s,{flip,sel,lm,cls:cls||{}});
 function novo(){const ag=Date.now();it=todos.filter(e=>e.d<=ag).sort(()=>Math.random()-.5)[0]||todos.sort((a,b)=>a.d-b.d)[0];s=fenS(it.f);flip=s.t=="b";sel=null;err=0;fim=0;$("tnx").style.display="none";
  const m=um(s,it.p),sn=m?san(s,m,"q",apply(s,m,"q")):it.p;draw();
  say(modo=="bt"?`Na partida você jogou ${sn} e perdeu ${it.l}% de chances. Qual era o lance melhor?`:`Você estava com ${it.w}% de chances. Jogou ${sn} e jogou fora ${it.l}%. Ache o lance que mantém a vantagem.`,"",1)}
 function fecha(ok){const S=pzS(),i=S.bd.find(e=>e.i==it.i);fim=1;i.n=ok?i.n+1:0;i.d=Date.now()+(ok?GAPD[Math.min(i.n,3)]*DIA:DIA);if(ok)S.xp+=3;pzW();$("tnx").style.display=""}
 $("tdi").onclick=()=>{if(fim)return;const m=um(s,it.b);draw({[m.from]:"hnt"})};$("tnx").onclick=novo;$("tvv").onclick=()=>tHub();
 $("tb").onclick=e=>{const q=e.target.closest(".sq");if(!q||fim)return;const i=+q.dataset.i,m=sel!=null&&sel!=i&&legal(s).find(v=>v.from==sel&&v.to==i);
  if(!m){sel=s.b[i]&&colOf(s.b[i])==s.t&&sel!=i?i:null;return draw()}
  const bm=um(s,it.b),pm=um(s,it.p),ok=m.from==bm.from&&m.to==bm.to;sel=null;
  if(ok){draw({},[m.from,m.to],apply(s,m,"q"));say(err?"Achou! Anote esse lance para a próxima.":"Isso! Dessa vez você não cai.","ok",1);fecha(!err)}
  else{err++;draw();if(err>=2){const sn=san(s,bm,"q",apply(s,bm,"q"));draw({[bm.from]:"hnt",[bm.to]:"hnt"});say(`O lance era ${sn}. Vai voltar amanhã para treinar de novo.`,"bad",1);fecha(0)}else say(pm&&pm.from==m.from&&pm.to==m.to?"Esse foi o lance que você jogou na partida. Tente outro.":"Esse não é o melhor. Tente mais uma vez.","bad",1)}};
 novo()}

/* ---------- Sparring: escada de rivais ---------- */
function sparring(){TO=null;const S=pzS(),w=S.sp||{};
 tShow(`<h1>Sparring</h1><p class="mut">Vença cada rival para liberar o próximo.</p>`+BOTS.map((b,i)=>{const lk=i>0&&!w[i],ok=w[i+1];return `<button class="crow" ${lk?"disabled style='opacity:.5'":""} data-l="${i+1}"><span style="font-size:36px">${b[2]}</span><span><b class="t">${b[0]}</b><small>Nível ${b[1]} · ${ok?"✅ vencido":lk?"🔒 bloqueado":"▶ jogar"}</small></span><span class="go">›</span></button>`}).join("")+`<p><a class="btn sec sm" href="#train">← Treinar</a></p>`,"openlist");
 document.querySelectorAll("#v-train [data-l]").forEach(b=>b.onclick=()=>{if(!b.disabled)startBot(+b.dataset.l)})}
const be=window.bgEnd;if(be)window.bgEnd=function(g,r){be.apply(this,arguments);try{if(g&&g.local&&g.bot&&!g.chx&&r==(g.white==me.id?"w":"b")){const S=pzS();S.sp=S.sp||{};if(!S.sp[g.bot]){S.sp[g.bot]=1;S.xp+=10;pzW()}}}catch(e){}};
/* ---------- Escudo: qual lance NÃO deixa uma peça pendurada? ---------- */
function escudo(){let seq=0,rec=pzS().sh||0,p;const x={};TO=x;
 tShow(tFrame(`<h2>Escudo anti-capivarada</h2><p class="mut" id="sht"></p><div class="ppm" id="tom"></div><div class="ops" id="sho" style="flex-direction:column"></div><div class="ppa"><button class="btn sm" id="shn" style="display:none">Próxima</button><button class="btn sec sm" id="shv">Voltar</button></div>`,"open"));
 const gan=(s,m)=>{const n=apply(s,m,"q"),c=isca(n);return c?val(n.b[c.to])-see(apply(n,c,"q"),c.to,0):0},say=(t,c)=>{$("tom").textContent=t;$("tom").className="ppm "+(c||"")};
 function pessoal(){const bd=pzS().bd||[];if(!bd.length)return null;const e=sorteia(bd),s=fenS(e.f),a=um(s,e.p),b=um(s,e.b);if(!a||!b)return null;
  const o=legal(s).filter(m=>m!==a&&m!==b&&!gan(s,m));if(!o.length)return null;return{s,ok:a,ms:[a,b,sorteia(o)].sort(()=>Math.random()-.5),e}}
 function novo(){const q=pessoal();if(q)return q;for(let i=0;i<80;i++){const l=sorteia(LINHAS.filter(l=>l.g!="Armadilhas")),mv=l.m.split(" ");if(mv.length<6)continue;const k=3+(Math.random()*(Math.min(mv.length,14)-4)|0);let s=start();for(let j=0;j<k;j++)s=apply(s,sanMove(s,mv[j]),"q");
  const bom=sanMove(s,mv[k]);if(!bom||gan(s,bom))continue;const ruins=legal(s).filter(m=>gan(s,m)>=3);if(ruins.length<2)continue;
  const ms=[bom,...ruins.sort(()=>Math.random()-.5).slice(0,2)].sort(()=>Math.random()-.5);return{s,bom,ok:bom,ms}}}
 function mostra(){p=novo();if(!p)return say("Não consegui montar um desafio.","bad");const flip=p.s.t=="b";tDraw($("tb"),p.s,{flip,sel:null,lm:null,cls:{}});$("sht").textContent=p.e?"Um destes lances é um erro que VOCÊ já cometeu. Qual?":"Três lances. Só um deixa tudo protegido. Encontre-o.";say(`Sequência: ${seq} · Recorde: ${rec}. Vez das ${flip?"pretas":"brancas"}.`);$("shn").style.display="none";
  $("sho").innerHTML=p.ms.map((m,i)=>`<button class="btn sec" data-i="${i}">${san(p.s,m,"q",apply(p.s,m,"q"))}</button>`).join("");
  $("sho").onclick=e=>{const b=e.target.closest("button");if(!b)return;const m=p.ms[+b.dataset.i],ok=m===p.ok,n=apply(p.s,m,"q"),c=isca(n),cls={};
   if(c)cls[c.to]="hnt";tDraw($("tb"),n,{flip,sel:null,lm:[m.from,m.to],cls});
   if(p.e){const mb=p.ms.find(v=>uci(v).slice(0,4)==p.e.b.slice(0,4)),bm=san(p.s,mb,"q",apply(p.s,mb,"q"));if(ok){seq++;if(seq>rec){rec=seq;const S=pzS();S.sh=rec;pzW()}say(`Isso! Foi o lance que você jogou e custou ${p.e.l}%. O melhor era ${bm}.`,"ok")}else{say(`Não era esse. O erro foi outro e custou ${p.e.l}%. O melhor era ${bm}.`,"bad");seq=0}}
   else if(ok){seq++;if(seq>rec){rec=seq;const S=pzS();S.sh=rec;pzW()}say("Seguro! Nenhuma peça fica pendurada.","ok")}
   else{say(`Pendurou a ${{N:"cavalo",B:"bispo",R:"torre",Q:"dama",P:"peão"}[n.b[c.to].toUpperCase()]||"peça"} em ${sqn(c.to)}. Antes de mover, pergunte: o que o rival captura de graça?`,"bad");seq=0}
   falar($("tom").textContent,ok?"feliz":"bravo",$("tc"));$("sho").onclick=null;$("shn").style.display=""}}
 $("shn").onclick=mostra;$("shv").onclick=()=>tHub();mostra()}
})();
