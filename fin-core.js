/* 교회지기 재정 공용 자료 — 재정부(교회 컴퓨터)와 목사님 화면이 함께 씁니다.
   견본 자료의 이름·금액은 모두 지어낸 예시입니다. */
(function(){
/* 장부 여러 개(교회·기관 등 병행): 교회 컴퓨터 화면만 장부를 바꿔 씁니다. 목사님 화면은 늘 기본 장부(main)를 봅니다. */
const SKEY='gyohoe-jigi-slot',LKEY='gyohoe-jigi-slots';
const SLOT=(window.GJ_USE_SLOT&&(()=>{try{return localStorage.getItem(SKEY)}catch(e){return null}})())||'main';
const SFX=SLOT==='main'?'':'@'+SLOT;
const KEY='gyohoe-jigi-fin-1'+SFX;
const NAMES=['김은혜','박요셉','이사랑','최믿음','정소망','강다윗','윤한나','조바울','장에스더','임디모데','한루디아','오여호수아','서마리아','신갈렙','권사라','황스데반','안룻','송베드로','전미리암','홍누가','김요한','박드보라','이요셉','최실라'];
const INC=[[111,'십일조헌금','일반',62000000],[112,'감사헌금','일반',18000000],[113,'주일헌금','일반',2400000],[114,'주정헌금','일반',3000000],[115,'유치부헌금','일반',200000],[116,'초등부헌금','일반',600000],[117,'중고등부헌금','일반',300000],[118,'생일감사헌금','일반',500000],[121,'신년감사헌금','일반',2500000],[122,'부활감사헌금','일반',3000000],[123,'맥추감사헌금','일반',3500000],[124,'추수감사헌금','일반',4000000],[125,'성탄감사헌금','일반',3000000],[126,'심방감사헌금','일반',300000],[131,'부흥회헌금','일반',500000],[132,'구역헌금','일반',1500000],[133,'특별헌금','특별',1000000],[134,'발반사헌금','일반',0],[141,'과년도수입','일반',0],[151,'수입이자','일반',20000],[152,'기타잡수입','일반',200000],[211,'일시차입금','일반',0],[212,'차입금','일반',0],[213,'적립인출금','일반',0],[214,'건축헌금','건축',2500000],[215,'선교헌금','선교',9000000],[216,'후원헌금','일반',0]];
const EXP=[[111,'목회자사례비','일반',39600000],[112,'목회자상여금','일반',3300000],[113,'목회도서비','일반',1200000],[114,'목회비','일반',2400000],[121,'미화부','일반',500000],[122,'예배부','일반',800000],[123,'새가족부','일반',600000],[131,'성가대','일반',1200000],[132,'기악부','일반',300000],[133,'찬양단','일반',600000],[134,'전공자','일반',2400000],[141,'유치부','일반',600000],[142,'초등부','일반',1800000],[143,'중고등부','일반',1200000],[144,'청년대학부','일반',1200000],[145,'교사교육비','일반',500000],[146,'직분자교육비','일반',400000],[147,'교사성경대학비','일반',300000],[148,'목회자교육비','일반',500000],[151,'구제비','일반',1200000],[152,'장학금','일반',1000000],[153,'전도대','일반',1200000],[154,'발반사사역','일반',0],[155,'경조비','일반',1500000],[161,'강사사례비','일반',1500000],[162,'당회운영비','일반',500000],[163,'심방활동비','일반',600000],[164,'각종격려비','일반',500000],[165,'교역자활동비','일반',1500000],[166,'각종여비','일반',1000000],[167,'내빈식사비','일반',800000],[168,'행사부비','일반',3000000],[169,'시상비','일반',300000],[170,'봉사부','일반',1500000],[211,'비품영선관리비','일반',4000000],[212,'수도광열비','일반',1000000],[213,'도시가스비','일반',3000000],[214,'사무실운영비','일반',1500000],[215,'사무기대여비','일반',1800000],[216,'정수기대여비','일반',600000],[217,'차량유지비','일반',4000000],[218,'전기료','일반',5000000],[219,'전화인터넷','일반',1200000],[220,'신문 TV','일반',200000],[221,'은급/퇴직/의료보험','일반',4500000],[222,'교회화재보험','일반',800000],[223,'차입금상환비','일반',0],[224,'기타잡비','일반',100000],[226,'E/V정기관리비','일반',1000000],[227,'E/V공사부대비용','일반',0],[231,'노회상회비','일반',2500000],[232,'시찰지원금','일반',200000],[233,'노회여비','일반',300000],[234,'노회지원금','일반',300000],[241,'지급이자','일반',0],[242,'건물임차료','일반',0],[251,'예비비','일반',0],[263,'퇴직적립금','일반',1000000],[264,'건축적립금','일반',2000000],[271,'목회자자녀학자금','일반',1200000],[272,'신학교후원비','일반',300000],[273,'차용금(재정간지출)','일반',0],[301,'선교사후원비','선교',8400000],[302,'선교행사비','선교',600000],[311,'건축 준비비','건축',1500000]];
const MEMO={311:'건축 설계 상담',111:'사례비',112:'상여금',113:'도서 구입',114:'목회비',121:'청소용품',122:'예배 용품',123:'새가족 선물',131:'성가대 간식',133:'음향 소모품',134:'반주자 사례',141:'유치부 교재',142:'초등부 교재·간식',143:'중고등부 모임',144:'청년부 모임',151:'구제',155:'경조 화환',161:'강사 사례',165:'교역자 활동',166:'회의 참석 여비',167:'내빈 식사',168:'행사 준비',170:'봉사부 운영',211:'비품 수리',212:'수도요금',213:'도시가스',214:'사무용품',215:'복사기 렌탈',216:'정수기 렌탈',217:'주유비',218:'전기요금',219:'전화·인터넷',220:'신문 구독',221:'은급·의료보험',222:'화재보험',224:'잡비',226:'승강기 관리',231:'노회 상회비',263:'퇴직 적립',264:'건축 적립',271:'자녀 학자금',301:'선교사 후원 송금',302:'선교 행사'};
const WHO=['재정부','관리부','교육부','목양실','봉사부'];
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());

function generate(){
  let seed=20261122;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;const pick=a=>a[Math.floor(rnd()*a.length)];
  const F={ver:1,accs:['일반','선교','건축','특별'],year:2026,church:'샘물교회',pastor:'홍길동',bizno:'',addr:'',approvers:['부회계','회계','재정부장','당회장'],carry:{일반:6480000,선교:9850000,건축:24600000,특별:0},
    inc:INC.map(([c,n,acc,b])=>({c,n,acc,b})),exp:EXP.map(([c,n,acc,b])=>({c,n,acc,b})),offs:[],exps:[],nid:1};
  // 예비비: 일반 수입 예산 + 이월금 − 다른 지출 예산
  const ib=F.inc.filter(x=>x.acc==='일반').reduce((s,x)=>s+x.b,0)+F.carry.일반,eb=F.exp.filter(x=>x.acc==='일반'&&x.c!==251).reduce((s,x)=>s+x.b,0);
  F.exp.find(x=>x.c===251).b=Math.max(0,Math.round((ib-eb)/10000)*10000);
  const add=(d,c,name,amt,memo)=>F.offs.push({id:F.nid++,d,c,name,amt,memo:memo||''});
  const sundays=[];{let d=new Date(2026,0,4);while(d<=new Date(2026,10,22)){sundays.push(ymd(d));d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+7)}}
  const pledge=NAMES.filter((_,i)=>i%4===1);const BIRTH=['11','03','12','07','05','01','12','09','02','06','10','04','08','11','12','03','06','09','05','02','07','10','01','08'];
  const FEST={'2026-01-04':121,'2026-04-05':122,'2026-07-05':123,'2026-11-15':124};
  sundays.forEach((d,wi)=>{const mo=d.slice(5,7),first=+d.slice(8)<=7,lastW=+d.slice(8)>=22;
    NAMES.forEach((n,i)=>{const spouse=i%3===0&&NAMES[i+1]?NAMES[i+1]:'';
      if(rnd()<(first?.33:.09))add(d,111,n,Math.round((100000+rnd()*480000)/10000)*10000,spouse&&rnd()<.5?spouse:'');
      if(rnd()<.22)add(d,112,n,pick([10000,10000,20000,30000,50000]),spouse&&rnd()<.3?spouse:'');
      if(first&&BIRTH[i]===mo&&rnd()<.6)add(d,118,n,pick([20000,30000,50000]));
      if(first&&rnd()<.4)add(d,215,n,pick([10000,20000,30000,50000,100000]),spouse&&rnd()<.4?spouse:'');
      if(FEST[d]&&rnd()<.65)add(d,FEST[d],n,pick([30000,50000,50000,100000,200000]),spouse&&rnd()<.4?spouse:'');
      if(rnd()<.015)add(d,133,n,pick([50000,100000,200000]),'');
      if(rnd()<.03)add(d,214,n,pick([50000,100000,200000]));});
    pledge.forEach(n=>{if(rnd()<.75)add(d,114,n,pick([10000,10000,20000,30000]))});
    add(d,113,'주일헌금',Math.round((25000+rnd()*45000)/1000)*1000);
    add(d,115,'유치부',Math.round((2000+rnd()*6000)/1000)*1000);
    add(d,116,'초등부',Math.round((8000+rnd()*14000)/1000)*1000);
    if(rnd()<.4)add(d,117,'중고등부',Math.round((5000+rnd()*15000)/1000)*1000);
    if(rnd()<.35)add(d,112,'무명',pick([10000,30000,50000]));
    if(lastW)['1구역','2구역','3구역','4구역'].forEach(g=>{if(rnd()<.8)add(d,132,g,Math.round((20000+rnd()*50000)/1000)*1000)});
  });
  for(let m=1;m<=10;m++)add('2026-'+pad(m)+'-'+(m===2?'28':'30'),151,'예금이자',Math.round(300+rnd()*900));
  // 지출
  const today=new Date(2026,10,24);
  for(let m=1;m<=11;m++){F.exp.forEach(x=>{if(!x.b||x.c===251)return;
      if(x.c===311&&![3,8].includes(m))return;
      const monthly=[111,112,114,215,216,217,218,219,212,213,221,226,231,263,264,301,134,113,165].includes(x.c);
      if(!monthly&&rnd()>.45)return;
      const n=x.c===217?2:1;for(let k=0;k<n;k++){const day=Math.min(28,3+Math.floor(rnd()*25)),dt=new Date(2026,m-1,day);if(dt>today)continue;
        let amt=Math.round(x.b/12/n*(monthly?(.85+rnd()*.3):(1.4+rnd()*1.2))/100)*100;if(x.c===111)amt=3300000;if(x.c===301)amt=700000;
        F.exps.push({id:F.nid++,d:ymd(dt),c:x.c,memo:(MEMO[x.c]||x.n)+(x.c===217?'(3786)':'')+(x.c===111||x.c===301?' '+m+'월':''),amt,who:x.c===111||x.c===301?'재정부':pick(WHO),rc:rnd()<.8});}});}
  F.exps.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.id-b.id);
  return F;
}
function migrate(s){if(s.orgType&&s.orgType!=='church'&&s.mig3)return s;if(!s.carry.건축&&s.carry.건축!==0)s.carry.건축=24600000;const b=s.inc.find(x=>x.c===214);if(b&&b.acc==='일반'&&!s.mig2)b.acc='건축';if(!s.exp.some(x=>x.c===311))s.exp.push({c:311,n:'건축 준비비',acc:'건축',b:1500000});s.mig2=1;if(!s.mig3){const sp=s.inc.find(x=>x.c===133);if(sp)sp.acc='특별';if(s.carry.특별==null)s.carry.특별=0;s.mig3=1}if(!s.accs)s.accs=['일반','선교','건축','특별'];return s}
function blank(){const F=generate();F.offs=[];F.exps=[];F.rcpLog=[];F.nid=1;Object.keys(F.carry).forEach(k=>F.carry[k]=0);
 const m=slotList().find(x=>x.id===SLOT);if(m){F.church=m.name;F.orgType=m.type;F.pastor='';F.bizno='';F.addr='';
  const T=ITEMS[m.type];if(T){F.accs=T.accs;F.carry=Object.fromEntries(T.accs.map(a=>[a,0]));F.inc=T.inc.map(([c,n,acc,b])=>({c,n,acc,b:b||0}));F.exp=T.exp.map(([c,n,acc,b])=>({c,n,acc,b:b||0}))}}return F}
/* 기독단체 장부를 새로 만들 때 쓰는 기본 항목 (설정에서 마음대로 고칠 수 있음) */
const ITEMS={
 org:{accs:['일반','사업','특별'],
  inc:[[111,'정기 회비','일반'],[112,'교회 후원금','일반'],[113,'개인 후원금','일반'],[114,'사업 수입','사업'],[121,'특별 후원금','특별'],[131,'예금 이자','일반'],[141,'잡수입','일반']],
  exp:[[111,'인건비','일반'],[112,'사업비','사업'],[121,'선교·구제비','일반'],[122,'행사·모임비','일반'],[131,'사무 운영비','일반'],[132,'공과금·임대료','일반'],[141,'특별 사업비','특별'],[151,'잡비','일반']]}};
function load(){try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&s.ver===1){migrate(s);return s}}catch(e){}const F=SFX?blank():generate();if(SFX){F.mig2=1;F.mig3=1}save(F);return F}
function slotList(){try{return JSON.parse(localStorage.getItem(LKEY)||'[]')}catch(e){return[]}}
function slotSave(l){try{localStorage.setItem(LKEY,JSON.stringify(l))}catch(e){}}
function slotUse(id){try{localStorage.setItem(SKEY,id)}catch(e){}}
function save(F){try{localStorage.setItem(KEY,JSON.stringify(F))}catch(e){}}
const incOf=(F,c)=>F.inc.find(x=>x.c==c)||{c,n:'(없는 항목)',acc:'일반',b:0};
const expOf=(F,c)=>F.exp.find(x=>x.c==c)||{c,n:'(없는 항목)',acc:'일반',b:0};
const ACCS=['일반','선교','건축','특별'];
window.FinCore={ACCS,KEY,NAMES,load,save,generate,incOf,expOf,ymd,SLOT,SFX,slotList,slotSave,slotUse};

/* 교적 공용 자료 — 교회 컴퓨터(교적·재정)와 목사님 화면이 함께 씁니다 */
const MKEY='gyohoe-jigi-mem-1'+SFX;
function memGenerate(){const N=NAMES,FEM=['은혜','사랑','믿음','소망','한나','에스더','루디아','마리아','사라','룻','미리암','드보라'],ROLES=['장로','권사','안수집사','집사','서리집사','성도','청년'],GROUPS=['1구역','2구역','3구역','4구역','청년부'],BIRTH=['11-30','03-14','12-02','07-21','05-09','01-27','12-04','09-18','02-11','06-30','10-05','04-22','08-14','11-03','12-24','03-30','06-06','09-01','05-25','02-28','07-07','10-19','01-15','08-08'];
 return N.map((n,i)=>({id:i+1,name:n,gender:FEM.includes(n.slice(1))?'여':'남',role:ROLES[i%ROLES.length],group:GROUPS[i%5],phone:'010-'+(2000+i*137%8000)+'-'+(1000+i*731%9000),family:i%3===0?'세대주':'가족',joined:i===23?'2026-11-08':(2005+i%19)+'-0'+(1+i%9)+'-15',birth:BIRTH[i]}))}
function memLoad(){try{const s=JSON.parse(localStorage.getItem(MKEY)||'null');if(Array.isArray(s))return s}catch(e){}
 if(SFX){memSave([]);return[]}
 let m=null;try{const o=JSON.parse(localStorage.getItem('gyohoe-jigi-3')||'null');if(o&&Array.isArray(o.members))m=o.members}catch(e){}
 m=m||memGenerate();memSave(m);return m}
function memSave(m){try{localStorage.setItem(MKEY,JSON.stringify(m))}catch(e){}}
window.MemCore={KEY:MKEY,load:memLoad,save:memSave,generate:memGenerate};
})();
