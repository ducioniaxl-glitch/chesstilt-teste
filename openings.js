// Laboratório de aberturas: assistir -> repetir com guia -> de memória -> revisão espaçada
(function(){
// por linha base: [variação, lances, plano, "lance:comentário|..."] (lance conta a partir de 0)
const V={
"Italiana":["Principal","Jogue c3 e d4 quando estiver pronto; leve o cavalo b1 a g3 via d2 e f1.","4:O bispo mira f7, o ponto mais fraco das pretas.|6:c3 prepara d4.|8:d3 segura e4 sem pressa.",
 ["Gambito Evans","e4 e5 Nf3 Nc6 Bc4 Bc5 b4 Bxb4 c3 Ba5 d4 exd4 O-O","Peão por tempo: abra o centro e ataque antes do rei preto se arrumar.","6:Sacrifício de peão para ganhar tempo no bispo.|10:Centro completo."],
 ["Dois Cavalos","e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ c6 dxc6 bxc6 Be2 h6","Brancas ficam com peão a mais; pretas têm atividade. Recue com calma.","6:Ataca f7 duas vezes.|9:Não recapture de cavalo: Na5 ataca o bispo."]],
"Ruy Lopez":["Fechada","c3 e d4 constroem o centro; o cavalo b1 vai para f1 e g3.","4:Pressiona o defensor de e5.|10:A torre defende e4.",
 ["Defesa Berlim","e4 e5 Nf3 Nc6 Bb5 Nf6 O-O Nxe4 d4 Nd6 Bxc6 dxc6 dxe5 Nf5 Qxd8+ Kxd8","Final sem damas: brancas têm maioria na ala do rei, pretas o par de bispos.","5:A Berlim: contra-ataca e4.|14:Trocar damas tira o roque preto."]],
"Gambito da Rainha":["Recusado","Desenvolva, roque e use a coluna c após cxd5.","2:Ataca o centro pelo flanco.|6:Crava o cavalo que defende d5.",
 ["Aceito","d4 d5 c4 dxc4 Nf3 Nf6 e3 e6 Bxc4 c5 O-O a6","Recupere o peão sem pressa e avance e4.","3:Pretas não devem tentar segurar o peão.|8:Peão recuperado."]],
"Sistema Londres":["Principal","Pirâmide c3-d4-e3; cavalo em e5 e ataque no rei.","2:O bispo sai antes de e3.|8:Preserva o bispo da troca.",
 ["Contra c5 e Qb6","d4 d5 Bf4 c5 e3 Nc6 c3 Qb6 Qb3 c4 Qc2 Bf5 Qc1","Não perca b2; depois rompa com e4 ou b3.","7:A dama ataca b2.|8:Oferece a troca para defender."]],
"Inglesa":["e5","Pressione o centro com o bispo em g2 e avance na ala da dama.","0:Controla d5 pelo lado.|10:Fianqueto na grande diagonal.",
 ["Simétrica","c4 c5 Nf3 Nc6 Nc3 g6 g3 Bg7 Bg2 Nf6 O-O O-O","Quebre a simetria com d4 no momento certo.","6:Os dois lados disputam d4 e d5."]],
"Gambito do Rei":["Aceito","Ataque f7 e a coluna f; desenvolva rápido.","2:Desvia o peão de e5.|6:Desfaz a cadeia g5-f4.",
 ["Recusado","e4 e5 f4 Bc5 Nf3 d6 Nc3 Nf6 Bc4 Nc6 d3","Jogo posicional: troque o bispo de c5 para poder rocar.","3:O bispo impede o roque branco."]],
"Siciliana Najdorf":["Ataque inglês","Expanda com b5 e pressione a coluna c.","1:Disputa d4 sem simetria.|9:a6 tira b5 das peças brancas.",
 ["Dragão","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6","O bispo g7 é sua melhor peça; contra-ataque na coluna c.","9:Prepara o bispo Dragão."]],
"Defesa Francesa":["Clássica","Rompa com c5 e f6 contra a cadeia branca.","1:Prepara d5.|9:O cavalo recua para apoiar c5.",
 ["Avanço","e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 c4","Ataque d4, a base da cadeia.","5:O rompimento temático.|9:Mais pressão em d4 e b2."]],
"Caro-Kann":["Clássica","Desenvolva e6, Ngf6, roque; rompa com c5.","1:Prepara d5 sem prender o bispo.|7:O bispo sai antes de e6.",
 ["Avanço","e4 c6 d4 d5 e5 Bf5 Nf3 e6 Be2 c5 Be3","Pressione d4 com c5, Nc6 e Qb6.","5:Bispo fora da cadeia.|9:Golpeia a base do centro."]],
"Índia do Rei":["Clássica","Feche com d4-d5 e lance f5 no ataque ao rei.","3:Fianqueto.|11:O golpe central.",
 ["Sämisch","d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 e5 d5","Cavalo sai de f6 e avance f5.","8:f3 firma e4."]],
"Escandinava":["Qa5","c6 e Bf5 dão uma estrutura segura; não exponha a dama.","1:Ataca e4 de cara.|5:Dama a salvo e ativa.",
 ["Nf6","e4 d5 exd5 Nf6 d4 Nxd5 Nf3 g6 Be2 Bg7 O-O O-O","Pressione d4 com o bispo g7.","3:Recupera sem expor a dama."]],
"Defesa Petrov":["Clássica","Sustente o cavalo em e4 ou recue com ganho.","5:Antes de capturar e4, expulse o cavalo.",
 ["3.d4","e4 e5 Nf3 Nf6 d4 Nxe4 Bd3 d5 Nxe5 Nd7 Nxd7 Bxd7 O-O","Posição equilibrada: desenvolva e roque.","5:Captura segura aqui."]]};
const L=[];
OPEN.slice().forEach(o=>{const [nm,plan,nt,...alt]=V[o[0]];
 L.push({k:o[0],g:o[0],v:nm,c:o[1],m:o[2],d:o[3],plan,nt});
 alt.forEach(a=>L.push({k:o[0]+": "+a[0],g:o[0],v:a[0],c:o[1],m:a[1],d:o[3],plan:a[2],nt:a[3]}))});
MAIS.forEach(([g,v,c,m,p])=>L.push({k:g+": "+v,g,v,c:c=="B"?"Brancas":"Pretas",m,d:"",plan:p,nt:""}));
window.LINHAS=L;
OPEN.length=0;L.forEach(l=>OPEN.push([l.k,l.c,l.m,l.d]));

const DAY=864e5,GAP=[1,3,7,14,30];
const due=l=>{const r=(pzS().rv||{})[l.k];return r&&r.due<=Date.now()};
const tag=l=>{const r=(pzS().rv||{})[l.k];return !r?"Nova":due(l)?"Revisar hoje":"Domínio "+r.lv+"/5"};
document.head.insertAdjacentHTML("beforeend",`<style>.opg{margin:14px 0}.opg h3{margin:0 0 6px}.opg a{display:flex;justify-content:space-between;gap:8px;padding:12px;margin:4px 0;background:var(--panel);border-radius:8px;color:var(--text);text-decoration:none}.opg a span{color:var(--mut)}.opg a.due span{color:#ffd166}
.ops{display:flex;gap:6px;margin:8px 0}.ops button{flex:1}.ops .on{outline:2px solid var(--green)}.tbw{position:relative}.opar{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}</style>`);

const mini=m=>{let s=fenS("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");for(const t of m.split(" ").slice(0,10)){const x=sanMove(s,t);if(!x)break;s=apply(s,x,"q")}
 return `<div class="mb">${[...Array(64).keys()].map(i=>{const q=s.b[i];return `<div class="sq ${(i+(i>>3))%2?"d":"l"}">${q?pcs(q):""}</div>`}).join("")}</div>`};
document.head.insertAdjacentHTML("beforeend",`<style>.crow{display:flex;align-items:center;gap:14px;width:100%;padding:12px 4px;background:none;border:0;border-bottom:1px solid #ffffff14;color:var(--text);text-align:left;font:inherit;cursor:pointer;text-decoration:none}.crow b.t{display:block;font-size:17px}.crow small{color:var(--mut)}.crow .go{margin-left:auto;color:var(--mut)}.crow.due .go{color:#ffd166}</style>`);
const colChip=c=>`<span class="cc ${c=="Brancas"?"w":"b"}">${c=="Brancas"?"♔ Brancas":"♚ Pretas"}</span>`;
window.tOpenList=function(f){f=typeof f=="string"?f:"T";TO=null;const rv=pzS().rv||{},dueN=L.filter(due).length,d=L.findIndex(due),ok=L.filter(l=>rv[l.k]&&rv[l.k].lv>0).length,
 gs=[...new Set(L.map(l=>l.g))].filter(g=>f=="T"||L.find(l=>l.g==g).c==(f=="B"?"Brancas":"Pretas")),
 mode=(m,h,i,tt,s)=>`<button class="md" style="--h:${h}" data-m="${m}"><i>${TI[i]}</i><b>${tt}</b><small>${s}</small></button>`;
 tShow(`<a class="bk" href="#train">Treinar</a>
 <div class="ph th" style="--g:#e8b4ff"><div class="phb"><i></i><i></i><i></i></div><div class="phi"><small>Treinar</small><h1>Aberturas</h1><p class="mut">Assista à linha, repita com a ajuda da seta e depois jogue de memória. A revisão espaçada traz de volta o que você esqueceu.</p></div>
  <div class="phs"><div><b>${ok}</b><span>de ${L.length} linhas dominadas</span></div><div><b>${dueN}</b><span>para revisar hoje</span></div><div><b>${[...new Set(L.map(l=>l.g))].length}</b><span>repertórios</span></div></div></div>
 ${d<0?"":`<div class="modes" style="margin-top:14px"><a class="md duec wide2" style="--h:45" href="#train-open-${d}"><i>${TI.book}</i><div><b>Revisão de hoje</b><small>${dueN} ${dueN==1?"linha esperando":"linhas esperando"} por você. Leva poucos minutos.</small></div><span class="mst">Começar ›</span></a></div>`}
 <h3 class="sec">Modos de treino</h3>
 <div class="modes mm4">${mode("exp",200,"compass","Explorador","Navegue pelo livro lance a lance.")}${mode("duel:B",25,"duel","Duelo · brancas","Quantos lances de teoria você aguenta?")}${mode("duel:P",270,"duel","Duelo · pretas","O mesmo desafio com as pretas.")}${mode("quiz",330,"ask","Que abertura é essa?","Veja os lances e adivinhe o nome.")}</div>
 <h3 class="sec">Repertórios</h3>
 <div class="seg" id="opf" style="max-width:420px;margin-bottom:12px">${[["T","Todos"],["B","♔ Brancas"],["P","♚ Pretas"]].map(([k,n])=>`<button class="${k==f?"on":""}" data-f="${k}">${n}</button>`).join("")}</div>
 <label class="sch">${TI.search}<input id="opq" placeholder="Buscar repertório…" autocomplete="off"></label>
 <div class="ocg" id="opl">${gs.map((g,n)=>{const ls=L.filter(l=>l.g==g),m=ls.filter(l=>rv[l.k]&&rv[l.k].lv>0).length,dn=ls.filter(due).length;return `<button class="oc${dn?" due":""}" style="animation-delay:${Math.min(n*30,420)}ms" data-g="${g}" data-n="${g.toLowerCase()}">${mini(ls[0].m)}<span class="oci"><b>${g}</b><span class="ocm">${colChip(ls[0].c)}<small>${ls.length} ${ls.length==1?"linha":"linhas"}</small></span><span class="prg"><i style="width:${m/ls.length*100}%"></i></span><small class="ocp">${dn?`<em>${dn} para revisar</em>`:m?m+" de "+ls.length+" dominadas":"Ainda não começou"}</small></span></button>`}).join("")}</div>
 <p class="mut ocn" id="opn" style="display:none">Nenhum repertório encontrado.</p>`,"openlist");
 document.querySelectorAll("[data-f]").forEach(e=>e.onclick=()=>tOpenList(e.dataset.f));
 document.querySelectorAll("[data-g]").forEach(e=>e.onclick=()=>tCurso(e.dataset.g));
 document.querySelectorAll("[data-m]").forEach(e=>e.onclick=()=>tModo(...e.dataset.m.split(":")));
 $("opq").oninput=e=>{let n=0;document.querySelectorAll("#opl .oc").forEach(r=>{const v=r.dataset.n.includes(e.target.value.toLowerCase().trim());r.style.display=v?"":"none";if(v)n++});$("opn").style.display=n?"none":""}};
window.tCurso=function(g){TO=null;const ls=L.map((l,i)=>[l,i]).filter(([l])=>l.g==g),rv=pzS().rv||{},m=ls.filter(([l])=>rv[l.k]&&rv[l.k].lv>0).length,hue=(ls[0][1]*47+20)%360;
 tShow(`<button class="bk" id="cv">Aberturas</button>
 <div class="ph th" style="--g:hsl(${hue} 80% 70%)"><div class="phb"><i></i><i></i><i></i></div><div class="phi"><small>Repertório · ${ls[0][0].c}</small><h1>${g}</h1><p class="mut">${ls[0][0].plan}</p></div>
  <div class="phs"><div><b>${m}/${ls.length}</b><span>linhas dominadas</span></div><div><b>${ls.filter(([l])=>due(l)).length}</b><span>para revisar</span></div></div></div>
 <h3 class="sec">Escolha uma linha</h3>
 <div class="vrl">${ls.map(([l,i],n)=>{const r=rv[l.k],lv=r?r.lv:0,dd=due(l);return `<a class="vr${dd?" due":""}${lv>=5?" max":""}" style="animation-delay:${n*45}ms" href="#train-open-${i}"><span class="vn">${n+1}</span><span class="vi"><b>${l.v}</b><small>${colChip(l.c)} <span class="vt">${tag(l)}</span></small></span><span class="pips" title="Domínio ${lv}/5">${[1,2,3,4,5].map(k=>`<i class="${k<=lv?"on":""}"></i>`).join("")}</span><span class="go">›</span></a>`}).join("")}</div>`,"openlist");
 $("cv").onclick=()=>tOpenList()};

const start=()=>fenS("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");
window.tOpen=function(n){const l=L[n];if(!l)return tOpenList();
 const mv=l.m.split(" "),me=l.c=="Brancas"?"w":"b",notes={};l.nt.split("|").forEach(x=>{const[i,...t]=x.split(":");notes[i]=t.join(":")});
 tShow(tFrame(`<h2>${l.g}</h2><p class="mut">${l.v}, com as ${l.c.toLowerCase()}. ${l.d||""}</p><p><b>Plano:</b> ${l.plan}</p>
 <div class="ops"><button class="btn sec sm" data-s="0">1. Assistir</button><button class="btn sec sm" data-s="1">2. Com guia</button><button class="btn sec sm" data-s="2">3. Memória</button></div>
 <div class="ppm" id="tom" aria-live="polite"></div><div class="mvl" id="tml"></div><div class="ppa" id="opc"></div><p><button class="btn sec sm" data-a="list">Todas as linhas</button></p>`,"open"));
 const bub=coachBox(COACHES[0],`Bem-vindo ao repertório ${l.g}. ${l.plan} Eu narro cada lance, é só ouvir e depois repetir.`,"","op"+n),bp=bub.querySelector("p");$("tc").prepend(bub);let first=1;
 let t,stage;
 const alive=x=>TO===x;
 const say=(s,c)=>{$("tom").textContent=s;$("tom").className="ppm "+(c||"");if(s){bp.textContent=s;if(stage!=1||c)falar(s,c=="bad"?"bravo":c=="ok"?"feliz":"",bub)}};
 const why=k=>notes[k]||auto_(mv[k]||"");
 const auto_=t=>!t?"":t.endsWith("#")?"Xeque-mate!":t.startsWith("O-O")?"Roque: rei seguro e torre ativa.":t.endsWith("+")?"Xeque, com ganho de tempo.":t.includes("x")?"Captura: veja quem recaptura.":/^[NB]/.test(t)?"Desenvolve uma peça.":/^[a-h][45]$/.test(t)?"Ganha espaço e disputa o centro.":"";
 function draw(){const s=t.s,m=t.k<mv.length?sanMove(s,mv[t.k]):null,show=m&&((stage==1&&s.t==me)||t.hint>1),c={};
  if(m&&t.hint==1)c[m.from]="hnt";
  tDraw($("tb"),s,{flip:me=="b",sel:t.sel,lm:t.lm,cls:c});
  const w=$("tb").parentNode;w.querySelector(".opar")?.remove();
  if(show){const p=i=>{const j=me=="b"?63-i:i;return[j%8+.5,(j>>3)+.5]},a=p(m.from),b=p(m.to);
   w.insertAdjacentHTML("beforeend",`<svg class="opar" viewBox="0 0 8 8"><g stroke="#ffaa00" fill="#ffaa00" opacity=".8"><line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke-width=".18"/><circle cx="${b[0]}" cy="${b[1]}" r=".24"/></g></svg>`)}
  $("tml").innerHTML=t.hist.map((x,i)=>(i%2?"":`<span class="n">${i/2+1}.</span>`)+`<span>${x}</span>`).join("")}
 function play(m){const ns=apply(t.s,m,"q");t.hist.push(san(t.s,m,"q",ns));snd(t.s.b[m.to]?"cap":"move");t.s=ns;t.lm=[m.from,m.to];t.k++;t.sel=null;t.hint=0}
 function step(){play(sanMove(t.s,mv[t.k]));draw();say(`${t.hist[t.k-1]}. ${why(t.k-1)}`)}
 function goto(k){t.s=start();t.k=0;t.hist=[];t.lm=null;while(t.k<k)play(sanMove(t.s,mv[t.k]));draw();say(k?`${t.hist[k-1]}. ${why(k-1)}`:"Veja como a linha se desenvolve.")}
 function auto(){const x=t;clearTimeout(x.tm);if(!x.on)return;x.tm=setTimeout(()=>{if(!alive(x)||!x.on)return;if(x.k<mv.length){step();auto()}else{x.on=0;say("Agora repita: toque em “2. Com guia”.","ok");ctl()}},why(x.k-1)?2400:1200)}
 function ctl(){$("opc").innerHTML=stage?`<button class="btn sec sm" data-a="hint">Dica</button><button class="btn sec sm" data-a="again">Reiniciar</button>`:`<button class="btn sec sm" data-a="prev">◀ Voltar</button><button class="btn sm" data-a="toggle">${t.on?"Pausar":"Reproduzir"}</button><button class="btn sec sm" data-a="next">Avançar ▶</button>`}
 function reply(){const x=t;if(x.k>=mv.length)return end();if(x.s.t==me)return;x.busy=1;setTimeout(()=>{if(!alive(x))return;x.busy=0;play(sanMove(x.s,mv[x.k]));draw();if(x.k>=mv.length)end();else say(`Sua vez. ${why(x.k-1)}`)},700)}
 function end(){const S=pzS();t.done=1;S.rv=S.rv||{};S.op=S.op||{};
  if(stage==1)return say("Boa! Agora tente em “3. Memória”.","ok");
  const r=S.rv[l.k]||{lv:0,due:0};
  // só sobe de nível quando a revisão está vencida ou é a primeira vez
  if(t.miss){r.lv=0;r.due=Date.now()+DAY}else if(r.due<=Date.now()){r.lv=Math.min(5,r.lv+1);r.due=Date.now()+GAP[r.lv-1]*DAY}
  S.rv[l.k]=r;if(S.op[l.k]==null||t.miss<S.op[l.k])S.op[l.k]=t.miss;S.xp+=t.miss?2:5;pzW();
  say(t.miss?`Concluída com ${t.miss} erro(s). Volta amanhã para revisão.`:`Sem erros! Domínio ${r.lv}/5.`,"ok");if(!t.miss)burst($("tb").parentNode)}
 function set(s){if(t)clearTimeout(t.tm);stage=s;TO=t={s:start(),k:0,hist:[],sel:null,lm:null,miss:0,hint:0,busy:0,done:0,on:!s,n};
  $("tc").querySelectorAll("[data-s]").forEach(b=>b.classList.toggle("on",+b.dataset.s==s));ctl();draw();
  if(!s){const d=first?6500:0;say(first?"":"Veja como a linha se desenvolve.");first=0;return d?(t.tm=setTimeout(auto,d)):auto()}
  say(s==1?"Repita o lance indicado pela seta.":"Sem ajuda: jogue a linha de memória.");reply()}
 $("tc").onclick=e=>{const b=e.target.closest("button");if(!b||b.closest(".coachb"))return;if(b.dataset.s!=null)return set(+b.dataset.s);const a=b.dataset.a;if(a=="list")return tOpenList();
  if(a=="again")return set(stage);
  if(a=="hint"){if(!t.done){t.hint++;if(stage==2)t.miss++;draw()}return}
  clearTimeout(t.tm);t.on=a=="toggle"&&!t.on;
  if(a=="toggle"){if(t.on){if(t.k>=mv.length)goto(0);auto()}}else goto(Math.max(0,Math.min(mv.length,t.k+(a=="next"?1:-1))));ctl()};
 $("tb").onclick=e=>{const q=e.target.closest(".sq");if(!q||!stage||t.done||t.busy||t.s.t!=me)return;const i=+q.dataset.i,p=t.s.b[i],m=t.sel!=null&&t.sel!=i&&legal(t.s).find(x=>x.from==t.sel&&x.to==i);
  if(m){const ex=sanMove(t.s,mv[t.k]);if(ex.from==m.from&&ex.to==m.to){play(ex);draw();say(`Certo. ${why(t.k-1)}`,"ok");return reply()}
   t.miss++;t.hint++;t.sel=null;snd("illegal");say("Esse não é o lance desta linha. Tente de novo.","bad");return draw()}
  t.sel=p&&colOf(p)==me&&t.sel!=i?i:null;draw()};
 set((pzS().rv||{})[l.k]?2:0)};
})();
