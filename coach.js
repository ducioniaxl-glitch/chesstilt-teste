// Treinadores: falas no fim da partida e comentarios na analise
const COACHES=[
{n:"Ana",e:"👩‍🏫",t:"Gentil e motivadora",I:"Vamos analisar sua partida juntos. Use as setas para navegar!",
 L:{win:"Que partida linda! Você jogou com muita confiança. 🎉",lose:"Foi uma boa luta! Cada derrota ensina algo. Vamos analisar juntos?",draw:"Empate! Dá para ter orgulho desse resultado."},
 A:{brl:"Que lance brilhante! Que visão! ✨",grt:"Ótimo lance! Só quem enxerga o jogo faz isso.",book:"Boa abertura, você conhece a teoria!",inac:"Dá para melhorar aqui, mas nada grave.",miss:"Você tinha algo melhor aqui. Olhe a seta verde.",mist:"Esse lance escapou um pouco. Vamos ver o que era melhor?",blun:"Ops! Acontece com todo mundo. Veja o melhor lance na seta."},
 S:{hi:"Excelente jogo! Sua precisão foi ótima.",mid:"Jogo sólido, com pontos para treinar.",lo:"Foi difícil, mas você vai evoluir. Que tal treinar puzzles?"}},
{n:"Rui",e:"🥋",t:"Exigente e direto",I:"Vamos ver onde você errou. Sem desculpas.",
 L:{win:"Vitória. Agora confira se foi merecida na análise.",lose:"Derrota. Analise, aprenda e volte mais forte.",draw:"Empate. Você deixou algo na mesa."},
 A:{brl:"Muito bom. Isso é xadrez de verdade.",grt:"Lance forte. Continue assim.",book:"Teoria correta. O mínimo esperado.",inac:"Impreciso. Você pode mais que isso.",miss:"Você deixou escapar uma chance. Inaceitável.",mist:"Erro. Concentre-se.",blun:"Isso foi um desastre. Calcule antes de jogar."},
 S:{hi:"Jogo sólido. Mantenha o nível.",mid:"Razoável. Falta disciplina nos lances críticos.",lo:"Fraco. Treine táticas todos os dias."}},
{n:"Cora, a Coruja",e:"🦉",t:"Sábia e bem-humorada",I:"Huu! Vamos ver essa partida com olhos de coruja. 🌙",
 L:{win:"Huu-huu! Vitória! Até minhas penas arrepiaram.",lose:"Huu… nem toda noite tem lua cheia. Vamos aprender!",draw:"Empate! Nem presa, nem caçador."},
 A:{brl:"Huu! Esse lance brilhou mais que a lua! ✨",grt:"Que lance ótimo! Minhas penas até arrepiaram.",book:"Teoria de abertura. Você estudou, hein?",inac:"Hmm, tinha um caminho melhor na floresta.",miss:"Você deixou a presa escapar, olhe a seta!",mist:"Esse voo saiu torto. Vamos ajustar a rota.",blun:"Huuu! Essa foi de cair do galho. Veja o melhor lance."},
 S:{hi:"Voo perfeito! Sua precisão foi de coruja.",mid:"Bom voo, com alguns tropeços no galho.",lo:"Noite difícil. Treinar puzzles é o melhor remédio."}}];
function coachBox(C,t){const d=E("div","coachb"),w=E("div");w.append(E("b","",C.n),E("p","",t));d.append(E("span","cav",C.e),w);return d}
function coachAn(cm,r,i){if(!an)return;const C=COACHES[ST.co||0],mc=an.g.white==me.id?"w":an.g.black==me.id?"b":null;let t=null;
 if(!i)t=C.I;else if(r&&(!mc||r.col==mc))t=C.A[r.c]||(r.c=="trk"?"Lance traiçoeiro! A captura óbvia é uma armadilha.":null);
 if(an.res&&an.N>0&&i==an.N){const a=accOf(mc||"w");if(a!=null)t=(t?t+" ":"")+(a>=85?C.S.hi:a>=65?C.S.mid:C.S.lo)}
 if(t)cm.append(coachBox(C,t))}
function drawCoachPick(b){b.append(E("h3","","Treinador"));const g=E("div","cgrid"),pv=E("div");
 COACHES.forEach((c,i)=>{const x=E("button","cc");x.append(E("span","",c.e),E("b","",c.n),E("small","",c.t));x.onclick=()=>{ST.co=i;applyST();markST();pv.innerHTML="";pv.append(coachBox(c,c.I))};g.append(x)});
 pv.append(coachBox(COACHES[ST.co||0],COACHES[ST.co||0].I));b.append(g,pv)}
