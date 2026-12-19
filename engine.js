// Motor de xadrez: tabuleiro, lances legais, xeque, mate e empates
const F="abcdefgh",sqn=i=>F[i&7]+(8-(i>>3)),sqi=s=>(8-+s[1])*8+F.indexOf(s[0]);
const GL={P:"♟",N:"♞",B:"♝",R:"♜",Q:"♛",K:"♚"};
const white=p=>p&&p<"a",colOf=p=>white(p)?"w":"b";
const N8=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
const KD=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],BD=KD.slice(4),RD=KD.slice(0,4);
const ok=(r,f)=>r>=0&&r<8&&f>=0&&f<8;
function init(){const b=[];for(const c of "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR"){if(c=="/")continue;if(c>"0"&&c<"9")for(let i=0;i<+c;i++)b.push("");else b.push(c)}return{b,t:"w",c:"KQkq",ep:-1,h:0}}
function att(b,sq,by){const r=sq>>3,f=sq&7,u=by=="w",pr=r+(u?1:-1);
 for(const df of[-1,1])if(ok(pr,f+df)&&b[pr*8+f+df]==(u?"P":"p"))return true;
 for(const[dr,df]of N8)if(ok(r+dr,f+df)&&b[(r+dr)*8+f+df]==(u?"N":"n"))return true;
 for(const[dr,df]of KD)if(ok(r+dr,f+df)&&b[(r+dr)*8+f+df]==(u?"K":"k"))return true;
 for(const[ds,ks]of[[RD,"RQ"],[BD,"BQ"]])for(const[dr,df]of ds){let rr=r+dr,ff=f+df;while(ok(rr,ff)){const p=b[rr*8+ff];if(p){if(colOf(p)==by&&ks.includes(p.toUpperCase()))return true;break}rr+=dr;ff+=df}}
 return false}
function pseudo(s){const{b,t,c,ep}=s,out=[];
 for(let i=0;i<64;i++){const p=b[i];if(!p||colOf(p)!=t)continue;const r=i>>3,f=i&7,k=p.toUpperCase(),add=(to,x)=>out.push({from:i,to,...x});
  if(k=="P"){const d=t=="w"?-1:1,sr=t=="w"?6:1,pr=t=="w"?0:7,one=(r+d)*8+f;
   if(ok(r+d,f)&&!b[one]){add(one,r+d==pr?{pr:1}:{});if(r==sr&&!b[one+d*8])add(one+d*8,{dp:1})}
   for(const df of[-1,1]){if(!ok(r+d,f+df))continue;const to=(r+d)*8+f+df;
    if(b[to]&&colOf(b[to])!=t)add(to,r+d==pr?{pr:1}:{});else if(to==ep)add(to,{ep:1})}}
  else if(k=="N"||k=="K"){for(const[dr,df]of(k=="N"?N8:KD)){if(!ok(r+dr,f+df))continue;const q=b[(r+dr)*8+f+df];if(!q||colOf(q)!=t)add((r+dr)*8+f+df)}
   if(k=="K"){const row=t=="w"?7:0,o=t=="w"?"b":"w",R=t=="w"?"R":"r",B=row*8;
    if(i==B+4&&!att(b,i,o)){
     if(c.includes(t=="w"?"K":"k")&&!b[B+5]&&!b[B+6]&&b[B+7]==R&&!att(b,B+5,o))add(B+6,{cs:1});
     if(c.includes(t=="w"?"Q":"q")&&!b[B+3]&&!b[B+2]&&!b[B+1]&&b[B]==R&&!att(b,B+3,o))add(B+2,{cs:2})}}}
  else for(const[dr,df]of(k=="R"?RD:k=="B"?BD:KD)){let rr=r+dr,ff=f+df;while(ok(rr,ff)){const q=b[rr*8+ff];if(!q)add(rr*8+ff);else{if(colOf(q)!=t)add(rr*8+ff);break}rr+=dr;ff+=df}}}
 return out}
function apply(s,m,promo){const b=s.b.slice(),p=b[m.from],t=s.t,cap=b[m.to]||m.ep;b[m.to]=p;b[m.from]="";
 if(m.ep)b[m.to+(t=="w"?8:-8)]="";
 if(m.cs==1){b[m.to-1]=b[m.to+1];b[m.to+1]=""}
 if(m.cs==2){b[m.to+1]=b[m.to-2];b[m.to-2]=""}
 if(m.pr)b[m.to]=t=="w"?promo.toUpperCase():promo.toLowerCase();
 let c=s.c;const rm=x=>{c=c.replace(x,"")};
 if(p=="K"){rm("K");rm("Q")}if(p=="k"){rm("k");rm("q")}
 for(const[sq,x]of[[63,"K"],[56,"Q"],[7,"k"],[0,"q"]])if(m.from==sq||m.to==sq)rm(x);
 return{b,t:t=="w"?"b":"w",c,ep:m.dp?(m.from+m.to)/2:-1,h:p.toUpperCase()=="P"||cap?0:s.h+1}}
const ksq=(b,t)=>b.indexOf(t=="w"?"K":"k"),opp=t=>t=="w"?"b":"w";
const inCheck=s=>att(s.b,ksq(s.b,s.t),opp(s.t));
const legal=s=>pseudo(s).filter(m=>{const n=apply(s,m,"q");return!att(n.b,ksq(n.b,s.t),opp(s.t))});
function san(s,m,pr,ns){const x=s.b[m.to]||m.ep,p=s.b[m.from].toUpperCase();let r;
 if(m.cs)r=m.cs==1?"O-O":"O-O-O";else r=(p=="P"?(x?F[m.from&7]:""):p)+(x?"x":"")+sqn(m.to)+(m.pr?"="+pr.toUpperCase():"");
 if(inCheck(ns))r+=legal(ns).length?"+":"#";return r}
function insuf(b){const o=b.filter(p=>p&&p.toUpperCase()!="K");return o.length==0||(o.length==1&&"BN".includes(o[0].toUpperCase()))}
function replay(ms){let s=init();const states=[{s,last:null}],hist=[],rp={},K=s=>s.b.join()+s.t+s.c+s.ep;rp[K(s)]=1;let last=null,rep=1;
 for(const x of ms){const from=sqi(x.slice(0,2)),to=sqi(x.slice(2,4)),pr=x[4]||"q",m=legal(s).find(m=>m.from==from&&m.to==to);if(!m)break;const ns=apply(s,m,pr);hist.push(san(s,m,pr,ns));last=[from,to];s=ns;states.push({s,last});rep=rp[K(s)]=(rp[K(s)]||0)+1}
 const lg=legal(s),chk=inCheck(s);let end=null;
 if(!lg.length)end=chk?{r:opp(s.t),why:"Xeque-mate"}:{r:"d",why:"Afogamento"};else if(insuf(s.b))end={r:"d",why:"Material insuficiente"};else if(rep>=3)end={r:"d",why:"Repetição tripla"};else if(s.h>=100)end={r:"d",why:"Regra dos 50 lances"};
 return{s,hist,states,last,lg,chk,end}}


