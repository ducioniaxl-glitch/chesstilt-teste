// Treinar: visão do tabuleiro, aberturas, finais, tabuleiro livre + cartão do usuário na barra lateral
/* ---------- barra lateral: cartão do jogador e puzzle do dia ---------- */
function navFill(){if(!me||typeof pzS!="function")return;const S=pzS(),g=lgOf(S.r),u=$("nu"),f=$("nf");if(!u||!f)return;const dd=dailyDone();
 const h1=`<span class="av on">${(names[me.id]||"?")[0].toUpperCase()}</span><div><b>${names[me.id]||""}</b><small>Online · ${rates[me.id]||""} de rating</small></div>`;
 if(u._h!==h1){u._h=h1;u.innerHTML=h1;u.onclick=()=>location.hash="prof"}
 const h2=`<a class="nfd${dd?" ok":""}" href="#puz-daily"><i>${dd?"✓":"🔥"}</i><div><b>Puzzle do dia</b><small>${dd?"Concluído · "+S.dy.n+" dia(s) seguidos":S.dy.n?"Mantenha a sequência: "+S.dy.n+" dia(s)":"Um desafio novo todo dia"}</small></div></a>
  <div class="nfl" style="--g:${g[2]}"><span>${g[1]}</span><b>${S.r}</b><small>puzzles</small></div>`;
 if(f._h!==h2){f._h=h2;f.innerHTML=h2}}
/* ---------- utilidades ---------- */
let trTm=null,TV=null,TO=null,TF=null,TE=null;
const TIPS=["Antes de cada lance, pergunte: o que o adversário ameaça?","Controle o centro com peões e peças.","Desenvolva todas as peças antes de atacar.","Roque cedo: rei seguro, torre ativa.","Torres amam colunas abertas.","Um cavalo na borda é um cavalo na lata.","Troque peças quando estiver na frente.","Em finais, o rei é uma peça de ataque.","Peões passados devem ser empurrados.","Xeques e capturas primeiro: calcule os lances forçados.","Não mova a mesma peça duas vezes na abertura sem motivo.","Procure peças sem defesa antes de qualquer plano.","Se está perdendo, complique. Se está ganhando, simplifique.","Dois bispos valem mais que bispo e cavalo em posições abertas.","Cuidado com o mate do pastor nas primeiras jogadas.","Leve tempo nos lances críticos, jogue rápido nos óbvios.","Torre atrás do peão passado, seu ou do adversário.","Pense no plano do adversário, não só no seu.","Reveja suas partidas: o erro de hoje é a lição de amanhã.","Ritmo ajuda: resolva alguns puzzles todo dia."];
function tDraw(box,s,o){o=o||{};const fl=!!o.flip,cells=[],ms=o.sel!=null?legal(s).filter(m=>m.from==o.sel):[];
 for(let k=0;k<64;k++){const i=fl?63-k:k,p=o.nopc?"":s.b[i];let cl="sq "+(((i>>3)+(i&7))%2?"d":"l");
  if(o.lm&&o.lm.includes(i))cl+=" lm";if(i==o.sel)cl+=" sel";if(ms.some(m=>m.to==i))cl+=p?" cap":" mv";if(o.cls&&o.cls[i])cl+=" "+o.cls[i];
  if(!o.nopc&&p&&p.toUpperCase()=="K"&&colOf(p)==s.t&&inCheck(s))cl+=" chk";
  cells.push({i,p,cls:cl,html:o.nocrd?(p?pcs(p):""):`${(k&7)==0?`<b class="rk">${8-(i>>3)}</b>`:""}${k>>3==7?`<b class="fl">${F[i&7]}</b>`:""}${p?pcs(p):""}`})}
 paint(box,cells,{flip:fl,anim:o.anim!==false})}
function sanMove(s,t){t=t.replace(/[+#!?]/g,"");const lg=legal(s);
 if(t[0]=="O")return lg.find(m=>m.cs==(t=="O-O"?1:2));
 const mm=/^([NBRQK])?([a-h])?([1-8])?(x)?([a-h][1-8])(=([QRBN]))?$/.exec(t);if(!mm)return null;
 let pc=mm[1]||"P",dest=sqi(mm[5]),df=mm[2],dr=mm[3];
 if(pc=="P"&&!mm[4]){df=mm[5][0];dr=null}
 return lg.find(m=>s.b[m.from].toUpperCase()==pc&&m.to==dest&&(!df||sqn(m.from)[0]==df)&&(!dr||sqn(m.from)[1]==dr))}
const uciOf=m=>sqn(m.from)+sqn(m.to)+(m.pr?"q":"");
function tShow(html,cls){const v=$("v-train");v.dataset.s=cls||"hub";v.innerHTML=html}
function tLeave(){clearInterval(trTm);trTm=null;TV=TO=TF=TE=null}
const tFrame=(side,title)=>`<div class="tp"><div class="tpl"><div class="tbw"><div id="tb" class="tb"></div></div></div><div class="tpr"><div class="card" id="tc"><a class="bk" href="#train">Treinar</a>${side}</div></div></div>`;
/* ---------- rota ---------- */
function trainRoute(x){tLeave();const p=x.split("-");
 if(p[1]=="vis")return tVis();if(p[1]=="open")return p[2]!=null?tOpen(+p[2]):tOpenList();
 if(p[1]=="end")return p[2]!=null?tEnd(+p[2]):tEndList();if(p[1]=="board")return tFree();tHub()}
/* ---------- menu ---------- */
const TI={
 eye:'<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
 book:'<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM4 19a2 2 0 012-2h13M9 7h6"/></svg>',
 crown:'<svg viewBox="0 0 24 24"><path d="M4 18h16M5 18l-1-10 5 4 3-7 3 7 5-4-1 10z"/></svg>',
 grid:'<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></svg>',
 bot:'<svg viewBox="0 0 24 24"><rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4M9 13v1M15 13v1M9 17h6"/></svg>',
 shield:'<svg viewBox="0 0 24 24"><path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
 redo:'<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 109-9 9 9 0 00-7 3.500M3 4v4h4"/><path d="M12 8v4l3 2"/></svg>',
 flag:'<svg viewBox="0 0 24 24"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>',
 compass:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/></svg>',
 duel:'<svg viewBox="0 0 24 24"><path d="M5 19L19 5M14 5h5v5M5 5l14 14M5 10V5h5"/></svg>',
 ask:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 115 .5c0 1.500-2.500 2-2.500 3.500M12 17h.01"/></svg>',
 lock:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',
 search:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>'};
const tIco=k=>TI[k];
const mdCard=o=>{const tg=o.href?"a":"button",lk=o.lk;return`<${tg} class="md${lk?" lk":""}${o.cls?" "+o.cls:""}" style="--h:${o.h}"${o.href?` href="${o.href}"`:` data-r="${o.r}"`}><i>${TI[o.i]}</i><b>${o.t}</b><small>${o.d}</small>${o.s?`<span class="mst">${o.s}</span>`:""}${lk?`<em class="lkb">${TI.lock}</em>`:""}</${tg}>`};
function tHub(){const S=pzS(),d=new Date(),tip=TIPS[(d.getFullYear()*372+d.getMonth()*31+d.getDate())%TIPS.length],lv=lvOf(S.xp),
 bd=S.bd||[],cv=bd.filter(x=>x.w>=70).length,sp=Object.keys(S.sp||{}).length,rv=S.rv||{},L=window.LINHAS||[],dom=L.filter(l=>rv[l.k]&&rv[l.k].lv>0).length;
 tShow(`<div class="ph th" style="--g:#4fd8c8"><div class="phb"><i></i><i></i><i></i></div><div class="phi"><small>Academia</small><h1>Treinar</h1><p class="mut">Ferramentas para evoluir sem pressa: visão, teoria, finais e treinos feitos com os seus próprios erros.</p>
  <div class="lvl"><span>Nível ${lv.l}</span><div class="prg"><i style="width:${lv.a/lv.n*100}%"></i></div><small>${lv.a}/${lv.n} XP</small></div></div>
  <div class="phs"><div><b>${dom}</b><span>linhas dominadas</span></div><div><b>${Object.keys(S.en||{}).length}/${ENDS.length}</b><span>finais vencidos</span></div><div><b>${S.vis|0}</b><span>recorde de visão</span></div><div><b>${sp}/5</b><span>rivais vencidos</span></div></div></div>
 <h3 class="sec">Praticar</h3>
 <div class="modes tmodes">
 ${mdCard({href:"#train-vis",h:190,i:"eye",t:"Visão do tabuleiro",d:"Ache as casas pelo nome em 30 segundos.",s:"Recorde "+(S.vis|0)})}
 ${mdCard({href:"#train-open",h:285,i:"book",t:"Aberturas",d:"Assista, repita com guia e revise de memória.",s:dom+" de "+(L.length||OPEN.length)+" linhas"})}
 ${mdCard({href:"#train-end",h:150,i:"crown",t:"Finais",d:"Dê mate contra o computador sem afogar.",s:Object.keys(S.en||{}).length+"/"+ENDS.length+" vencidos"})}
 ${mdCard({href:"#train-board",h:40,i:"grid",t:"Tabuleiro livre",d:"Mexa como quiser, volte lances, copie o FEN.",s:"Sem regras de treino"})}</div>
 <h3 class="sec">Jogue e corrija</h3>
 <div class="modes tmodes">
 ${mdCard({r:"sp",h:8,i:"bot",t:"Sparring",d:"Suba uma escada de rivais, um por um.",s:sp?sp+" de 5 vencidos":"Não começou"})}
 ${mdCard({r:"sh",h:205,i:"shield",t:"Escudo anti-capivarada",d:"Pare de deixar peças penduradas em partidas reais.",s:S.sh?"Recorde "+S.sh:"Novo"})}
 ${mdCard({r:"bt",h:335,i:"redo",t:"Treino de erros",d:"Nunca repita os seus próprios erros.",s:bd.length?bd.length+(bd.length==1?" erro seu":" erros seus"):"Analise partidas",lk:!bd.length})}
 ${mdCard({r:"ct",h:48,i:"flag",t:"Conversão",d:"Vença as partidas que você estava ganhando.",s:cv?cv+(cv==1?" posição":" posições"):"Analise partidas",lk:!cv})}</div>
 <div class="card tip"><span>💡</span><div><b>Dica do dia</b><p>${tip}</p></div></div>`)}
/* ---------- visão do tabuleiro ---------- */
function tVis(){const S=pzS();TV={fl:S.vf?1:0,n:0,miss:0,end:0,t:null,over:0,flash:null,tg:null,cb:0,start:0};
 tShow(tFrame(`<h2>Visão do tabuleiro</h2><p class="mut">Toque na casa pedida. Você tem 30 segundos. Cada erro custa 2 segundos.</p><div id="tvq" class="tvq">—</div><div class="tbar"><i id="tvt"></i></div><div class="phs tvs"><div><b id="tvn">0</b><span>acertos</span></div><div><b id="tvm">0</b><span>erros</span></div><div><b>${S.vis|0}</b><span>recorde</span></div></div>
 <div class="seg" id="tvf"><button data-f="0" class="${TV.fl?"":"on"}">♔ Brancas embaixo</button><button data-f="1" class="${TV.fl?"on":""}">♚ Pretas embaixo</button></div><button class="btn wide" id="tvg">Começar</button>`,"vis"));
 $("tvf").onclick=e=>{const b=e.target.closest("button");if(!b||TV.start)return;TV.fl=+b.dataset.f;pzS().vf=TV.fl;pzW();[...$("tvf").children].forEach(c=>c.classList.toggle("on",c==b));vDraw()};
 $("tvg").onclick=vGo;$("tb").onclick=e=>{const q=e.target.closest(".sq");if(!q||!TV||!TV.start||TV.over)return;vPick(+q.dataset.i)};vDraw()}
function vDraw(){if(!TV)return;const c={};if(TV.flash)c[TV.flash[0]]=TV.flash[1];tDraw($("tb"),fenS("8/8/8/8/8/8/8/8 w - - 0 1"),{flip:TV.fl,nopc:1,nocrd:!!TV.start,cls:c,anim:false})}
function vGo(){TV.n=TV.miss=0;TV.over=0;TV.start=Date.now();TV.end=TV.start+30000;TV.tg=vNew();$("tvg").style.display="none";$("tvf").style.pointerEvents="none";snd("start");vDraw();$("tvq").textContent=sqn(TV.tg);
 trTm=setInterval(()=>{if(!TV)return;const left=TV.end-Date.now();$("tvt").style.width=Math.max(0,left/300)+"%";if(left<=0)vEnd()},60)}
function vNew(){let q;do{q=Math.random()*64|0}while(q==TV.tg);return q}
function vPick(i){if(i==TV.tg){TV.n++;TV.flash=[i,"okk"];snd("move");TV.tg=vNew()}else{TV.miss++;TV.end-=2000;TV.flash=[i,"bdd"];snd("illegal")}
 $("tvn").textContent=TV.n;$("tvm").textContent=TV.miss;$("tvq").textContent=sqn(TV.tg);vDraw();const t=TV;setTimeout(()=>{if(TV==t){TV.flash=null;vDraw()}},260)}
function vEnd(){if(!TV||TV.over)return;TV.over=1;clearInterval(trTm);const S=pzS(),rec=TV.n>(S.vis|0);if(rec){S.vis=TV.n;S.xp+=3}S.xp+=Math.floor(TV.n/3);pzW();snd("over");
 $("tvq").innerHTML=`<span class="big">${TV.n}</span> casas${rec?" · 🏆 novo recorde!":""}`;$("tvg").style.display="";$("tvg").textContent="Jogar de novo";TV.start=0;$("tvf").style.pointerEvents="";$("tvg").onclick=()=>tVis()}
/* ---------- aberturas ---------- */
const OPEN=[
 ["Italiana","Brancas","e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 d6 O-O O-O","Desenvolvimento rápido e pressão sobre f7. Clássica e muito jogável."],
 ["Ruy Lopez","Brancas","e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O","A abertura dos mestres: pressão lenta sobre o cavalo que defende e5."],
 ["Gambito da Rainha","Brancas","d4 d5 c4 e6 Nc3 Nf6 Bg5 Be7 e3 O-O Nf3 Nbd7","Oferece um peão de flanco para ganhar o centro. Posições sólidas."],
 ["Sistema Londres","Brancas","d4 d5 Bf4 Nf6 e3 e6 Nf3 Bd6 Bg3 O-O Nbd2 c5 c3 Nc6","Montagem fácil de aprender, serve contra quase tudo."],
 ["Inglesa","Brancas","c4 e5 Nc3 Nf6 Nf3 Nc6 g3 d5 cxd5 Nxd5 Bg2 Nb6 O-O Be7","Uma Siciliana com cores trocadas. Flexível e estratégica."],
 ["Gambito do Rei","Brancas","e4 e5 f4 exf4 Nf3 g5 h4 g4 Ne5 Nf6 Bc4 d5 exd5 Bd6","Romântica: sacrifica peão por ataque rápido."],
 ["Siciliana Najdorf","Pretas","e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6 Be3 e5 Nb3 Be6","Luta por vitória como pretas. Rica e afiada."],
 ["Defesa Francesa","Pretas","e4 e6 d4 d5 Nc3 Nf6 Bg5 Be7 e5 Nfd7 Bxe7 Qxe7 f4 O-O","Estrutura sólida, contra-ataque na ala da dama."],
 ["Caro-Kann","Pretas","e4 c6 d4 d5 Nc3 dxe4 Nxe4 Bf5 Ng3 Bg6 h4 h6 Nf3 Nd7","Muito segura: o bispo sai antes de fechar a cadeia de peões."],
 ["Índia do Rei","Pretas","d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6","Deixa o centro para as brancas e ataca depois."],
 ["Escandinava","Pretas","e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5","Desafia o peão do rei logo de cara. Fácil de aprender."],
 ["Defesa Petrov","Pretas","e4 e5 Nf3 Nf6 Nxe5 d6 Nf3 Nxe4 d4 d5 Bd3 Nc6 O-O Be7","Contra-ataca em vez de defender. Simétrica e sólida."]];
function tOpenList(){const S=pzS();tShow(`<div class="ph th" style="--g:#e8b4ff"><div class="phb"><i></i><i></i><i></i></div><div class="phi"><small>Treinar</small><h1>Aberturas</h1><p class="mut">Escolha uma linha. O computador joga o lado adversário e você precisa achar os lances certos.</p></div></div><div class="modes opl">${OPEN.map((o,i)=>{const b=(S.op||{})[o[0]];return`<a class="md" style="--h:${(i*47+20)%360}" href="#train-open-${i}"><i>${pcsIco(o[1]=="Brancas"?"N":"n")}</i><b>${o[0]}${b!=null?(b==0?" ✓":" ·"):""}</b><small>${o[1]} · ${o[2].split(" ").length} lances${b!=null?" · melhor: "+b+" erro(s)":""}</small></a>`}).join("")}</div>`,"openlist")}
const pcsIco=p=>`<span class="pcw2">${pcs(p)}</span>`;
function tOpen(n){const o=OPEN[n];if(!o)return tOpenList();const mv=o[2].split(" ");TO={n,mv,k:0,s:fenS("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"),me:o[1]=="Brancas"?"w":"b",sel:null,lm:null,miss:0,done:0,busy:0,hint:0,hist:[]};
 tShow(tFrame(`<div class="pph"><span class="chip" style="--h:${(n*47+20)%360}">Abertura</span><span class="rt">${o[1]}</span></div><h2>${o[0]}</h2><p class="mut">${o[3]}</p><div class="stp" id="tos"></div><div class="ppm" id="tom">Sua vez. Faça o lance da teoria.</div><div class="mvl" id="tml"></div><div class="ppa"><button class="btn sec sm" id="toh">💡 Dica</button><button class="btn sec sm" id="tor">↻ Reiniciar</button><button class="btn" id="ton">Próxima ➜</button></div>`,"open"));
 $("tb").onclick=e=>{const q=e.target.closest(".sq");if(!q||!TO||TO.done||TO.busy)return;oClick(+q.dataset.i)};
 $("toh").onclick=()=>{if(TO&&!TO.done){TO.hint=1;oDraw()}};$("tor").onclick=()=>tOpen(n);$("ton").onclick=()=>location.hash="train-open-"+((n+1)%OPEN.length);
 TO.fl=TO.me=="b";oDraw();if(TO.me=="b")oBot()}
function oDraw(){const t=TO,s=t.s,c={};if(t.hint&&!t.done){const m=sanMove(s,t.mv[t.k]);if(m){c[m.from]="hnt";if(t.hint>1)c[m.to]="hnt"}}
 tDraw($("tb"),s,{flip:t.fl,sel:t.sel,lm:t.lm,cls:c});$("tos").innerHTML=t.mv.map((_,i)=>`<i class="${i<t.k?"f":i==t.k?"c":""}"></i>`).join("");
 $("tml").innerHTML=t.hist.map((x,i)=>(i%2?"":`<span class="n">${i/2+1}.</span>`)+`<span>${x}</span>`).join("")}
function oPlay(m){const s=TO.s,ns=apply(s,m,"q");TO.hist.push(san(s,m,"q",ns));TO.s=ns;TO.lm=[m.from,m.to];TO.k++;TO.sel=null;TO.hint=0;snd(inCheck(ns)?"check":s.b[m.to]?"cap":"move")}
function oClick(i){const s=TO.s,p=s.b[i];if(s.t!=TO.me)return;const m=TO.sel!=null&&TO.sel!=i&&legal(s).find(x=>x.from==TO.sel&&x.to==i);
 if(m){const ex=sanMove(s,TO.mv[TO.k]);if(ex&&ex.from==m.from&&ex.to==m.to){oPlay(ex);oDraw();return oAfter()}
  TO.miss++;snd("illegal");TO.sel=null;TO.hint=Math.min(2,TO.hint+1);const b=$("tb");b.classList.remove("shk");void b.offsetWidth;b.classList.add("shk");$("tom").textContent="Esse não é o lance da teoria"+(TO.miss>1?" ("+TO.miss+" erros)":"")+". Tente de novo.";$("tom").className="ppm bad";return oDraw()}
 TO.sel=p&&colOf(p)==TO.me&&TO.sel!=i?i:null;oDraw()}
function oAfter(){if(TO.k>=TO.mv.length)return oEnd();$("tom").textContent="Boa!";$("tom").className="ppm ok";oBot()}
function oBot(){const t=TO;if(t.s.t==t.me||t.k>=t.mv.length)return;t.busy=1;setTimeout(()=>{if(TO!=t)return;const m=sanMove(t.s,t.mv[t.k]);if(m)oPlay(m);t.busy=0;oDraw();if(t.k>=t.mv.length)oEnd();else{$("tom").textContent="Sua vez.";$("tom").className="ppm"}},520)}
function oEnd(){const t=TO,S=pzS();t.done=1;S.op=S.op||{};const nm=OPEN[t.n][0],b=S.op[nm];if(b==null||t.miss<b)S.op[nm]=t.miss;S.xp+=t.miss?2:5;pzW();snd(t.miss?"over":"mate");
 $("tom").className="ppm ok";$("tom").textContent=t.miss?`Linha concluída com ${t.miss} erro(s). Repita para zerar!`:"Perfeito! Linha aprendida sem erros. ✓";if(!t.miss)burst($("tb").parentNode);oDraw()}
/* ---------- finais ---------- */
const ENDS=[
 ["Rei e Dama","Aprenda a encurralar o rei sem dar afogamento.","4k3/8/8/8/8/8/8/3QK3 w - - 0 1"],
 ["Rei e Torre","Use a regra da caixa: reduza o espaço do rei adversário.","4k3/8/8/8/8/8/8/R3K3 w - - 0 1"],
 ["Duas Torres","O mate da escada: uma torre corta, a outra dá xeque.","4k3/8/8/8/8/8/8/R3K2R w - - 0 1"],
 ["Dois Bispos","Diagonais cruzadas empurram o rei para o canto.","4k3/8/8/8/8/8/8/2B1KB2 w - - 0 1"],
 ["Rei e Peão","Oposição e promoção. Chegue à oitava fileira!","8/8/8/4k3/8/4K3/4P3/8 w - - 0 1"]];
function tEndList(){const S=pzS();tShow(`<a class="bk" href="#train">Treinar</a><div class="ph th" style="--g:#ffd166"><div class="phb"><i></i><i></i><i></i></div><div class="phi"><small>Treinar</small><h1>Finais</h1><p class="mut">Você tem as brancas e o computador defende. Dê o xeque-mate (ou promova o peão) sem afogar.</p></div></div><div class="modes opl">${ENDS.map((e,i)=>`<a class="md" style="--h:${40+i*55}" href="#train-end-${i}"><i>${pcsIco(["Q","R","R","B","P"][i])}</i><b>${e[0]}${(S.en||{})[e[0]]?" ✓":""}</b><small>${e[1]}</small></a>`).join("")}</div>`,"endlist")}
function tEnd(n){const e=ENDS[n];if(!e)return tEndList();TE={n,s:fenS(e[2]),sel:null,lm:null,busy:0,done:0,mv:0,hist:[]};
 tShow(tFrame(`<div class="pph"><span class="chip" style="--h:${40+n*55}">Final</span><span class="rt">♔ Brancas</span></div><h2>${e[0]}</h2><p class="mut">${e[1]}</p><div class="ppm" id="tom">Sua vez.</div><div class="mvl" id="tml"></div><div class="ppa"><button class="btn sec sm" id="tor">↻ Reiniciar</button><button class="btn" id="ton">Próximo final ➜</button></div>`,"end"));
 $("tb").onclick=e=>{const q=e.target.closest(".sq");if(!q||!TE||TE.done||TE.busy)return;eClick(+q.dataset.i)};$("tor").onclick=()=>tEnd(n);$("ton").onclick=()=>location.hash="train-end-"+((n+1)%ENDS.length);eDraw()}
function eDraw(){tDraw($("tb"),TE.s,{sel:TE.sel,lm:TE.lm});$("tml").innerHTML=TE.hist.map((x,i)=>(i%2?"":`<span class="n">${i/2+1}.</span>`)+`<span>${x}</span>`).join("")}
function eClick(i){const s=TE.s,p=s.b[i];if(s.t!="w")return;const m=TE.sel!=null&&TE.sel!=i&&legal(s).find(x=>x.from==TE.sel&&x.to==i);
 if(m){const ns=apply(s,m,"q");TE.hist.push(san(s,m,"q",ns));TE.s=ns;TE.lm=[m.from,m.to];TE.sel=null;TE.mv++;snd(inCheck(ns)?"check":s.b[m.to]?"cap":"move");eDraw();return eAfter()}
 TE.sel=p&&colOf(p)=="w"&&TE.sel!=i?i:null;eDraw()}
function eStatus(s){const lg=legal(s);if(!lg.length)return inCheck(s)?"mate":"stale";if(insuf(s.b))return"insuf";if(s.h>=100)return"50";return null}
function eAfter(){const st=eStatus(TE.s),pr=TE.s.b.some(p=>p=="Q")&&TE.n==4;
 if(st)return eEnd(st);if(TE.n==4&&TE.s.b.some(p=>p=="Q")){return eEnd("promo")}
 TE.busy=1;const t=TE;botAsk(t.s,3).then(m=>{if(TE!=t)return;if(!m){return eEnd("stale")}const ns=apply(t.s,m,"q");t.hist.push(san(t.s,m,"q",ns));t.lm=[m.from,m.to];snd(t.s.b[m.to]?"cap":"move");t.s=ns;t.busy=0;eDraw();const st2=eStatus(ns);if(st2)eEnd(st2)})}
function eEnd(st){const t=TE,S=pzS();t.done=1;t.busy=0;const win=st=="mate"||st=="promo";
 $("tom").className="ppm "+(win?"ok":"bad");$("tom").textContent=win?(st=="promo"?"Peão promovido! Agora é só dar o mate. ✓":"Xeque-mate em "+t.mv+" lances! ✓"):{stale:"Afogamento: empate. Deixe uma casa livre para o rei.",insuf:"Material insuficiente: empate.","50":"Regra dos 50 lances: empate."}[st];
 if(win){S.en=S.en||{};S.en[ENDS[t.n][0]]=1;S.xp+=4;pzW();snd("mate");burst($("tb").parentNode)}else snd("over");eDraw()}
/* ---------- tabuleiro livre ---------- */
function tFree(){TF={s:fenS("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"),past:[],fut:[],sel:null,lm:null,fl:false,hist:[]};
 tShow(tFrame(`<h2>Tabuleiro livre</h2><p class="mut">Mova peças dos dois lados, desfaça, vire o tabuleiro e compartilhe a posição.</p><div class="ppm" id="tom"></div><div class="mvl" id="tml"></div><div class="ppa"><button class="btn sec sm" id="fu1">↶ Desfazer</button><button class="btn sec sm" id="fu2">↷ Refazer</button><button class="btn sec sm" id="fu3">⇅ Virar</button><button class="btn sec sm" id="fu4">⟲ Início</button></div><div class="ppa"><button class="btn sec sm" id="fu5">📋 Copiar FEN</button><button class="btn sec sm" id="fu6">📥 Colar FEN</button><button class="btn sec sm" id="fu7">🗑 Limpar</button></div>`,"free"));
 $("tb").onclick=e=>{const q=e.target.closest(".sq");if(!q||!TF)return;fClick(+q.dataset.i)};
 $("fu1").onclick=()=>{if(TF.past.length){TF.fut.push([TF.s,TF.lm,TF.hist.pop()]);[TF.s,TF.lm]=TF.past.pop();TF.sel=null;fDraw()}};
 $("fu2").onclick=()=>{if(TF.fut.length){TF.past.push([TF.s,TF.lm]);const f=TF.fut.pop();TF.s=f[0];TF.lm=f[1];TF.hist.push(f[2]);TF.sel=null;fDraw()}};
 $("fu3").onclick=()=>{TF.fl=!TF.fl;fDraw()};
 $("fu4").onclick=()=>fReset("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1");
 $("fu7").onclick=()=>fReset("4k3/8/8/8/8/8/8/4K3 w - - 0 1");
 $("fu5").onclick=()=>{const f=toFen(TF.s,TF.hist.length);navigator.clipboard.writeText(f).then(()=>{$("fu5").textContent="✓ Copiado";setTimeout(()=>$("fu5").textContent="📋 Copiar FEN",1400)}).catch(()=>prompt("FEN:",f))};
 $("fu6").onclick=()=>{const f=prompt("Cole o FEN:");if(f&&/^[pnbrqkPNBRQK1-8\/]+ [wb]/.test(f.trim()))fReset(f.trim());else if(f)alert("FEN inválido.")};fDraw()}
function fReset(f){try{TF.s=fenS(f);if(!TF.s.b.includes("K")||!TF.s.b.includes("k"))throw 0}catch(e){return alert("FEN inválido.")}TF.past=[];TF.fut=[];TF.hist=[];TF.sel=null;TF.lm=null;fDraw()}
function fDraw(){const s=TF.s;tDraw($("tb"),s,{flip:TF.fl,sel:TF.sel,lm:TF.lm});const lg=legal(s).length;
 $("tom").textContent=!lg?(inCheck(s)?"Xeque-mate!":"Afogamento (empate)"):"Vez das "+(s.t=="w"?"brancas":"pretas")+(inCheck(s)?" — xeque!":"");
 $("tml").innerHTML=TF.hist.map((x,i)=>(i%2?"":`<span class="n">${(i>>1)+1}.</span>`)+`<span>${x}</span>`).join("")}
function fClick(i){const s=TF.s,p=s.b[i],m=TF.sel!=null&&TF.sel!=i&&legal(s).find(x=>x.from==TF.sel&&x.to==i);
 if(m){const ns=apply(s,m,"q");TF.past.push([s,TF.lm]);TF.fut=[];TF.hist.push(san(s,m,"q",ns));TF.s=ns;TF.lm=[m.from,m.to];TF.sel=null;snd(!legal(ns).length&&inCheck(ns)?"mate":inCheck(ns)?"check":s.b[m.to]?"cap":"move");return fDraw()}
 TF.sel=p&&colOf(p)==s.t&&TF.sel!=i?i:null;fDraw()}
