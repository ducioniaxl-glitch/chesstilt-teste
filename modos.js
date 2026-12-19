// Modos extras: Explorador, Duelo de repertório e Que abertura é essa?
(function(){
const rnd=a=>a[Math.random()*a.length|0];
const START="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
window.tModo=function(mode,color){
 const L=window.LINHAS,x=TO={};let s,hist,path,sel,lm,busy,over,ans,score=0;
 tShow(tFrame(`<h2>${{exp:"Explorador",duel:"Duelo de repertório",quiz:"Que abertura é essa?"}[mode]}</h2><div class="ppm" id="mm" aria-live="polite"></div><div id="mo" class="opg"></div><div class="ppa"><button class="btn sm" data-a="new">${mode=="quiz"?"Próxima":"Recomeçar"}</button><button class="btn sec sm" data-a="out">Voltar</button></div>`,"open"));
 const say=(a,c)=>{$("mm").textContent=a;$("mm").className="ppm "+(c||"")};
 const flip=()=>color=="P";
 const draw=()=>tDraw($("tb"),s,{flip:flip(),sel,lm,cls:{}});
 // continuações do livro a partir da posição atual
 const book=()=>L.filter(l=>path.every((t,i)=>l.m.split(" ")[i]===t));
 const next=()=>[...new Set(book().map(l=>l.m.split(" ")[path.length]).filter(Boolean))];
 function play(tok,m){const ns=apply(s,m,"q");hist.push(san(s,m,"q",ns));snd(s.b[m.to]?"cap":"move");s=ns;lm=[m.from,m.to];path.push(tok);sel=null;draw()}
 const move=tok=>play(tok,sanMove(s,tok));
 function panel(){const b=book(),names=[...new Set(b.map(l=>l.g+" ("+l.v+")"))];
  say(hist.length?hist.join(" "):"Jogue um lance ou toque numa sugestão.");
  $("mo").innerHTML=`<div class="ops" style="flex-wrap:wrap">${next().map(t=>`<button class="btn sec sm" data-t="${t}">${t} · ${b.filter(l=>l.m.split(" ")[path.length]==t).length}</button>`).join("")}</div><p class="mut">${b.length?names.slice(0,6).join(", ")+(names.length>6?` e mais ${names.length-6}`:""):"Fora do livro."}</p>`}
 function end(msg,ok){over=1;const S=pzS();if(score>(S.duel||0)){S.duel=score;pzW()}say(`${msg} Você fez ${score} lance(s) de teoria. Recorde: ${S.duel||0}.`,ok?"ok":"bad")}
 function rival(){const n=next();if(!n.length)return end("Fim do livro!",1);if((s.t=="w")==!flip())return say("Sua vez: qualquer lance do repertório vale.");busy=1;setTimeout(()=>{if(TO!==x)return;busy=0;move(rnd(n));if(!next().length)end("Fim do livro!",1);else say("Sua vez.")},600)}
 function quiz(){const l=rnd(L.filter(l=>l.g!="Armadilhas")),opts=[l.g];ans=l.g;while(opts.length<4){const g=rnd(L).g;if(!opts.includes(g))opts.push(g)}
  opts.sort(()=>Math.random()-.5);say(`Sequência: ${score}. Observe os lances.`);$("mo").innerHTML=opts.map(o=>`<button class="btn sec" data-q="${o}" style="width:100%;margin:3px 0">${o}</button>`).join("");
  const mv=l.m.split(" ").slice(0,8),id=hist;let i=0;const go=()=>{if(TO!==x||hist!==id||i>=mv.length)return;move(mv[i++]);setTimeout(go,650)};setTimeout(go,400)}
 function reset(){s=fenS(START);hist=[];path=[];sel=lm=null;busy=over=0;draw();if(mode=="exp")panel();else if(mode=="duel"){score=0;$("mo").innerHTML="";rival()}else quiz()}
 $("tc").onclick=e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.a=="out")return tOpenList();if(d.a=="new")return reset();
  if(d.t){move(d.t);panel()}
  if(d.q&&ans){const ok=d.q==ans;score=ok?score+1:0;say(ok?`Isso! Sequência: ${score}`:`Era ${ans}.`,ok?"ok":"bad");ans=null}};
 $("tb").onclick=e=>{const q=e.target.closest(".sq");if(!q||mode=="quiz"||busy||over)return;if(mode=="duel"&&(s.t=="w")==flip())return;
  const i=+q.dataset.i,m=sel!=null&&legal(s).find(v=>v.from==sel&&v.to==i);
  if(!m){sel=s.b[i]&&colOf(s.b[i])==s.t&&sel!=i?i:null;return draw()}
  const tok=next().find(t=>{const k=sanMove(s,t);return k.from==m.from&&k.to==m.to});
  if(mode=="exp"){play(tok||"?",m);return panel()}
  if(!tok){const hint=next().join(", ");return end(`Saiu do repertório. Valia: ${hint}.`)}
  score++;play(tok,m);rival()};
 reset()};
})();
