// Configuracoes: temas, estilos de peca e sons
const TH=[["Cianotipo","#dbe8ff","#3e6fc2"],["Madeira","#f0d9b5","#b58863"],["Papel","#f2f2ec","#8d9aa8"],["Grafite","#d8d8d8","#5d6670"],["Verde","#eeeed2","#769656"],["Laranja","#ffe9d2","#e08a3c"]];
TH.push(...SEAS.map(s=>s.th));const themeOk=i=>i<6||(ST.un||[]).includes(SEAS[i-6].id);
const PSN=["Clássico","Diagrama","Relevo","Neon","Aura"],TG=[["snd","Sons"],["pre","Premove (jogar na vez do adversário)"],["hint","Mostrar lances possíveis"],["lm","Destacar o último lance"],["crd","Coordenadas no tabuleiro"],["anim","Animação das peças"]];
let ST={snd:1,pre:1,hint:1,lm:1,crd:1,anim:1,th:0,ps:4,v:2};
try{const o=JSON.parse(localStorage.getItem("chesstilt")||localStorage.getItem("chessaura")||"{}");if(o.v!=2){delete o.ps;o.v=2}Object.assign(ST,o)}catch(e){}
function applyST(){const r=document.documentElement.style,t=TH[ST.th]||TH[0],c=document.body.classList;r.setProperty("--l",t[1]);r.setProperty("--d",t[2]);
 c.toggle("nohint",!ST.hint);c.toggle("nolm",!ST.lm);c.toggle("nocrd",!ST.crd);document.body.dataset.ps=ST.ps;
 try{localStorage.setItem("chesstilt",JSON.stringify(ST))}catch(e){}}
function markST(){document.querySelectorAll("#st .swb").forEach((b,i)=>b.classList.toggle("on",i==ST.th));document.querySelectorAll("#st .ps").forEach(b=>b.classList.toggle("on",+b.dataset.ps==ST.ps));document.querySelectorAll("#st .cc").forEach((b,i)=>b.classList.toggle("on",i==(ST.co||0)))}
function drawST(force){const b=$("st");if(b.children.length&&!force){markST();return}b.innerHTML="";
 for(const[k,l]of TG){const r=E("label","tg",null),c=E("input");c.type="checkbox";c.checked=!!ST[k];c.onchange=()=>{ST[k]=c.checked?1:0;applyST();if(k=="snd"&&c.checked)snd("move")};r.append(E("span","",l),c);b.append(r)}
 b.append(E("h3","","Tema do tabuleiro"));const g=E("div","sw");
 TH.forEach((t,i)=>{const lk=!themeOk(i),x=E("button","swb"+(lk?" lk":""));x.style.background=`linear-gradient(135deg,${t[1]} 50%,${t[2]} 50%)`;x.title=lk?"🔒 Vença o desafio do mês em Bots":t[0];
  x.onclick=()=>{if(lk){bToast("🔒 Tema <b>"+t[0]+"</b> bloqueado<br><small>Vença o chefe do desafio do mês em Bots.</small>");return}ST.th=i;applyST();markST()};g.append(x)});b.append(g);
 b.append(E("h3","","Estilo das peças"));const q=E("div","sw");
 [4,0,1,2,3].forEach(i=>{const x=E("button","ps");x.dataset.ps=i;const p=E("span");p.innerHTML=pcs("N")+pcs("n");x.append(p,PSN[i]);x.onclick=()=>{ST.ps=i;applyST();markST()};q.append(x)});b.append(q);drawCoachPick(b);markST()}
let AC=null;
const SD={move:[[190,110,0,.1,.6,"triangle"],["n",1600,0,.04,.5]],
 cap:[[150,60,0,.16,.8,"triangle"],["n",900,0,.1,.9],[300,120,.02,.1,.3,"square"]],
 check:[[700,700,0,.08,.35,"triangle"],[900,900,.09,.1,.35,"triangle"]],
 start:[[523,523,0,.3,.3,"sine"],[659,659,.12,.3,.3,"sine"],[784,784,.24,.5,.3,"sine"]],
 mate:[[392,392,0,.35,.35,"triangle"],[330,330,.25,.35,.35,"triangle"],[262,262,.5,.7,.4,"triangle"],[98,98,.5,.9,.5,"sine"],["n",500,.5,.15,.5]],
 over:[[440,440,0,.3,.3,"sine"],[330,330,.2,.5,.3,"sine"]],
 illegal:[[130,120,0,.12,.35,"square"],[130,120,.16,.12,.35,"square"]]};
function snd(k){if(!ST.snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state!="running")AC.resume();const t=AC.currentTime;
 for(const x of SD[k]){if(x[0]=="n"){const n=AC.sampleRate*x[3]|0,b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*(1-i/n);
   const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();f.type="bandpass";f.frequency.value=x[1];g.gain.value=x[4]*.5;s.buffer=b;s.connect(f);f.connect(g);g.connect(AC.destination);s.start(t+x[2])}
  else{const o=AC.createOscillator(),g=AC.createGain();o.type=x[5];o.frequency.setValueAtTime(x[0],t+x[2]);o.frequency.exponentialRampToValueAtTime(x[1],t+x[2]+x[3]);
   g.gain.setValueAtTime(x[4]*.5,t+x[2]);g.gain.exponentialRampToValueAtTime(.001,t+x[2]+x[3]);o.connect(g);g.connect(AC.destination);o.start(t+x[2]);o.stop(t+x[2]+x[3]+.02)}}}catch(e){}}
addEventListener("pointerdown",()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}});
$("board").oncontextmenu=e=>{e.preventDefault();pre=null;sel=null;render()};

