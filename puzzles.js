// Puzzles: temas, treino, corrida, sobrevivência, puzzle diário e rating
const PZD=Object.assign({},typeof PZT!="undefined"?PZT:{},typeof PZM!="undefined"?PZM:{});
/* [id, nome, descrição, peça da capa, matiz, explicação mostrada ao resolver] */
const TT=[
 ["pendurada","Peça pendurada","Uma peça do adversário está sem proteção. Pegue de graça.","Q",95,"Antes de calcular qualquer coisa, procure peças sem defesa: elas são dinheiro na mesa."],
 ["garfo","Garfo","Ataque duas peças ao mesmo tempo.","N",28,"Um garfo ataca dois alvos de uma vez. O adversário só consegue salvar um deles. Cavalos e peões são ótimos garfeiros."],
 ["cravada","Cravada","Aproveite uma peça que não pode sair do lugar.","B",200,"Uma peça cravada não pode se mover sem expor algo mais valioso (ou o rei). Ataque-a de novo e de novo."],
 ["espeto","Espeto","Ataque a peça valiosa e leve a que está atrás.","R",340,"No espeto a peça valiosa é forçada a sair e a de trás cai. É o inverso da cravada."],
 ["descoberto","Ataque descoberto","Mova uma peça e revele o ataque de outra.","K",270,"Ao tirar uma peça da frente, a de trás passa a atacar. Se o lance da frente também ameaça algo, o adversário não dá conta dos dois."],
 ["presa","Peça presa","Uma peça sem casas seguras para fugir.","B",170,"Conte as casas de fuga da peça: se todas estão cobertas, ela está presa e será capturada."],
 ["defensor","Defensor removido","Elimine ou afaste quem protege o alvo.","P",50,"Se uma peça é protegida por outra, tire o defensor do caminho e o alvo fica indefeso."],
 ["sacrificio","Sacrifício","Entregue material hoje para ganhar mais amanhã.","Q",0,"Nem toda troca ruim é ruim. Calcule até o fim: o material entregue volta com juros."],
 ["promo","Promoção","Leve o peão até a última fileira.","P",140,"Um peão perto da promoção vale muito mais do que parece. Calcule se ele chega antes do adversário."],
 ["xeque","Xeque que ganha","Um xeque forçado que decide a posição.","K",310,"Xeques obrigam o adversário a responder, e isso desmonta defesas. Veja sempre os xeques primeiro."]];
const MT=[
 ["mate1","Mate em 1","Dê o xeque-mate neste lance.","Q",120,"Procure todos os xeques: um deles não deixa saída ao rei."],
 ["mate2","Mate em 2","Xeque-mate no segundo lance, não importa o que o adversário faça.","R",175,"Procure o lance que não deixa defesa. Muitas vezes é um lance silencioso, sem xeque."],
 ["mate3","Mate em 3","Três lances para o xeque-mate. Calcule com calma.","N",225,"Comece pelos lances forçados (xeques e capturas) e reduza as respostas do rei."],
 ["corredor","Mate do corredor","O rei preso atrás dos próprios peões.","R",210,"Sem casas de fuga na segunda fileira, uma torre ou dama na última fileira dá mate."],
 ["sufocado","Mate sufocado","O rei cercado pelas próprias peças, e um cavalo dá o golpe.","N",280,"Só o cavalo ataca por cima das peças. Um rei sem casas livres é vítima perfeita."],
 ["anastacia","Mate de Anastácia","Cavalo e torre prendem o rei na lateral.","N",20,"O cavalo cobre as casas de fuga e a torre (ou dama) dá o mate na coluna da borda."],
 ["arabe","Mate árabe","Torre e cavalo contra o rei no canto.","R",45,"A torre dá xeque ao lado do rei e o cavalo a protege, fechando o canto."],
 ["bispos","Mate dos dois bispos","Os bispos trabalham juntos em diagonais cruzadas.","B",160,"Um bispo dá o xeque e o outro cobre as casas de fuga: o rei não tem para onde ir."],
 ["duplo","Xeque duplo","Duas peças dando xeque ao mesmo tempo.","K",330,"No xeque duplo não dá para capturar nem bloquear: só o rei se move. Se ele não tem casas, é mate."],
 ["descoberta","Mate descoberto","A peça que se move libera o xeque de outra.","B",250,"A peça que se mexe pode ainda atacar outra coisa, e o xeque descoberto não pode ser ignorado."]];
const ALLT=TT.concat(MT),THM={};ALLT.forEach(t=>THM[t[0]]=t);
const pzA=th=>PZD[th]||[],pzGet=(th,i)=>{const a=pzA(th)[i];return a?{th,i,fen:a[0],line:a[1].split(" "),r:a[2],m:MT.some(t=>t[0]==th)}:null};
const LG=[[0,"Bronze","#c98b4e"],[900,"Prata","#b7c2cf"],[1200,"Ouro","#f4c542"],[1500,"Platina","#4fd8c8"],[1800,"Diamante","#69b4ff"],[2100,"Mestre","#c77dff"]];
const lgOf=r=>{let x=LG[0];for(const l of LG)if(r>=l[0])x=l;return x};
const mated=s=>!legal(s).length&&inCheck(s);
function fenS(f){const[p,t,c,e]=f.split(" "),b=[];for(const ch of p){if(ch=="/")continue;if(ch>"0"&&ch<"9")for(let i=0;i<+ch;i++)b.push("");else b.push(ch)}return{b,t,c:!c||c=="-"?"":c,ep:e&&e!="-"?sqi(e):-1,h:0}}
const todayK=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const yestK=()=>{const d=new Date(Date.now()-864e5);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
/* ---------- progresso salvo ---------- */
let PSC=null,PSU=null;
function pzS(){if(PSC&&PSU===me.id)return PSC;PSU=me.id;let o={},old=0;try{o=JSON.parse(localStorage.getItem("pz2_"+me.id)||"{}")}catch(e){}try{old=+localStorage.getItem("pzr_"+me.id)||0}catch(e){}
 PSC=Object.assign({r:old||800,h:[],d:{},cl:0,best:0,dy:{last:"",n:0,bn:0},rush:{3:0,5:0},sv:0,xp:0,tot:0,ok:0},o);return PSC}
const pzW=()=>{try{localStorage.setItem("pz2_"+me.id,JSON.stringify(PSC))}catch(e){}};
function pzElo(win,pr,k){const S=pzS(),e=1/(1+Math.pow(10,(pr-S.r)/400)),n=Math.max(100,Math.round(S.r+(k||28)*((win?1:0)-e))),d=n-S.r;S.r=n;S.h.push(n);if(S.h.length>60)S.h.shift();return d}
const lvOf=xp=>{const l=Math.floor(Math.sqrt(xp/8))+1;return{l,a:xp-(l-1)*(l-1)*8,n:l*l*8-(l-1)*(l-1)*8}};
const thDone=th=>{const d=pzS().d[th]||{};return Object.values(d).filter(v=>v>0).length};
function pzRes(th,i,code){const S=pzS(),d=S.d[th]=S.d[th]||{};if(d[i]==1)return;if(d[i]==2&&code==0)return;d[i]=code}
const pzTotal=()=>ALLT.reduce((n,t)=>n+pzA(t[0]).length,0),pzSolved=()=>ALLT.reduce((n,t)=>n+thDone(t[0]),0);
function pzDaily(){const k=todayK();let h=7;for(const c of k)h=(h*31+c.charCodeAt(0))>>>0;const all=[];for(const t of ALLT)pzA(t[0]).forEach((p,i)=>{if(p[2]>=800&&p[2]<=1700&&p[1].split(" ").length<=3)all.push([t[0],i])});if(!all.length)return null;const[th,i]=all[h%all.length];return{th,i}}
const dailyDone=()=>pzS().dy.last==todayK()&&pzS().dy.ok;
/* ---------- esqueleto ---------- */
let pp=null,ppTm=null,run=null;
function pzBuild(){const v=$("v-puz");if(v._b)return;v._b=1;
 v.innerHTML=`<div id="pz-hub"></div><div id="pz-map"></div><div id="pz-play"><div class="ppbar"><a class="bk" id="ppx" href="#puz">Puzzles</a></div><div class="pp"><div class="ppl"><div id="pphd"></div><div id="ppw"><div id="ppb"></div><div id="ppov"></div></div></div><div class="ppr"><div class="card" id="ppc"></div></div></div></div>`;
 $("ppb").onclick=ppClick;
 $("ppc").onclick=e=>{const b=e.target.closest("[data-a]");if(!b)return;({hint:ppHint,sol:ppSol,redo:ppRedo,next:ppNext,back:ppBack}[b.dataset.a]||(()=>0))()};
 $("pz-hub").onpointermove=e=>{const c=e.target.closest(".tc");if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*10+"deg");c.style.setProperty("--rx",-((e.clientY-r.top)/r.height-.5)*10+"deg");c.style.setProperty("--mx",(e.clientX-r.left)/r.width*100+"%");c.style.setProperty("--my",(e.clientY-r.top)/r.height*100+"%")};
 $("pz-hub").onpointerout=e=>{const c=e.target.closest(".tc");if(c&&!c.contains(e.relatedTarget)){c.style.setProperty("--ry","0deg");c.style.setProperty("--rx","0deg")}}}
const pzShow=n=>{["hub","map","play"].forEach(x=>$("pz-"+x).style.display=x==n?"":"none");$("v-puz").dataset.s=n};
function pzLeave(){clearInterval(ppTm);ppTm=null;pp=null;run=null}
function pzRoute(x){pzBuild();pzLeave();const p=x.split("-");
 if(!me)return;
 if(p[1]=="t")return pzMap(p[2]);
 if(p[1]=="p"){const q=pzGet(p[2],+p[3]);if(!q)return location.hash="puz";return ppOpen({mode:"tema"},q)}
 if(p[1]=="daily"){const d=pzDaily();return d?ppOpen({mode:"daily"},pzGet(d.th,d.i)):pzHub()}
 if(p[1]=="adapt"){const q=pzAdapt();return q?ppOpen({mode:"adapt"},q):pzHub()}
 if(p[1]=="rush")return runIntro("rush",+p[2]==5?5:3);
 if(p[1]=="surv")return runIntro("surv");
 pzHub()}
/* ---------- miniatura de tabuleiro ---------- */
function miniBoard(fen){const s=fenS(fen),fl=s.t=="b",d=E("div","mb");for(let k=0;k<64;k++){const i=fl?63-k:k,p=s.b[i],c=E("div","sq "+(((i>>3)+(i&7))%2?"d":"l"));if(p)c.innerHTML=pcs(p);d.append(c)}return d}
function ring(p,c,sz){const r=sz/2-5,L=2*Math.PI*r;return`<svg class="ring" viewBox="0 0 ${sz} ${sz}" width="${sz}" height="${sz}"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="rgba(255,255,255,.1)" stroke-width="5"/><circle cx="${sz/2}" cy="${sz/2}" r="${r}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-dasharray="${L*p} ${L}" transform="rotate(-90 ${sz/2} ${sz/2})"/></svg>`}
/* ---------- menu principal dos puzzles ---------- */
let hubTab="t";
function pzHub(){pzShow("hub");const S=pzS(),g=lgOf(S.r),lv=lvOf(S.xp),box=$("pz-hub"),tot=pzTotal(),sol=pzSolved(),dd=dailyDone();
 const sp=(()=>{const h=S.h.slice(-30);if(h.length<2)return"";const mn=Math.min(...h),mx=Math.max(...h,mn+1);return`<svg class="spk" viewBox="0 0 120 36" preserveAspectRatio="none"><path d="${h.map((v,i)=>(i?"L":"M")+(i/(h.length-1)*120).toFixed(1)+" "+(34-(v-mn)/(mx-mn)*30).toFixed(1)).join("")}" fill="none" stroke="${g[2]}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>`})();
 const rec=(()=>{let w=null;for(const t of ALLT){const n=pzA(t[0]).length;if(!n)continue;const f=thDone(t[0])/n;if(!w||f<w.f)w={t,f}}return w})();
 box.innerHTML=`<div class="ph" style="--g:${g[2]}"><div class="phb"><i></i><i></i><i></i></div>
  <div class="emb"><svg viewBox="0 0 64 72"><defs><linearGradient id="eg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".35" stop-color="${g[2]}"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient></defs><path d="M32 3l26 9v22c0 17-11 28-26 35C17 62 6 51 6 34V12z" fill="url(#eg)" stroke="${g[2]}" stroke-width="2"/><path d="M32 10l19 6.500V34c0 12-8 20-19 26-11-6-19-14-19-26V16.500z" fill="#15140f" fill-opacity=".55"/></svg><span class="pcw">${pcs("N")}</span></div>
  <div class="phi"><small>Liga ${g[1]}</small><h1>Puzzles</h1><div class="phr"><b>${S.r}</b><span>rating</span>${sp}</div>
   <div class="lvl"><span>Nível ${lv.l}</span><div class="prg"><i style="width:${lv.a/lv.n*100}%"></i></div><small>${lv.a}/${lv.n} XP</small></div></div>
  <div class="phs"><div><b>${sol}</b><span>de ${tot} resolvidos</span></div><div><b>${S.cl}</b><span>sequência 🔥</span></div><div><b>${S.dy.n}</b><span>dias seguidos</span></div><div><b>${S.tot?Math.round(S.ok/S.tot*100):0}%</b><span>acertos de 1ª</span></div></div></div>
  <h3 class="sec">Modos de jogo</h3>
  <div class="modes">
   <a class="md m1" href="#puz-daily"><i>${ico("cal")}</i><b>Puzzle do dia</b><small>${dd?"Concluído ✓ volte amanhã":"Um novo desafio todo dia"}</small>${dd?"":`<em class="pul"></em>`}</a>
   <a class="md m2" href="#puz-rush-3"><i>${ico("bolt")}</i><b>Corrida</b><small>3 minutos. Recorde: ${S.rush[3]}</small></a>
   <a class="md m3" href="#puz-surv"><i>${ico("heart")}</i><b>Sobrevivência</b><small>3 vidas, cada vez mais difícil. Recorde: ${S.sv}</small></a>
   <a class="md m4" href="#puz-adapt"><i>${ico("target")}</i><b>Treino inteligente</b><small>Puzzles do seu nível${rec?" · foco: "+rec.t[1]:""}</small></a></div>
  <div class="tabs2"><div class="seg" id="ptab"><button data-t="t" class="${hubTab=="t"?"on":""}">⚔️ Táticas <em>10</em></button><button data-t="m" class="${hubTab=="m"?"on":""}">♚ Xeque-mate <em>10</em></button></div></div>
  <div class="tgrid" id="tgrid"></div>`;
 $("ptab").onclick=e=>{const b=e.target.closest("button");if(!b)return;hubTab=b.dataset.t;[...$("ptab").children].forEach(c=>c.classList.toggle("on",c==b));$("ptab").dataset.t=hubTab;drawGrid()};$("ptab").dataset.t=hubTab;drawGrid()}
function drawGrid(){const g=$("tgrid");g.innerHTML="";(hubTab=="t"?TT:MT).forEach((t,n)=>{const A=pzA(t[0]),done=thDone(t[0]),f=A.length?done/A.length:0,a=E("a","tc");a.href="#puz-t-"+t[0];a.style.cssText=`--h:${t[4]};animation-delay:${n*45}ms`;
  const rs=A.map(p=>p[2]);
  a.innerHTML=`<div class="tca"></div><div class="tcb"><b>${t[1]}</b><p>${t[2]}</p><div class="tcm"><div class="prg"><i style="width:${f*100}%"></i></div><span>${done}/${A.length}</span></div><small>${rs.length?Math.min(...rs)+" – "+Math.max(...rs)+" de rating":"em breve"}</small></div>${f>=1?`<span class="tcd">★</span>`:""}`;
  if(A.length)a.firstChild.append(miniBoard(A[0][0]));g.append(a)})}
function ico(k){return{cal:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18M8 15l2.500 2.500L16 13"/></svg>',bolt:'<svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',heart:'<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.200-8-11a4.500 4.500 0 018-2.700A4.500 4.500 0 0120 10c0 5.800-8 11-8 11z"/></svg>',target:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.200"/></svg>'}[k]}
/* ---------- mapa de um tema (100 puzzles) ---------- */
function pzMap(th){const t=THM[th];if(!t)return pzHub();pzShow("map");const S=pzS(),d=S.d[th]||{},A=pzA(th),done=thDone(th),box=$("pz-map");
 let nx=A.findIndex((p,i)=>!(d[i]>0));if(nx<0)nx=0;
 box.innerHTML=`<div class="pmh" style="--h:${t[4]}"><a class="bk" href="#puz">Temas</a><div class="pmt"><h1>${t[1]}</h1><p>${t[2]}</p></div><div class="pmr">${ring(A.length?done/A.length:0,`hsl(${t[4]} 80% 62%)`,86)}<b>${done}</b><small>/${A.length}</small></div></div>
  <div class="card pmc"><div class="pmx"><div class="lg"><span><i class="s1"></i>Resolvido de 1ª</span><span><i class="s2"></i>Com erros</span><span><i class="s0"></i>Não resolvido</span><span><i></i>Novo</span></div><a class="btn" href="#puz-p-${th}-${nx}">${done?"Continuar":"Começar"} · #${nx+1}</a></div><div class="pmg" id="pmg"></div>
  <p class="mut pmn">Os puzzles ficam mais difíceis conforme o número. Cada cor do quadrado mostra a dificuldade.</p></div>`;
 const g=$("pmg");A.forEach((p,i)=>{const a=E("a","pt"+(d[i]!=null?" s"+d[i]:""));a.href="#puz-p-"+th+"-"+i;a.style.setProperty("--c",`hsl(${Math.max(0,150-(p[2]-400)/1900*150)} 70% 55%)`);a.title="Puzzle "+(i+1)+" · rating "+p[2];a.style.animationDelay=Math.min(i*8,500)+"ms";a.append(E("b","",i+1),E("small","",p[2]));g.append(a)})}
/* ---------- jogador de puzzles ---------- */
function ppOpen(ctx,q){const s=fenS(q.fen);pp={ctx,q,s,c:s.t,line:()=>q.line,k:0,sel:null,fail:0,hint:0,done:0,busy:0,lm:null,msg:"",res:null};pzShow("play");$("v-puz").dataset.m=ctx.mode;pzExit(ctx.mode=="tema"?"#puz-t-"+q.th:"#puz",run?"Sair":ctx.mode=="tema"?"Todos os puzzles":"Puzzles");ppDraw(true);snd("start")}
function pzExit(h,l){const x=$("ppx");if(x){x.setAttribute("href",h);x.textContent=l}}
function ppDraw(first){if(!pp)return;const s=pp.s,fl=pp.c=="b",ms=pp.sel!=null?legal(s).filter(m=>m.from==pp.sel):[],cells=[],ex=pp.line()[pp.k]||"";
 for(let k=0;k<64;k++){const i=fl?63-k:k,p=s.b[i];let cl="sq "+(((i>>3)+(i&7))%2?"d":"l");if(i==pp.sel)cl+=" sel";if(pp.lm&&pp.lm.includes(i))cl+=" lm";if(ms.some(m=>m.to==i))cl+=p?" cap":" mv";
  if(pp.hint&&!pp.done&&ex&&(i==sqi(ex.slice(0,2))||(pp.hint>1&&i==sqi(ex.slice(2,4)))))cl+=" hnt";
  if(p&&p.toUpperCase()=="K"&&colOf(p)==s.t&&inCheck(s))cl+=" chk";
  cells.push({i,p,cls:cl,html:`${(k&7)==0?`<b class="rk">${8-(i>>3)}</b>`:""}${k>>3==7?`<b class="fl">${F[i&7]}</b>`:""}${p?pcs(p):""}`})}
 paint($("ppb"),cells,{flip:fl,anim:!first&&$("ppb")._id===pp.q});$("ppb")._id=pp.q;ppPanel()}
const ppLine=()=>pp.q.line;
function ppPanel(){const q=pp.q,t=THM[q.th],ctx=pp.ctx,c=$("ppc"),side=pp.c=="w"?"Brancas":"Pretas",n=Math.ceil(q.line.length/2),mode=ctx.mode,hid=(mode=="daily"||mode=="adapt"||mode=="rush"||mode=="surv")&&!pp.done;
 const isM=q.m,goal=isM?(n>1?"Mate em "+n:"Dê o xeque-mate"):"Encontre o melhor lance";
 let h=`<div class="pph"><span class="chip" style="--h:${hid?220:t[4]}">${hid?"Tema escondido":t[1]}</span><span class="rt">★ ${q.r}</span>${mode=="tema"?`<span class="mut">#${q.i+1}/${pzA(q.th).length}</span>`:""}</div>
  <div class="ppt"><i class="sd ${pp.c}"></i><div><b>${side} jogam</b><small>${goal}</small></div></div>`;
 if(n>1&&!pp.done)h+=`<div class="stp">${Array.from({length:n},(_,i)=>`<i class="${i<Math.floor(pp.k/2)?"f":i==Math.floor(pp.k/2)?"c":""}"></i>`).join("")}</div>`;
 h+=`<div class="ppm ${pp.done&&!pp.fail?"ok":pp.msgc||""}" id="ppm">${pp.msg||"Sua vez. Arraste a peça (ou toque nela e na casa de destino)."}</div>`;
 if(run){h+=`<div class="ppa">${pp.done&&!pp.runEnd?"":""}<button class="btn sec sm" data-a="back">Sair</button></div>`}
 else{h+=`<div class="ppa">${pp.done?"":`<button class="btn sec sm" data-a="hint">💡 Dica</button><button class="btn sec sm" data-a="sol">👁 Solução</button>`}<button class="btn sec sm" data-a="redo">↻ Reiniciar</button><button class="btn" data-a="next">${pp.done?"Próximo puzzle ➜":"Pular ➜"}</button></div>`;
  if(pp.done)h+=`<div class="ppx" style="--h:${t[4]}"><b>${t[1]}</b><p>${t[5]}</p></div>`;
  if(mode=="tema")h+=`<a class="ppb2" href="#puz-t-${q.th}">▦ Ver todos os puzzles do tema</a>`;else h+=`<a class="ppb2" href="#puz">← Menu de puzzles</a>`}
 c.innerHTML=h}

function ppClick(e){const q=e.target.closest(".sq");if(!q||!pp||pp.done||pp.busy)return;const i=+q.dataset.i,s=pp.s,p=s.b[i],m=pp.sel!=null&&pp.sel!=i&&legal(s).find(x=>x.from==pp.sel&&x.to==i);
 if(m)return ppTry(m);pp.sel=p&&colOf(p)==pp.c&&pp.sel!=i?i:null;ppDraw()}
function ppTry(m){const L=pp.q.line,ex=L[pp.k],ft=sqn(m.from)+sqn(m.to),pr=m.pr?(ex.length>4&&ex.slice(0,4)==ft?ex[4]:"q"):"q",n=apply(pp.s,m,pr);let ok=ft==ex.slice(0,4);if(!ok&&pp.q.m&&mated(n))ok=true;
 pp.sel=null;if(!ok)return ppWrong(m);
 const x=pp.s;pp.s=n;pp.lm=[m.from,m.to];pp.k++;pp.hint=pp.hint>0&&pp.hint<9?0:pp.hint;
 const cap=x.b[m.to]||m.ep;
 if(mated(n)||pp.k>=L.length){snd(mated(n)?"mate":inCheck(n)?"check":cap?"cap":"move");return ppWin()}
 snd(inCheck(n)?"check":cap?"cap":"move");pp.busy=1;pp.msg="Boa! Continue…";pp.msgc="ok";ppDraw();
 setTimeout(()=>{if(!pp)return;const u=L[pp.k],r=legal(pp.s).find(z=>sqn(z.from)+sqn(z.to)==u.slice(0,4));if(!r)return;const cp=pp.s.b[r.to];pp.s=apply(pp.s,r,u[4]||"q");pp.lm=[r.from,r.to];pp.k++;pp.busy=0;snd(inCheck(pp.s)?"check":cp?"cap":"move");ppDraw()},520)}
function ppWrong(m){snd("illegal");const ctx=pp.ctx,b=$("ppb");b.classList.remove("shk");void b.offsetWidth;b.classList.add("shk");
 if(run){pp.fail=1;return runStrike()}
 let d=0;if(!pp.fail&&!pp.hint){const S=pzS();d=pzElo(0,pp.q.r);S.cl=0;S.tot++;pzW()}pp.fail=1;
 pp.msg=d?"Esse não é o lance ("+d+" de rating). Tente de novo!":"Ainda não. Tente outro lance.";pp.msgc="bad";ppDraw()}
function ppWin(){const S=pzS(),q=pp.q,clean=!pp.fail&&!pp.hint;pp.done=1;pp.busy=0;let d=0;
 if(run)return runOk();
 if(clean){d=pzElo(1,q.r);S.cl++;S.best=Math.max(S.best,S.cl);S.tot++;S.ok++;S.xp+=Math.max(1,Math.round(q.r/100))}else S.xp+=1;
 if(pp.ctx.mode=="tema"||pp.ctx.mode=="adapt"||pp.ctx.mode=="daily")pzRes(q.th,q.i,clean?1:2);
 if(pp.ctx.mode=="daily"&&!(S.dy.last==todayK()&&S.dy.ok)){S.dy.n=S.dy.last==yestK()||S.dy.last==todayK()?S.dy.n+1:1;S.dy.bn=Math.max(S.dy.bn||0,S.dy.n);S.dy.last=todayK();S.dy.ok=1}
 pzW();pp.msg=clean?"Correto! "+(d?"+"+d+" de rating":"")+(S.cl>2?" · "+S.cl+" seguidos 🔥":""):"Resolvido, mas sem pontos"+(pp.hint?" (você usou dica).":" (você errou antes).");pp.msgc="";
 ppDraw();if(clean)burst($("ppw"))}
function ppHint(){if(!pp||pp.done)return;pp.hint=Math.min(2,pp.hint+1);pp.msg=pp.hint==1?"Dica: mexa a peça brilhante. (Sem pontos neste puzzle.)":"Dica: agora a casa de destino também brilha.";pp.msgc="";ppDraw()}
function ppSol(){if(!pp||pp.done||pp.busy)return;const q=pp.q,S=pzS();if(!pp.fail&&!pp.hint){pzElo(0,q.r);S.cl=0;S.tot++}pp.fail=1;pp.busy=1;pzRes(q.th,q.i,0);pzW();pp.msg="Veja a solução…";pp.msgc="bad";pp.sel=null;
 const step=()=>{if(!pp)return;if(pp.k>=q.line.length){pp.done=1;pp.busy=0;pp.msg="Esta era a solução. Tente de novo ou siga para o próximo.";pp.msgc="bad";return ppDraw()}
  const u=q.line[pp.k],m=legal(pp.s).find(z=>sqn(z.from)+sqn(z.to)==u.slice(0,4));if(!m)return;const cp=pp.s.b[m.to];pp.s=apply(pp.s,m,u[4]||"q");pp.lm=[m.from,m.to];pp.k++;snd(cp?"cap":"move");ppDraw();setTimeout(step,700)};
 setTimeout(step,300)}
function ppRedo(){if(!pp)return;const c=pp.ctx,q=pp.q;ppOpen(c,q)}
function ppBack(){location.hash="puz"}
function ppNext(){if(!pp)return;const c=pp.ctx,q=pp.q;
 if(c.mode=="tema"){const A=pzA(q.th),d=pzS().d[q.th]||{};let n=-1;for(let k=1;k<=A.length;k++){const j=(q.i+k)%A.length;if(!(d[j]>0)){n=j;break}}if(n<0)n=(q.i+1)%A.length;location.hash="puz-p-"+q.th+"-"+n;return}
 if(c.mode=="daily")return location.hash="puz";
 const z=pzAdapt(q);if(z)ppOpen({mode:"adapt"},z)}
function pzAdapt(prev){const S=pzS(),all=[];for(const t of ALLT)pzA(t[0]).forEach((p,i)=>{if(prev&&prev.th==t[0]&&prev.i==i)return;const d=(S.d[t[0]]||{})[i];all.push([Math.abs(p[2]-S.r)+(d>0?250:0)+Math.random()*180,t[0],i])});
 all.sort((a,b)=>a[0]-b[0]);return all.length?pzGet(all[0][1],all[0][2]):null}
function burst(el){const f=E("div","cfx");for(let i=0;i<26;i++){const p=E("i"),a=Math.random()*6.283,r=60+Math.random()*130;p.style.cssText=`--x:${Math.cos(a)*r}px;--y:${Math.sin(a)*r-40}px;--c:hsl(${Math.random()*360} 85% 62%);--d:${.6+Math.random()*.5}s`;f.append(p)}el.append(f);setTimeout(()=>f.remove(),1300)}
/* ---------- corrida e sobrevivência ---------- */
function runIntro(kind,min){pzShow("play");pzExit("#puz","Puzzles");$("v-puz").dataset.m=kind;const ov=$("ppov");pp={ctx:{mode:kind},q:{th:"mate1",i:0,fen:"4k3/8/8/8/8/8/8/4K3 w - - 0 1",line:["e1e2"],r:0,m:0},s:fenS("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w - - 0 1"),c:"w",k:0,done:1,sel:null,lm:null,msg:"",line:()=>[]};
 run=null;paintStatic();$("pphd").innerHTML="";const S=pzS(),best=kind=="rush"?S.rush[min]:S.sv;
 $("ppc").innerHTML=`<div class="pph"><span class="chip" style="--h:${kind=="rush"?48:350}">${kind=="rush"?"Corrida":"Sobrevivência"}</span></div><p class="mut" style="margin:10px 0">${kind=="rush"?"Resolva o máximo de puzzles em "+min+" minutos. Três erros encerram a corrida. Os puzzles ficam mais difíceis a cada acerto.":"Resolva puzzles cada vez mais difíceis. Você tem 3 vidas e não há limite de tempo."}</p><div class="ppx"><b>Seu recorde: ${best}</b></div><a class="ppb2" href="#puz">← Menu de puzzles</a>`;
 ov.innerHTML=`<div class="rdy"><b>${kind=="rush"?"⚡ Corrida de "+min+" min":"❤️ Sobrevivência"}</b><span>${kind=="rush"?"3 erros e acabou":"3 vidas"}</span><button class="btn">Começar</button></div>`;ov.style.display="grid";ov.querySelector("button").onclick=()=>{ov.style.display="none";runStart(kind,min)}}
function paintStatic(){const s=pp.s,cells=[];for(let i=0;i<64;i++){const p=s.b[i];cells.push({i,p,cls:"sq "+(((i>>3)+(i&7))%2?"d":"l")+" dim",html:p?pcs(p):""})}paint($("ppb"),cells,{flip:false,anim:false});$("ppb")._id=null}
function runPick(){const n=run.n,tr=420+n*(run.kind=="rush"?55:70),pool=[];
 for(const t of ALLT){if(t[0]=="mate3"&&run.kind=="rush")continue;pzA(t[0]).forEach((p,i)=>{const k=t[0]+i;if(run.used.has(k)||p[1].split(" ").length>(run.kind=="rush"?3:5))return;pool.push([Math.abs(p[2]-tr)+Math.random()*140,t[0],i])})}
 pool.sort((a,b)=>a[0]-b[0]);const x=pool[0];if(!x)return null;run.used.add(x[1]+x[2]);return pzGet(x[1],x[2])}
function runStart(kind,min){run={kind,n:0,strikes:0,used:new Set(),end:Date.now()+(min||0)*60000,min,over:0,combo:0};
 if(kind=="rush"){ppTm=setInterval(runTick,200)}runNext(true)}
function runNext(first){if(!run||run.over)return;const q=runPick();if(!q)return runEnd("Você resolveu todos os puzzles disponíveis!");ppOpen({mode:run.kind},q);hud()}
function hud(){if(!run)return;const left=run.kind=="rush"?Math.max(0,run.end-Date.now()):0,tot=(run.min||1)*60000;
 $("pphd").innerHTML=`<div class="hud">${run.kind=="rush"?`<div class="tm"><i style="width:${left/tot*100}%"></i><b>${Math.floor(left/6e4)}:${String(Math.ceil(left/1000)%60==0&&left>0?0:Math.floor(left/1000)%60).padStart(2,"0")}</b></div>`:""}<div class="hs"><span><b>${run.n}</b> pts</span><span class="lv">${[0,1,2].map(i=>`<i class="${i<run.strikes?"x":""}">${run.kind=="rush"?"✖":"♥"}</i>`).join("")}</span></div></div>`}
function runTick(){if(!run||run.over)return;hud();if(Date.now()>=run.end)runEnd("Tempo esgotado!")}
function runOk(){run.n++;run.combo++;const S=pzS();S.xp+=1;pp.msg="✓";hud();if(run.combo%5==0)burst($("ppw"));ppDraw();setTimeout(()=>{if(run&&!run.over)runNext()},380)}
function runStrike(){run.strikes++;run.combo=0;hud();pp.msg="✖ Errou! O lance certo era outro.";pp.msgc="bad";pp.done=1;
 // mostra o lance certo e segue
 const q=pp.q,u=q.line[pp.k],m=legal(pp.s).find(z=>sqn(z.from)+sqn(z.to)==u.slice(0,4));if(m){pp.lm=[m.from,m.to];pp.hint=1}ppDraw();
 if(run.strikes>=3)return setTimeout(()=>runEnd("Três erros!"),900);setTimeout(()=>{if(run&&!run.over)runNext()},950)}
function runEnd(why){if(!run||run.over)return;run.over=1;clearInterval(ppTm);const S=pzS(),r=run,key=r.kind=="rush"?S.rush:null;let rec=0;
 if(r.kind=="rush"){if(r.n>S.rush[r.min]){S.rush[r.min]=r.n;rec=1}}else if(r.n>S.sv){S.sv=r.n;rec=1}pzW();
 const ov=$("ppov");ov.innerHTML=`<div class="rdy"><small>${why}</small><b>${r.n}</b><span>${r.kind=="rush"?"puzzles resolvidos":"puzzles sobrevividos"}${rec?" · 🏆 novo recorde!":""}</span><button class="btn" id="rg">Jogar de novo</button><a class="btn sec" href="#puz">Menu</a></div>`;ov.style.display="grid";if(rec)burst(ov);
 $("rg").onclick=()=>{ov.style.display="none";runStart(r.kind,r.min)};snd("over")}
