// Don Bigode: o gato treinador (rosto animado, voz e falas com contexto)
const S_=s=>s.split("|");
const COACHES=[{n:"Don Bigode",t:"Gato de praça, 9 vidas, zero paciência para peça pendurada",
I:"Miau. Sou Don Bigode. Perdi uma orelha numa Siciliana em 2019 e nunca mais joguei distraído. Mostre a partida.",
L:{win:"Venceu! Hoje você come sachê premium. Depois vamos ver se foi mérito ou sorte.",lose:"Caiu. Gato cai de pé, humano cai na análise. Vem.",draw:"Empate. É como caixa de papelão vazia: serve, mas podia ter coisa melhor."},
A:{brl:S_("MIAU! Sacrifício de verdade. Levantei da almofada para ver isso.|Entregou material de propósito e deu certo. Estou quase com inveja."),
 grt:S_("Era o único caminho e você farejou. Bom nariz.|Esse lance segurou tudo. Meus bigodes aprovam."),
 best:S_("Exatamente o que eu faria. E eu sou exigente.|Certeiro, como pata em copo na beira da mesa."),
 exc:S_("Muito bom. Não digo perfeito porque perfeito sou eu.|Lance limpo. Pode continuar."),
 good:S_("Serve. Não vou ronronar, mas serve.|Honesto. Havia algo um pouquinho mais afiado."),
 book:S_("Teoria. Alguém andou estudando em vez de dormir no teclado.|Lance de livro. Li esse livro deitado em cima dele."),
 forced:S_("Não havia escolha. Até gato obedece quando a porta só abre para um lado."),
 inac:S_("Hum. Você empurrou a peça como eu empurro copos: sem pensar no depois.|Quase. Olhe o tabuleiro inteiro, não só o novelo da frente."),
 mist:S_("Erro. Minha cauda está balançando, e isso não é alegria.|Não. Antes de soltar a peça, pergunte o que o rival quer."),
 blun:S_("PELOS MEUS BIGODES! O que foi isso?|Fsssss. Essa doeu na orelha que eu nem tenho mais.|Capivarada. E olha que eu respeito as capivaras."),
 miss:S_("O rato estava na sua frente e você foi lamber a pata.|Ele errou e você perdoou. Gato não perdoa."),
 trk:S_("Heh. Deixou o peixinho no anzol. Coisa de gato malandro.|Armadilha armada. Fingir inocência é a minha especialidade.")},
S:{hi:"Partida de alto nível. Pode coçar atrás da minha orelha, a que sobrou.",mid:"Tem talento e tem buraco. Gato gosta de buraco, treinador não.",lo:"Vamos treinar tática. Todo dia. Eu cobro em sachê."},
P:S_("Regra da casa: cheque, captura, ameaça. Nessa ordem.|Cavalo na borda é cavalo triste.|Roque cedo. Caixa fechada é lugar seguro.|Peça pendurada é petisco para o rival.|Não me faça carinho agora, estou calculando.")}];
const PECA={N:"cavalo",B:"bispo",R:"torre",Q:"dama",K:"rei"};
const falaLance=x=>x.startsWith("O-O-O")?"roque grande":x.startsWith("O-O")?"roque":(PECA[x[0]]||"peão")+(x.includes("x")?" captura em ":" para ")+x.replace(/[+#]|=.*/g,"").slice(-2);
let mudo=false,ultimo="",ac=null;try{mudo=localStorage.getItem("bigode_mudo")=="1"}catch(e){}
function miau(tipo){if(mudo)return;try{ac=ac||new AudioContext();ac.resume();const o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain(),t=ac.currentTime,bravo=tipo=="bravo",d=bravo?.35:.55;
 o.type="sawtooth";o.frequency.setValueAtTime(bravo?330:480,t);o.frequency.linearRampToValueAtTime(bravo?520:760,t+d*.3);o.frequency.exponentialRampToValueAtTime(bravo?180:390,t+d);
 f.type="bandpass";f.Q.value=4;f.frequency.setValueAtTime(900,t);f.frequency.linearRampToValueAtTime(2000,t+d*.4);f.frequency.linearRampToValueAtTime(800,t+d);
 g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(.25,t+.08);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(f).connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}catch(e){}}
function falar(texto,tipo,box){if(mudo||!window.speechSynthesis)return;speechSynthesis.cancel();miau(tipo);
 const u=new SpeechSynthesisUtterance(texto.replace(/Fsssss\.|PELOS/g,m=>m=="PELOS"?"Pelos":""));u.lang="pt-BR";
 const vs=speechSynthesis.getVoices().filter(v=>/pt.BR/i.test(v.lang));u.voice=vs.find(v=>/daniel|antonio|male|felipe/i.test(v.name))||vs[0]||null;
 u.pitch=tipo=="bravo"?.55:tipo=="feliz"?1.15:.75;u.rate=tipo=="bravo"?1.15:1;
 u.onstart=()=>box.classList.add("fala");u.onend=u.onerror=()=>box.classList.remove("fala");
 setTimeout(()=>speechSynthesis.speak(u),450)}
const GATO=`<svg viewBox="0 0 120 120" aria-label="Don Bigode"><path class="rabo" d="M92 108q28-4 18-40" fill="none" stroke="#23212b" stroke-width="10" stroke-linecap="round"/>
<path d="M28 120q0-36 32-36t32 36z" fill="#23212b"/><path d="M22 52L18 10l28 20zM98 52l4-42-10 9 2 7-9-1-11 7z" fill="#2c2936"/><path d="M24 20l5 22 11-11z" fill="#c9707f"/>
<ellipse cx="60" cy="58" rx="40" ry="34" fill="#2c2936"/><g class="olhos"><ellipse cx="44" cy="52" rx="9" ry="10" fill="#ffc83d"/><ellipse cx="76" cy="52" rx="9" ry="10" fill="#9bd65a"/><ellipse class="pup" cx="44" cy="52" rx="2.5" ry="8"/><ellipse class="pup" cx="76" cy="52" rx="2.5" ry="8"/></g>
<g class="contente" fill="none" stroke="#ffc83d" stroke-width="3" stroke-linecap="round"><path d="M36 54q8-11 16 0M68 54q8-11 16 0"/></g><path class="sobr" d="M33 38l20 8M87 38l-20 8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
<circle cx="76" cy="52" r="13" fill="none" stroke="#e8c468" stroke-width="2"/><path d="M89 55q8 20-2 34" fill="none" stroke="#e8c468"/>
<path d="M55 66h10l-5 6z" fill="#c9707f"/><path class="boca" d="M50 76q5 6 10-2q5 8 10 2" fill="none" stroke="#eee" stroke-width="2"/><ellipse class="aberta" cx="60" cy="79" rx="7" ry="6" fill="#7a2333"/>
<path d="M46 70L8 62M46 74L8 78M74 70l38-8M74 74l38 4" stroke="#ddd" stroke-width="1"/><path d="M34 88q26 14 52 0l-4 10q-22 9-44 0zM72 96l8 22-14-6z" fill="#b8323c"/></svg>`;
document.head.insertAdjacentHTML("beforeend",`<style>.bigode svg{width:108px;height:108px;flex:none;cursor:pointer}.bigode .contente,.bigode .sobr,.bigode .aberta{display:none}.bigode .rabo{transform-origin:92px 108px;animation:rabo 3s ease-in-out infinite}.bigode .olhos{transform-origin:60px 52px;animation:pisca 4.5s infinite}
.bigode.feliz .olhos{display:none}.bigode.feliz .contente,.bigode.bravo .sobr{display:block}.bigode.bravo .rabo{animation-duration:.5s}.bigode.susto .pup{rx:7px}.bigode.fala .aberta{display:block;transform-origin:60px 79px;animation:boca .22s infinite alternate}.bigode.fala .boca{display:none}.bigode button{background:none;border:0;cursor:pointer;font-size:18px;margin-left:6px}
@keyframes rabo{50%{transform:rotate(12deg)}}@keyframes pisca{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.08)}}@keyframes boca{from{transform:scaleY(.25)}}</style>`);
const HUMOR={brl:"feliz",grt:"feliz",best:"feliz",trk:"feliz",blun:"bravo susto",mist:"bravo",miss:"bravo"};
const sorteia=a=>a[Math.random()*a.length|0];
function coachBox(C,t,humor="",chave){const d=document.createElement("div");d.className="coachb bigode "+humor;d.innerHTML=GATO+`<div><b>${C.n}</b><button data-v="rep" aria-label="Ouvir de novo">🔊</button><button data-v="mudo" aria-label="Ligar ou desligar a voz">${mudo?"🔇":"🔔"}</button><p></p></div>`;
 const p=d.querySelector("p"),tom=humor.split(" ")[0];p.textContent=t;
 d.onclick=e=>{const v=e.target.closest("[data-v]");if(v&&v.dataset.v=="mudo"){mudo=!mudo;v.textContent=mudo?"🔇":"🔔";try{localStorage.setItem("bigode_mudo",mudo?"1":"0")}catch(x){}if(mudo)window.speechSynthesis?.cancel();return}
  if(!v&&e.target.closest("svg"))p.textContent=sorteia(C.P);else if(!v)return;falar(p.textContent,tom,d)};
 if((chave||t)!=ultimo){ultimo=chave||t;falar(t,tom,d)}return d}
let memo={};
function coachAn(cm,r,i){if(!an)return;const C=COACHES[0],mc=an.g.white==me.id?"w":an.g.black==me.id?"b":null,chave=an.id+":"+i+":"+(r?r.c:"");
 if(memo.k!=chave){let t=!i?C.I:"",h="";
  if(r){const meu=!mc||r.col==mc,x=an.R.hist[i-1];t=sorteia(C.A[r.c]||C.P);h=HUMOR[r.c]||"";
   if(!meu)t={blun:"O rival se enrolou no novelo. Aproveite!",mist:"Ele errou. Orelhas em pé!",brl:"Lance bonito do rival. Respeito, com má vontade."}[r.c]||"Lance do rival: "+falaLance(x)+". O que ele está ameaçando?";
   else if(["blun","mist","miss","inac"].includes(r.c)){if(x[0]=="N"&&r.c=="blun")t="Meu cavalo não! "+t;
    const b=an.E[i-1].best,s=an.R.states[i-1].s,m=b&&legal(s).find(m=>uci(m).slice(0,4)==b.slice(0,4));if(m)t+=" Eu jogaria "+falaLance(san(s,m,b[4]||"q",apply(s,m,b[4]||"q")))+"."}
   if(x.includes("#"))t="Xeque-mate. Fim de papo, hora da soneca.";
   if(i==an.N){const a=accOf(mc||"w");if(a!=null)t+=" "+(a>=85?C.S.hi:a>=65?C.S.mid:C.S.lo)}}
  memo={k:chave,t,h}}
 if(memo.t)cm.append(coachBox(C,memo.t,memo.h,chave))}
function drawCoachPick(b){const h=document.createElement("h3");h.textContent="Seu treinador";ultimo=COACHES[0].I;b.append(h,coachBox(COACHES[0],COACHES[0].I,"",COACHES[0].I))}
