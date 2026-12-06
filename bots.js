// Jogar contra o computador (5 niveis)
const BOTS=[["Iniciante",400,"🐣"],["Aprendiz",800,"🐢"],["Intermediário",1200,"🦊"],["Avançado",1600,"🦅"],["Mestre",2000,"🐉"]];
const BA=["a","e","b","c","d"],BF=["Vamos com calma, tá?","Hehe, será que você me pega?","Nada de truques baratos.","Cada lance conta.","Iniciando análise da partida."];
const BQ={a:{g:["Bora jogar! 😄","Boa sorte, vai ser divertido!"],c:["Peguei! 🎉","Opa, essa peça é minha!"],h:["Ai, minha peça! 😅","Eita, boa captura!"],k:["Xeque! ✨","Cuidado com o rei!"],w:["Ganhei! Jogue de novo!","Foi divertido, valeu!"],l:["Você ganhou! Parabéns! 🎉","Uau, arrasou!"],d:["Empatamos, que legal!"],m:["Hmm, deixa eu pensar…","Que partida boa!"]},
b:{g:["Prepare-se para perder.","Hoje não é seu dia."],c:["Era de graça.","Obrigado pelo presente."],h:["Sorte de principiante.","Hmpf… não se repete."],k:["Xeque. Previsível.","Seu rei está tremendo."],w:["Já era esperado.","Fácil demais."],l:["Isso foi… acidente.","Quero revanche. Agora."],d:["Empate? Eu merecia mais."],m:["Tá demorando, hein?","Entediante."]},
c:{g:["Que o melhor jogue.","Respire. O tabuleiro é calmo."],c:["Tudo se troca.","Uma peça vai, outra vem."],h:["Bem visto.","Aceito a lição."],k:["Xeque, com respeito.","O rei precisa de paz."],w:["A paciência venceu.","Estude e volte."],l:["Mestre agora é você.","Aprendi com você."],d:["Equilíbrio perfeito."],m:["Cada lance é um poema.","Silêncio… pensando."]},
d:{g:["INICIANDO PARTIDA… 🤖","Calculando sua derrota."],c:["CAPTURA EXECUTADA.","Material +1."],h:["ERRO. PEÇA PERDIDA.","Recalculando…"],k:["ALERTA: XEQUE.","Rei sob ameaça."],w:["VITÓRIA COMPUTADA.","Desligando… com sucesso."],l:["FALHA CRÍTICA. 💥","Você me superou, humano."],d:["EMPATE. ESTATÍSTICA ESTRANHA."],m:["Processando…","Beep boop."]},
e:{g:["Hehe, vai ter pegadinha 😈","Não olhe pra minha dama!"],c:["Hehe, caiu!","Esqueceu de proteger, né?"],h:["Ei! Golpe baixo!","Você viu o que eu não vi?"],k:["Xeque! Buuu! 👻","Surpresa!"],w:["Gotcha! 😈","Foi só uma travessura."],l:["Ah não, fui pego!","Tá bom, você venceu… dessa vez."],d:["Empate? Eu tava quase!"],m:["Psiu… cuidado.","Tem algo escondido aqui…"]}};
const SEAS=[
{id:"neon",n:"Cidade Neon",e:"🌃",h:290,d:"Luzes, pixels e xeques no ritmo da noite.",th:["Cyber","#e8e3ff","#7a56d6"],bots:[["Pixel",650,"👾",2,"Insira uma moeda para continuar.","d"],["DJ Glitch",1050,"🎧",3,"Meu ritmo é xeque no tempo!","e"],["Rei do Neon",1450,"🕶️",4,"Aqui as luzes mandam em mim.","b"]]},
{id:"jungle",n:"Selva Perdida",e:"🌴",h:140,d:"Ruínas antigas, bichos espertos e armadilhas.",th:["Selva","#eaf0c9","#4a8f4f"],bots:[["Macaquinho",650,"🐵",2,"Uh-uh-ah! Cuidado com as bananas.","e"],["Onça Pintada",1050,"🐆",3,"Silêncio. Eu observo antes de atacar.","c"],["Guardião da Selva",1450,"🗿",4,"As raízes são tão antigas quanto o xadrez.","c"]]},
{id:"space",n:"Espaço Profundo",e:"🚀",h:255,d:"Uma viagem entre estrelas, aliens e cometas.",th:["Galáxia","#d9d6f5","#4b3d8f"],bots:[["Alien Curioso",650,"👽",2,"Nós não temos xadrez em Marte!","a"],["Astronauta",1050,"🧑‍🚀",3,"Houston, preparar para o xeque.","d"],["Capitão Cometa",1450,"☄️",4,"Mais rápido que a luz!","b"]]},
{id:"ice",n:"Reino de Gelo",e:"❄️",h:200,d:"Uma nevasca de truques congelantes.",th:["Gelo","#e8f4fb","#7fb4d6"],bots:[["Boneco de Neve",650,"⛄",2,"Meu cachecol é à prova de xeque.","a"],["Duende Gelado",1050,"🧊",3,"Cuidado, o chão está escorregadio!","e"],["Rainha do Inverno",1450,"👸",4,"Congelarei seu rei em três lances.","b"]]}];
const SN=SEAS[new Date().getMonth()%4];
const BADGES=[...BOTS.map((b,i)=>["r"+i,b[2],"Vencedor: "+b[0],"Vença o bot "+b[0]+" no treino livre."]),...SEAS.flatMap(S=>[...S.bots.map((b,i)=>[S.id+i,b[2],b[0],"Desafio "+S.n]),[S.id+"*","🏆","Mestre: "+S.n,"Complete o desafio "+S.n+" e ganhe o tema "+S.th[0]+"."]])];
const hasB=id=>!!(ST.bd&&ST.bd[id]);
function giveB(id){if(hasB(id))return false;ST.bd=ST.bd||{};ST.bd[id]=Date.now();applyST();return true}
function bToast(h){let t=$("tst");if(!t){t=E("div");t.id="tst";document.body.append(t)}const e=E("div","tsi");e.innerHTML=h;t.append(e);snd("start");setTimeout(()=>{e.classList.add("out");setTimeout(()=>e.remove(),400)},5200)}
function badgeBox(){const box=E("div","bgx"),n=BADGES.filter(b=>hasB(b[0])).length;box.append(E("h3","","Emblemas · "+n+"/"+BADGES.length));const g=E("div","bgg");
 BADGES.forEach(b=>{const on=hasB(b[0]),e=E("div","bgi"+(on?" on":""));e.title=b[2]+" — "+b[3];e.append(E("span","",on?b[1]:"🔒"),E("small","",b[2]));g.append(e)});box.append(g);return box}
function drawBots(){const b=$("bl");b.innerHTML="";BOTS.forEach((x,i)=>{const r=E("button","bot"+(hasB("r"+i)?" dn":""));r.style.setProperty("--h",[95,160,28,215,350][i]);const lv=E("span","lv");for(let k=0;k<5;k++)lv.append(E("i",k<=i?"f":""));
 r.append(E("span","face",x[2]),E("b","",x[0]),E("small","","Rating "+x[1]),E("span","bq",BF[i]),lv);r.onclick=()=>startBot(i+1);b.append(r)});
 let s=$("sn");if(!s){s=E("div");s.id="sn";$("v-bots").querySelector(".card").before(s)}drawSn()}
function drawSn(){const S=SN,box=$("sn"),d=new Date(),left=Math.ceil((new Date(d.getFullYear(),d.getMonth()+1,1)-d)/864e5),done=S.bots.filter((b,i)=>hasB(S.id+i)).length;box.innerHTML="";box.style.setProperty("--h",S.h);
 const hd=E("div","snh");hd.innerHTML=`<span class="sne">${S.e}</span><div><small>Desafio do mês · termina em ${left} dia${left>1?"s":""}</small><h2>${S.n}</h2><p>${S.d} Vença o último para ganhar o tema <b>${S.th[0]}</b>.</p></div><div class="snp"><b>${done}/3</b><span>derrotados</span></div>`;
 const g=E("div","sng");S.bots.forEach((b,i)=>{const won=hasB(S.id+i),open=i==0||hasB(S.id+(i-1)),c=E("button","snc"+(won?" w":open?"":" lk"));c.style.setProperty("--i",i);
  c.innerHTML=`<span class="snf">${open?b[2]:"🔒"}</span><b>${open?b[0]:"???"}</b><small>Rating ${b[1]}</small><p>${open?b[4]:"Derrote o desafio anterior."}</p><span class="snr">${i==2?"🎨 Tema "+S.th[0]+" · ":""}🏅 Emblema</span><em>${won?"✔ Concluído · jogar de novo":open?"▶ Jogar":"Bloqueado"}</em>`;
  c.onclick=()=>{if(open)startBot(b[3],{sn:S.id+":"+i,b})};g.append(c)});box.append(hd,g)}
function say(k){const g=game;if(!g||!g.local||!g.ba)return;const P=BQ[g.ba][k];if(!P)return;const t=k=="g"?g.bgr:P[Math.random()*P.length|0];let e=$("bsay");if(!e){e=E("div");e.id="bsay";$("left").append(e)}
 e.innerHTML="";const w=E("div");w.append(E("b","",g.bn),E("p","",t));e.append(E("span","",g.be),w);e.className="";void e.offsetWidth;e.className="on";clearTimeout(e._t);e._t=setTimeout(()=>e.className="",3600)}
function talk(g,u){if(u.result){bgEnd(g,u.result);return}if(!u.moves)return;const R=replay(g.moves),n=g.moves.length,x=R.hist[n-1]||"",bm=(n%2?"w":"b")!=myc;
 const k=x.includes("x")?(bm?"c":"h"):x.includes("+")&&bm?"k":(n>2&&n%11==0)?"m":null;if(k&&(k=="m"||Math.random()<.7))say(k)}
function bgEnd(g,r){const win=r==myc;say(win?"l":r=="d"?"d":"w");if(!win)return;
 if(g.ch){const[si,bi]=g.ch.split(":"),S=SEAS.find(x=>x.id==si),b=S.bots[+bi];
  if(giveB(si+bi))bToast("🏅 Emblema novo: <b>"+b[0]+"</b>");
  if(+bi==2&&!(ST.un||[]).includes(si)){ST.un=(ST.un||[]).concat(si);applyST();drawST(1);bToast("🎨 Tema desbloqueado: <b>"+S.th[0]+"</b><br><small>Ative em Configurações</small>")}
  if(S.bots.every((x,i)=>hasB(si+i))&&giveB(si+"*"))bToast("🏆 Desafio completo: <b>"+S.n+"</b>");drawSn()}
 else if(giveB("r"+(g.bot-1))){bToast("🏅 Emblema novo: <b>Vencedor: "+BOTS[g.bot-1][0]+"</b>");drawBots()}}
function startBot(L,ch){const v=$("bcol").value,c=v=="r"?(Math.random()<.5?"w":"b"):v,B=ch&&ch.b,nm=B?B[0]:BOTS[L-1][0],em=B?B[2]:BOTS[L-1][2];names.bot=em+" "+nm;rates.bot=B?B[1]:BOTS[L-1][1];
 bg={local:1,id:"bot",bot:L,chx:ch||null,ch:ch?ch.sn:null,ba:B?B[5]:BA[L-1],bn:nm,be:em,bgr:B?B[4]:BF[L-1],white:c=="w"?me.id:"bot",black:c=="w"?"bot":me.id,status:"active",moves:[],result:null,why:null,draw_by:null,last_move_at:new Date().toISOString()};
 if(h()=="g-bot")route();else location.hash="g-bot";setTimeout(()=>say("g"),900)}
function localSave(u){
 if(u.draw_by){$("info").append(E("div","","O bot recusou o empate."));return}
 const g={...game};if(u.moves)g.moves=u.moves;
 if(u.result){g.result=u.result;g.why=u.why||"Desistência";g.status="done"}
 game=bg=g;render();talk(g,u);botTurn()}
function botTurn(){if(!game||!game.local||game.status!="active"||cur.end||cur.s.t==myc)return;const n=game.moves.length;
 const g0=bg,same=()=>game&&game.local&&bg===g0&&game.moves.length==n&&!game.result,t1=Date.now();
 setTimeout(async()=>{if(!same())return;const m=await botAsk(cur.s,game.bot);await new Promise(r=>setTimeout(r,Math.max(0,500-(Date.now()-t1))));if(!m||!same())return;
  const ms=game.moves.concat(sqn(m.from)+sqn(m.to)+(m.pr?"q":"")),r=replay(ms),u={moves:ms};
  if(r.end){u.result=r.end.r;u.why=r.end.why}localSave(u)},220)}
const PV={P:100,N:320,B:330,R:500,Q:900,K:0};
function ev(s){let v=0;for(let i=0;i<64;i++){const p=s.b[i];if(!p)continue;const k=p.toUpperCase(),w=white(p),r=i>>3,d=Math.abs(2*r-7)+Math.abs(2*(i&7)-7);
 let x=PV[k]+(k=="K"?0:(14-d)*(k=="N"||k=="B"?3:1));if(k=="P")x+=(w?6-r:r-1)*8;v+=w?x:-x}return s.t=="w"?v:-v}
const ord=(s,ms)=>ms.map(m=>{const t=s.b[m.to];return[(t?PV[t.toUpperCase()]*10-PV[s.b[m.from].toUpperCase()]:0)+(m.pr?800:0)+(m.ep?1000:0),m]}).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
function nega(s,d,a,b,pl,T){if(Date.now()>T.t){T.out=1;return 0}if(d==0)return ev(s);
 const ms=legal(s);if(!ms.length)return inCheck(s)?-99999+pl:0;
 for(const m of ord(s,ms)){const v=-nega(apply(s,m,"q"),d-1,-b,-a,pl+1,T);if(T.out)return 0;if(v>a){a=v;if(a>=b)break}}return a}
function botMove(s,L){const ms=legal(s);if(!ms.length)return null;if(L==1)return ms[Math.random()*ms.length|0];
 const T={t:Date.now()+(L==5?1800:L==4?900:5e3),out:0},D=[0,1,1,2,3,6][L],N=[0,0,90,35,8,0][L],o=ord(s,ms);let best=o[0];
 for(let d=1;d<=D;d++){let bs=-1e9,bm=null,ok=1;
  for(const m of o){const v=-nega(apply(s,m,"q"),d-1,-1e9,L>3?-bs:1e9,1,T)+Math.random()*N;if(T.out){ok=0;break}if(v>bs){bs=v;bm=m}}
  if(!ok)break;best=bm;if(bs>90000)break}
 return best}
