// Login, menus, amigos, partidas online, tabuleiro, arrastar, premove e setas de navegacao
/* ---------- app (Supabase) ---------- */
const sb=supabase.createClient(SB_URL,SB_KEY);
const $=id=>document.getElementById(id),NAME={w:"Brancas",b:"Pretas"},TC=[[1,0],[3,0],[3,2],[5,0],[10,0],[15,10],[30,0]],tl=t=>t[0]+(t[1]?"|"+t[1]:"")+" min";
const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const Bt=(x,f,c)=>{const b=E("button","btn sm "+(c||""),x);b.onclick=f;return b};
const OL={P:"♙",N:"♘",B:"♗",R:"♖",Q:"♕",K:"♔"},pcs=p=>{const k=p.toUpperCase();return`<span class="pc ${white(p)?"pw":"pb"}" data-p="${k}" data-f="${GL[k]}\uFE0E" data-o="${OL[k]}\uFE0E"></span>`};
let me=null,game=null,cur=null,myc=null,sel=null,targets=new Map(),flipped=false,flipDirty=false,names={},rates={},tcI=3,online=new Set(),fr=[],wait=null,chan=null,pres=null,t0=0,e0=0,claiming=0;
let vi=null,pre=null,prevEnd=0,prevAct=0,bg=null,lastHH="",prevId=null,prevN=0,skipAnim=false,dr=null;
const h=()=>location.hash.slice(1),em=u=>u+"@chessaura.app",amsg=t=>{$("amsg").textContent=t},nm=id=>names[id]+" ("+rates[id]+")";
const setClk=i=>{t0=performance.now();e0=i?Math.max(0,Date.now()-Date.parse(game.last_move_at)):0};
const fmt=ms=>{ms=Math.max(0,ms);return ms<10000?(ms/1000).toFixed(1):Math.floor(ms/6e4)+":"+String(Math.floor(ms/1000)%60).padStart(2,"0")};
async function auth(signup){const u=$("au").value.trim().toLowerCase(),p=$("ap").value;
 if(!/^[a-z0-9_]{3,20}$/.test(u))return amsg("Usuário: 3 a 20 letras minúsculas, números ou _");
 if(p.length<6)return amsg("A senha precisa ter no mínimo 6 caracteres");
 amsg("Aguarde…");
 if(signup){const r=await sb.auth.signUp({email:em(u),password:p,options:{data:{username:u}}});if(r.error)return amsg(/already|database|registered/i.test(r.error.message)?"Esse usuário já existe":r.error.message);
  if(!r.data.session)return amsg("Desative “Confirm email” em Authentication > Providers > Email no Supabase.")}
 else{const r=await sb.auth.signInWithPassword({email:em(u),password:p});if(r.error)return amsg("Usuário ou senha incorretos")}
 boot()}
$("bin").onclick=()=>auth(false);$("bup").onclick=()=>auth(true);$("ap").onkeydown=e=>{if(e.key=="Enter")auth($("bup").style.display=="")};
$("out").onclick=async()=>{await sb.auth.signOut();location.hash="";location.reload()};
async function loadNames(ids,f){const n=ids.filter(i=>i&&(f||!names[i]));if(!n.length)return;const{data}=await sb.from("profiles").select("id,username,rating").in("id",n);(data||[]).forEach(p=>{names[p.id]=p.username;rates[p.id]=p.rating})}
async function boot(){const{data}=await sb.auth.getSession();
 if(!data.session){$("auth").style.display="";$("app").style.display="none";return}
 me=data.session.user;await loadNames([me.id]);
 if(!names[me.id]){await sb.auth.signOut();return amsg("Perfil não encontrado. Rode o setup.sql e crie a conta de novo.")}
 $("auth").style.display="none";$("app").style.display="block";
 $("ftc").innerHTML=TC.map((t,i)=>`<option value="${i}">${tl(t)}</option>`).join("");$("ftc").value=3;drawTc();
 if(!chan){chan=sb.channel("db").on("postgres_changes",{event:"*",schema:"public",table:"games"},onGame)
   .on("postgres_changes",{event:"*",schema:"public",table:"friendships"},()=>{refresh();if(h()=="friends")loadFriends()}).subscribe();
  pres=sb.channel("lobby",{config:{presence:{key:me.id}}}).on("presence",{event:"sync"},()=>{online=new Set(Object.keys(pres.presenceState()));if(h()=="friends")drawFriends()})
   .subscribe(s=>{if(s=="SUBSCRIBED")pres.track({at:Date.now()})});
  setInterval(tick,200);setInterval(refresh,15000)}
 route()}
function onGame(p){const n=p.new;
 if(n&&n.id){if(game&&n.id==game.id){const mv=n.last_move_at!=game.last_move_at;game=n;if(mv)setClk(false);render()}
  if(wait==n.id&&n.status=="active")location.hash="g-"+n.id}
 refresh();if(h()=="games")loadGames()}
function route(){const x=h()||"play";
 document.querySelectorAll(".view").forEach(v=>v.style.display="none");anStop();
 document.querySelectorAll("#nav a[data-h]").forEach(a=>a.classList.toggle("on",a.dataset.h==(x.startsWith("an-")?"games":x.split("-")[0])));
 sel=null;flipDirty=false;$("over").style.display="none";if(!x.startsWith("g-")){game=null;leaveG()}
 if(x.startsWith("g-")){$("game").style.display="flex";openGame(x.slice(2))}
 else if(x.startsWith("an-")){$("v-an").style.display="";anOpen(x.slice(3))}
 else if(x=="games"){$("v-games").style.display="";loadGames()}
 else if(x.split("-")[0]=="puz"){$("v-puz").style.display="";pzRoute(x)}
 else if(x.split("-")[0]=="train"){$("v-train").style.display="";trainRoute(x)}
 else if(x=="set"){$("v-set").style.display=""}
 else if(x=="bots"){$("v-bots").style.display=""}
 else if(x=="friends"){$("v-friends").style.display="";loadFriends()}
 else if(x=="prof"||x.startsWith("u-")){$("v-prof").style.display="";profile(x=="prof"?null:x.slice(2))}
 else{$("v-play").style.display="";loadLive()}
  navFill();refresh()}
document.querySelectorAll("#nav a[data-h]").forEach(a=>a.onclick=()=>{location.hash=a.dataset.h});
window.addEventListener("hashchange",()=>me&&route());
const del=async id=>{await sb.from("games").delete().eq("id",id);refresh()};
async function refresh(){if(!me)return;const{data}=await sb.from("games").select("*").in("status",["invite","open","active"]).order("created_at",{ascending:false});const g=data||[];
 await loadNames(g.flatMap(x=>[x.white,x.black]));
 const{count}=await sb.from("friendships").select("*",{count:"exact",head:true}).eq("b",me.id).eq("status","pending");
 $("fb").textContent=count?" ("+count+")":"";
 const bn=$("bn");bn.innerHTML="";wait=null;
 for(const x of g){const o=x.white==me.id?x.black:x.white,T=tl([x.tc_min,x.tc_inc]);let d;
  if(x.status=="invite"&&x.host!=me.id){d=E("div","card bnr",names[x.host]+" desafiou você ("+T+")");d.append(Bt("Aceitar",async()=>{await sb.from("games").update({status:"active"}).eq("id",x.id);location.hash="g-"+x.id}),Bt("Recusar",()=>del(x.id),"sec"))}
  else if(x.status=="invite"||x.status=="open"){
   if(x.status=="open"&&Date.now()-Date.parse(x.created_at)>12e4){del(x.id);continue}
   wait=x.id;d=E("div","card bnr",x.status=="open"?"Procurando adversário ("+T+")…":"Aguardando "+names[o]+" aceitar…");d.append(Bt("Cancelar",()=>del(x.id),"sec"))}
  else if(h()!="g-"+x.id){d=E("div","card bnr","Partida em andamento contra "+names[o]+" ");const a=E("a","","Continuar");a.href="#g-"+x.id;d.append(a)}
  if(d)bn.append(d)}}
function drawTc(){const b=$("tcs");b.innerHTML="";for(const[n,f]of[["⚡ Bullet",t=>t[0]<3],["🔥 Blitz",t=>t[0]>=3&&t[0]<10],["⏱️ Rápida",t=>t[0]>=10]]){const g=E("div","tcg"),r=E("div");g.append(E("h4","",n),r);
 TC.forEach((t,i)=>{if(!f(t))return;const x=E("button","tile"+(i==tcI?" on":""));x.innerHTML=`<b>${tl(t)}</b>`;x.onclick=()=>{tcI=i;drawTc()};r.append(x)});b.append(g)}}
$("bfind").onclick=async()=>{const t=TC[tcI];$("bfind").disabled=true;const{data,error}=await sb.rpc("find_game",{p_min:t[0],p_inc:t[1]});$("bfind").disabled=false;
 if(error)return alert(error.message);const{data:g}=await sb.from("games").select("status").eq("id",data).maybeSingle();
 if(g&&g.status=="active")location.hash="g-"+data;else refresh()};
async function loadFriends(){const{data}=await sb.from("friendships").select("*");fr=data||[];await loadNames(fr.flatMap(x=>[x.a,x.b]),1);const{data:ag}=await sb.from("games").select("id,white,black").eq("status","active");liveOf={};(ag||[]).forEach(x=>{liveOf[x.white]=x.id;liveOf[x.black]=x.id});drawFriends()}
const rmF=async x=>{await sb.from("friendships").delete().eq("id",x.id);loadFriends()};
function drawFriends(){const box=$("fl");box.innerHTML="";const o=x=>x.a==me.id?x.b:x.a;let any=0;
 const add=(x,lbl,...b)=>{any=1;const r=E("div","fr"),n=E("b","",names[o(x)]+lbl);n.onclick=()=>location.hash="u-"+names[o(x)];r.append(E("span","av"+(x.status=="accepted"&&online.has(o(x))?" on":""),names[o(x)][0].toUpperCase()),n,...b);box.append(r)};
 for(const x of fr){
  if(x.status=="pending"&&x.b==me.id)add(x," quer ser seu amigo",Bt("Aceitar",async()=>{await sb.from("friendships").update({status:"accepted"}).eq("id",x.id);loadFriends()}),Bt("Recusar",()=>rmF(x),"sec"));
  else if(x.status=="pending")add(x," (pedido enviado)",Bt("Cancelar",()=>rmF(x),"sec"));
  else add(x," ("+rates[o(x)]+")"+(online.has(o(x))?" · online":""),Bt("Desafiar",()=>challenge(o(x))),...(liveOf[o(x)]?[Bt("👁 Assistir",()=>location.hash="g-"+liveOf[o(x)],"sec")]:[]),Bt("Remover",()=>rmF(x),"sec"))}
 if(!any)box.textContent="Você ainda não tem amigos. Adicione alguém pelo nome de usuário."}
$("bfa").onclick=async()=>{const u=$("fu").value.trim().toLowerCase(),m=$("fmsg");m.textContent="";if(!u)return;
 const{data}=await sb.from("profiles").select("id").eq("username",u).maybeSingle();
 if(!data)return m.textContent="Usuário não encontrado.";if(data.id==me.id)return m.textContent="Esse é você 🙂";
 if(fr.some(x=>x.a==data.id||x.b==data.id))return m.textContent="Já existe pedido ou amizade com esse usuário.";
 const{error}=await sb.from("friendships").insert({b:data.id});m.textContent=error?"Erro: "+error.message:"Pedido enviado!";$("fu").value="";loadFriends()};
async function challenge(id){const t=TC[+$("ftc").value],c=Math.random()<.5;
 const{error}=await sb.from("games").insert({status:"invite",tc_min:t[0],tc_inc:t[1],white:c?me.id:id,black:c?id:me.id});
 if(error)return $("fmsg").textContent="Erro: "+error.message;refresh()}
async function loadGames(){const{data}=await sb.from("games").select("*").in("status",["active","done"]).order("created_at",{ascending:false}).limit(40);
 const g=data||[];await loadNames(g.flatMap(x=>[x.white,x.black]));const box=$("gl");box.innerHTML="";
 if(!g.length){box.textContent="Nenhuma partida ainda.";return}
 for(const x of g){const a=E("a");a.href="#g-"+x.id;if(x.result&&x.result!="d")a.className=x.result==(x.white==me.id?"w":"b")?"w":"l";const o=x.white==me.id?x.black:x.white,mc=x.white==me.id?"w":"b";
  const r=E("span","mut",x.result?(x.result=="d"?"Empate":x.result==mc?"Vitória":"Derrota"):(replay(x.moves).s.t==mc?"Sua vez":"Vez do adversário"));
  a.append(E("span","","vs "+names[o]+" · "+tl([x.tc_min,x.tc_inc])),r);
  if(x.result&&x.moves.length){a.style.alignItems="center";r.style.marginLeft="auto";a.append(Bt("🔍 Analisar",e=>{e.preventDefault();e.stopPropagation();location.hash="an-"+x.id}))}box.append(a)}}
async function profile(un){const{data:p}=await sb.from("profiles").select("*").eq(un?"username":"id",un||me.id).maybeSingle();const box=$("pf");box.innerHTML="";
 if(!p){box.textContent="Usuário não encontrado.";return}
 const{data}=await sb.from("games").select("white,black,result").or(`white.eq.${p.id},black.eq.${p.id}`).not("result","is",null);
 let w=0,l=0,d=0;(data||[]).forEach(x=>{if(x.result=="d")d++;else if((x.result=="w")==(x.white==p.id))w++;else l++});
 const hd=E("div","phd"),tx=E("div");tx.append(E("h2","",p.username),E("div","mut","Membro desde "+new Date(p.created_at).toLocaleDateString("pt-BR")));hd.append(E("span","av",p.username[0].toUpperCase()),tx);
 const sts=E("div","sts");for(const[k,v]of[["Rating",p.rating],["Partidas",w+l+d],["Vitórias",w],["Derrotas",l],["Empates",d]]){const e=E("span","stat");e.append(E("b","",v),k);sts.append(e)}
 const bar=E("div","wdl");for(const[v,c]of[[w,"#81b64c"],[d,"#8d8a85"],[l,"#d9534f"]]){const i=E("i");i.style.cssText=`flex:${v};background:${c}`;bar.append(i)}box.append(hd,sts,bar);if(p.id==me.id)box.append(badgeBox())}
async function openGame(id){leaveG();vi=null;lastHH="";pre=null;game=null;claiming=0;$("status").textContent="Carregando…";$("board").innerHTML="";$("moves").innerHTML="";
 if(id=="bot"){game=bg;if(!game){$("status").textContent="Nenhuma partida contra bot em andamento.";return}claiming=0;setClk(true);render();botTurn();return}
 const{data}=await sb.from("games").select("*").eq("id",id).maybeSingle();if(!data){$("status").textContent="Partida não encontrada.";return}
 game=data;await loadNames([game.white,game.black],1);setClk(true);render();joinG(game.id)}
const endInfo=()=>game.result?{r:game.result,why:game.why||""}:cur.end;
function render(){if(!game)return;const st=$("status"),info=$("info");
 cur=replay(game.moves||[]);myc=game.white==me.id?"w":game.black==me.id?"b":null;
 if(!flipDirty)flipped=myc=="b";
 const end=endInfo(),s=cur.s,act=game.status=="active";
 if(sel!=null&&!(!end&&act&&myc&&s.b[sel]&&colOf(s.b[sel])==myc))sel=null;
 targets=sel==null?new Map():new Map(cur.lg.filter(m=>m.from==sel).map(m=>[m.to,m]));
 if(end)st.textContent=end.r=="d"?"Empate — "+end.why:NAME[end.r]+" vencem — "+end.why;
 else if(!act)st.textContent=game.status=="open"?"Procurando adversário…":"Aguardando o amigo aceitar…";
 else st.textContent="Vez das "+NAME[s.t].toLowerCase()+(myc==s.t?" (você)":"")+(cur.chk?" — xeque!":"");
 info.innerHTML="";
 if(act&&!end&&game.draw_by&&game.draw_by!=me.id)info.append(E("div","",names[game.draw_by]+" ofereceu empate. "),Bt("Aceitar",()=>save({result:"d"})),Bt("Recusar",()=>save({draw_by:null}),"sec"));
 const bot=flipped?"b":"w",top=opp(bot);
 for(const[el,c]of[[$("ptop"),top],[$("pbot"),bot]]){el.innerHTML="";const id=c=="w"?game.white:game.black,k=E("span","clk");k.dataset.c=c;
  const av=E("span","av",id?(id=="bot"?BOTS[game.bot-1][2]:(names[id]||"?")[0].toUpperCase()):"?"),w=E("span","who"),cp=E("small");cp.innerHTML=taken((vi!=null&&cur.states[vi]?cur.states[vi].s:s).b,c);
  w.append(E("span","",id?nm(id):NAME[c]+" — aguardando…"),cp);el.append(av,w,game.local?"":k)}
 const cells=[];const N0=cur.hist.length;if(vi!=null&&vi>=N0)vi=null;
 const past=vi!=null,shown=past?cur.states[vi].s:s,lm=past?cur.states[vi].last:cur.last,chk=past?inCheck(shown):cur.chk;
 if(past){sel=null;targets=new Map()}
 for(let rr=0;rr<8;rr++)for(let ff=0;ff<8;ff++){const r=flipped?7-rr:rr,f=flipped?7-ff:ff,i=r*8+f,p=shown.b[i];
  let cl="sq "+((r+f)%2?"d":"l");
  if(lm&&(i==lm[0]||i==lm[1]))cl+=" lm";if(i==sel)cl+=" sel";if(!past&&pre&&(i==pre.from||i==pre.to))cl+=" pre";
  if(targets.has(i))cl+=(p||targets.get(i).ep)?" cap":" mv";
  if(chk&&p&&p.toUpperCase()=="K"&&colOf(p)==shown.t)cl+=" chk";
  cells.push({i,p,cls:cl,html:`${ff==0?`<b class="rk">${8-r}</b>`:""}${rr==7?`<b class="fl">${F[f]}</b>`:""}${p?pcs(p):""}`})}
 paint($("board"),cells,{flip:flipped,skip:skipAnim===false?-1:skipAnim,anim:game.id==lastHH});lastHH=game.id;skipAnim=false;const N=cur.hist.length,lx=cur.hist[N-1]||"";
 if(game.id==prevId&&N==prevN+1)snd(lx.includes("#")?"mate":lx.includes("+")?"check":lx.includes("x")?"cap":"move");
 else if(end&&!prevEnd&&game.id==prevId)snd("over");
 if(end&&!prevEnd&&game.id==prevId&&myc){const gid=game.id;setTimeout(()=>{if(game&&game.id==gid&&h()=="g-"+gid)showOver(end)},650)}
 if(act&&(game.id!=prevId?N==0:!prevAct))snd("start");
 prevEnd=!!end;prevAct=act;prevId=game.id;prevN=N;
 if(pre){if(end||!act)pre=null;else if(myc==s.t){const m=cur.lg.find(x=>x.from==pre.from&&x.to==pre.to);pre=null;if(m)setTimeout(()=>play(m,m.pr?"q":"",true),80);else setTimeout(render,0)}}
 let mh="";cur.hist.forEach((x,k)=>{if(k%2==0)mh+=`<span class="n">${k/2+1}.</span>`;mh+=`<span data-k="${k+1}"${(past?vi:N0)==k+1?' class="cu"':""}>${x}</span>`});
 $("moves").innerHTML=mh;const mc=$("moves").querySelector(".cu"),bx=$("moves");bx.scrollTop=past&&mc?bx.scrollTop+mc.getBoundingClientRect().top-bx.getBoundingClientRect().top-bx.clientHeight/2:past?0:1e6;
 if(past)st.textContent+=" · vendo lance "+vi+"/"+N0;
 $("bana").style.display=end&&N0?"":"none";
 const can=myc&&act&&!end;$("bres").style.display=$("bdraw").style.display=can?"":"none";$("bdraw").textContent=game.draw_by==me.id?"Empate oferecido":"Oferecer empate";tick()}
function tick(){if(!game||game.local||!cur||h().slice(0,2)!="g-")return;gx();
 const live=game.status=="active"&&!game.result&&!cur.end,n=game.moves.length,on=cur.s.t,run=live&&n>=2,el=e0+performance.now()-t0;
 let w=game.clock_w,b=game.clock_b;if(run){if(on=="w")w-=el;else b-=el}
 document.querySelectorAll(".clk").forEach(c=>{const x=c.dataset.c,v=x=="w"?w:b;c.textContent=fmt(v);c.classList.toggle("low",run&&v<20000);c.classList.toggle("on",live&&x==on)});
 const rem=n<2?6e4-el:(on=="w"?game.clock_w:game.clock_b)-el;
 if(live&&myc&&myc!=on&&rem<=0&&Date.now()-claiming>3000){claiming=Date.now();save({result:myc})}}
const doMove=(m,dg)=>m.pr?askPromo(m,dg):play(m,"",dg);
$("board").onpointerdown=e=>{if(e.button>0)return;const el=e.target.closest(".sq");if(el&&vi!=null){vi=null;skipAnim=true;render();return}if(!el||!cur||!game||endInfo()||!myc||game.status!="active")return;
 const i=+el.dataset.i,s=cur.s,mine=myc==s.t,p=s.b[i],own=p&&colOf(p)==myc;
 if(sel!=null&&sel!=i&&!own){if(mine&&targets.has(i))doMove(targets.get(i),false);else if(!mine&&ST.pre){pre={from:sel,to:i};sel=null;render()}else{snd("illegal");sel=null;render()}return}
 if(!mine&&pre)pre=null;
 sel=own?(sel==i&&e.pointerType!="mouse"?null:i):null;render();
 if(sel!=null)dr={i,x:e.clientX,y:e.clientY,on:0,el:$("board").querySelector(`[data-i="${i}"]`)}};
window.addEventListener("pointermove",e=>{if(!dr)return;
 if(!dr.on){if(Math.hypot(e.clientX-dr.x,e.clientY-dr.y)<6)return;const pc=dr.el.querySelector(".pc");if(!pc)return;
  const w=dr.el.getBoundingClientRect().width*1.15,g=pc.cloneNode(true);g.classList.add("gh");
  g.style.cssText=`position:fixed;left:0;top:0;width:${w}px;height:${w}px;font-size:${w*.76}px;pointer-events:none;z-index:30;transition:none`;
  document.body.append(g);dr.lift=e.pointerType=="touch"?w*.55:0;dr.g=g;dr.w=w;dr.on=1;pc.style.opacity=.25}
 dr.g.style.transform=`translate(${e.clientX-dr.w/2}px,${e.clientY-dr.w/2-dr.lift}px) scale(${dr.lift?1.25:1})`;
 const o=document.elementFromPoint(e.clientX,e.clientY),q=o&&o.closest("#board .sq");if(q!=dr.ov){dr.ov&&dr.ov.classList.remove("ov");q&&q.classList.add("ov");dr.ov=q}});
function dEnd(e){if(!dr)return;const d=dr;dr=null;if(!d.on)return;d.g.remove();d.ov&&d.ov.classList.remove("ov");const pc=d.el.querySelector(".pc");if(pc)pc.style.opacity="";
 if(e.type!="pointerup")return;const t=document.elementFromPoint(e.clientX,e.clientY),q=t&&t.closest(".sq"),k=q&&+q.dataset.i;if(!q||k==d.i)return;
 if(myc==cur.s.t&&targets.has(k))doMove(targets.get(k),true);
 else if(myc!=cur.s.t&&ST.pre){pre={from:d.i,to:k};sel=null;render()}
 else snd("illegal")}
window.addEventListener("pointerup",dEnd);window.addEventListener("pointercancel",dEnd);
function anim(f,t){const B=$("board"),a=B.querySelector(`[data-i="${f}"]`),b=B.querySelector(`[data-i="${t}"]`),pc=b&&b.querySelector(".pc");if(!a||!pc)return;
 const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();
 pc.style.transition="none";pc.style.zIndex=5;pc.style.transform=`translate(${ra.left-rb.left}px,${ra.top-rb.top}px)`;
 pc.getBoundingClientRect();pc.style.transition="transform .22s cubic-bezier(.2,.7,.3,1)";pc.style.transform=""}
function askPromo(m,dg){const p=$("promo"),d=p.firstChild;d.innerHTML="";for(const k of"qrbn"){const b=E("button");b.innerHTML=pcs(myc=="w"?k.toUpperCase():k);b.onclick=()=>{p.style.display="";play(m,k,dg)};d.append(b)}const c=E("button","pcl","✕");c.setAttribute("aria-label","Cancelar");c.onclick=()=>p.style.display="";d.append(c);p.style.display="flex"}
async function save(u){if(game.local)return localSave(u);const{data,error}=await sb.from("games").update(u).eq("id",game.id).select().single();
 if(error){const{data:d}=await sb.from("games").select("*").eq("id",game.id).maybeSingle();if(d){game=d;setClk(true);render()}$("status").textContent+=" ⚠ "+error.message;return}
 game=data;setClk(false);render()}
function play(m,pr,dg){skipAnim=dg?m.to:false;const mv=sqn(m.from)+sqn(m.to)+(m.pr?pr:""),ms=game.moves.concat(mv),r=replay(ms),u={moves:ms};sel=null;
 if(r.end){u.result=r.end.r;u.why=r.end.why}
 const opt={moves:ms};
 if(!game.local&&game.moves.length>=2){const k=cur.s.t=="w"?"clock_w":"clock_b";opt[k]=game[k]-(e0+performance.now()-t0)+(game.tc_inc||0)*1000}
 if(!game.local){t0=performance.now();e0=0}
 game={...game,...opt};render();save(u)}
$("bflip").onclick=()=>{flipped=!flipped;flipDirty=true;render()};
$("bdraw").onclick=()=>{if(game.draw_by!=me.id)save({draw_by:me.id})};
$("bres").onclick=()=>{if(myc&&confirm("Desistir da partida?"))save({result:opp(myc)})};
const amode=m=>{$("tin").classList.toggle("on",!m);$("tup").classList.toggle("on",m);$("bin").style.display=m?"none":"";$("bup").style.display=m?"":"none";$("atl").textContent=m?"Crie sua conta":"Bem-vindo de volta";$("asb").textContent=m?"Escolha um usuário e uma senha. Não precisa de e-mail.":"Entre com seu usuário e senha.";amsg("")};
$("tin").onclick=()=>amode(0);$("tup").onclick=()=>amode(1);$("eye").onclick=()=>{const p=$("ap");p.type=p.type=="password"?"text":"password"};

/* ---------- setinhas (tela da partida) ---------- */
function gGo(k){if(!cur||!game)return;const n=cur.hist.length,v=Math.max(0,Math.min(n,k));vi=v==n?null:v;sel=null;skipAnim=true;render()}
const navK=(a,i,n)=>a=="first"?0:a=="prev"?i-1:a=="next"?i+1:n;
$("gnav").onclick=e=>{const b=e.target.closest("[data-n]");if(b&&cur)gGo(navK(b.dataset.n,vi??cur.hist.length,cur.hist.length))};
$("moves").onclick=e=>{const m=e.target.closest("[data-k]");if(m)gGo(+m.dataset.k)};
$("bana").onclick=()=>{location.hash="an-"+game.id};
addEventListener("keydown",e=>{if(/INPUT|SELECT/.test(e.target.tagName))return;const a={ArrowLeft:"prev",ArrowRight:"next",Home:"first",End:"last"}[e.key];if(!a)return;
 if(h().startsWith("an-")&&an){e.preventDefault();anGo(navK(a,an.i,an.N))}else if(h().startsWith("g-")&&cur){e.preventDefault();gGo(navK(a,vi??cur.hist.length,cur.hist.length))}});


/* ---------- social: presença, chat, espectadores, revanche, ranking ---------- */
let gch=null,gp=new Set(),gready=0,offAt=0,cmsgs=[],lastChat=0,liveOf={};
function leaveG(){if(gch){sb.removeChannel(gch);gch=null}gp=new Set();gready=0;offAt=0;cmsgs=[];drawChat();$("chatc").style.display="none";$("brem").style.display="none";$("gx").innerHTML="";$("gx")._h=null}
function joinG(id){leaveG();if(!game||game.local||game.id!=id)return;
 gch=sb.channel("pg-"+id,{config:{presence:{key:me.id},broadcast:{self:true}}})
  .on("presence",{event:"sync"},()=>{gp=new Set(Object.keys(gch.presenceState()));gready=1;gx()})
  .on("broadcast",{event:"chat"},({payload})=>{cmsgs.push(payload);if(cmsgs.length>80)cmsgs.shift();drawChat()})
  .subscribe(s=>{if(s=="SUBSCRIBED")gch.track({at:Date.now()})});$("chatc").style.display=""}
function gx(){const el=$("gx");if(!el||!game||game.local||!gready)return;
 const live=game.status=="active"&&!game.result&&!(cur&&cur.end),op=myc?(myc=="w"?game.black:game.white):null,sp=[...gp].filter(k=>k!=game.white&&k!=game.black).length;let t="";
 if(live&&op){if(gp.has(op)){offAt=0;t="🟢 Adversário conectado"}else{if(!offAt)offAt=Date.now();const n=Math.floor((Date.now()-offAt)/1000);t="🔴 Adversário desconectado há "+n+"s"+(n>=60?' <button class="btn sm" id="bclaim">Reivindicar vitória</button>':"")}}
 if(sp)t+=(t?" · ":"")+"👁 "+sp+" assistindo";
 if(el._h!==t){el._h=t;el.innerHTML=t;const b=$("bclaim");if(b)b.onclick=()=>save({result:myc,why:"Abandono"})}
 $("brem").style.display=myc&&!live&&game.status=="active"&&(game.result||(cur&&cur.end))?"":"none"}
function drawChat(){const l=$("chatl");if(!l)return;l.innerHTML="";for(const m of cmsgs){const d=E("div","cm");d.append(E("b","",m.n+": "),document.createTextNode(m.t));l.append(d)}l.scrollTop=1e6}
function sendChat(){const i=$("chati"),t=i.value.trim().slice(0,200);if(!t||!gch||Date.now()-lastChat<800)return;lastChat=Date.now();i.value="";gch.send({type:"broadcast",event:"chat",payload:{n:names[me.id]||"?",t}})}
$("chats").onclick=sendChat;$("chati").onkeydown=e=>{if(e.key=="Enter")sendChat()};
async function rematch(g){const{data,error}=await sb.from("games").insert({status:"invite",tc_min:g.tc_min,tc_inc:g.tc_inc,white:g.black,black:g.white}).select().single();if(error)return alert(error.message);location.hash="g-"+data.id}
$("brem").onclick=()=>rematch(game);
function pgn(){const g=game,R={w:"1-0",b:"0-1",d:"1/2-1/2"}[g.result||(cur.end&&cur.end.r)]||"*",n=id=>names[id]||"?";let m="";cur.hist.forEach((x,k)=>{m+=(k%2?"":(k/2+1)+". ")+x+" "});
 return`[Event "ChessTilt"]\n[Site "ChessTilt"]\n[Date "${new Date().toISOString().slice(0,10).replace(/-/g,".")}"]\n[White "${n(g.white)}"]\n[Black "${n(g.black)}"]\n[Result "${R}"]\n\n${m}${R}`}
$("bpgn").onclick=()=>{if(!game||!cur)return;navigator.clipboard.writeText(pgn()).then(()=>{$("bpgn").textContent="✓ Copiado";setTimeout(()=>$("bpgn").textContent="📋 PGN",1500)}).catch(()=>prompt("Copie o PGN:",pgn()))};
async function loadLive(){const b=$("live");if(!b)return;const{data}=await sb.from("games").select("id,white,black,tc_min,tc_inc").eq("status","active").order("created_at",{ascending:false}).limit(8),g=data||[];await loadNames(g.flatMap(x=>[x.white,x.black]));b.innerHTML="";
 if(!g.length){b.textContent="Nenhuma partida ao vivo agora.";return}
 for(const x of g){const r=E("div","fr");r.append(E("b","",(names[x.white]||"?")+" × "+(names[x.black]||"?")),E("span","mut",tl([x.tc_min,x.tc_inc])),Bt("👁 Assistir",()=>location.hash="g-"+x.id,"sec"));b.append(r)}}
addEventListener("keydown",e=>{if(!cur||!game||h().slice(0,2)!="g-"||/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||""))return;const n=cur.hist.length,i=vi==null?n:vi,k={ArrowLeft:i-1,ArrowRight:i+1,ArrowUp:0,ArrowDown:n}[e.key];if(k!=null){e.preventDefault();gGo(k)}});
document.addEventListener("visibilitychange",()=>{if(document.hidden||!game||game.local||h().slice(0,2)!="g-")return;sb.from("games").select("*").eq("id",game.id).maybeSingle().then(({data})=>{if(data){game=data;setClk(true);render()}})});
