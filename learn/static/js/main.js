const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const S={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v===null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
function ui(){const d=S.get("done",[]);$$(".pts").forEach(e=>e.textContent=S.get("pts",0));$$(".dn").forEach(e=>e.textContent=d.length);const b=$("#pb");if(b)b.style.width=d.length/Math.max(1,$$(".sub a").length)*100+"%";$$(".lk").forEach(a=>{if(d.includes("L"+a.dataset.n))a.dataset.ok=1})}
const fx=document.createElement("canvas");fx.id="fx";document.body.append(fx);const f2=fx.getContext("2d");let F=[],fo=0;
const fit=()=>{fx.width=innerWidth;fx.height=innerHeight};fit();addEventListener("resize",fit);
function burst(x,y,txt){for(let i=0;i<70;i++){const a=Math.random()*6.28,s=3+Math.random()*7;F.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-5,c:["#fbbf24","#a78bfa","#2dd4bf","#f472b6"][i%4],l:1})}
const e=document.createElement("div");e.className="pop";e.textContent=txt;e.style.left=x+"px";e.style.top=y+"px";document.body.append(e);setTimeout(()=>e.remove(),1400);if(!fo){fo=1;requestAnimationFrame(fl)}}
function fl(){f2.clearRect(0,0,fx.width,fx.height);F=F.filter(p=>p.l>0);F.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.3;p.l-=.014;f2.globalAlpha=Math.max(p.l,0);f2.fillStyle=p.c;f2.fillRect(p.x,p.y,6,6)});f2.globalAlpha=1;if(F.length)requestAnimationFrame(fl);else fo=0}
function give(set,key,p,x,y,txt){const d=S.get(set,[]);if(d.includes(key))return 0;d.push(key);S.set(set,d);S.set("pts",S.get("pts",0)+p);ui();burst(x,y,txt||"+"+p);return 1}
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add("in")),{threshold:.1});$$(".r").forEach(e=>io.observe(e));ui();
let pl=1;const T0=performance.now(),lv=document.body.dataset.level,n=lv===undefined?-1:+lv,V=[0,0,0,0],cv=$("#cv");
if(cv){$$(".sl input").forEach((r,i)=>{V[i]=+r.value;r.oninput=()=>{V[i]=+r.value;r.nextElementSibling.textContent=r.value;chk()}});
const st=$("#st");if(S.get("done",[]).includes("L"+n)){st.className="ok";st.textContent="✔ Solved before. Try other values to explore!"}
function chk(){const ok=G[n](...V);st.className=ok?"ok":"";if(!ok){st.textContent=st.dataset.gp;return}const r=cv.getBoundingClientRect();st.textContent=give("done","L"+n,20,r.left+r.width/2,r.top+r.height/2)?"✔ Solved! +20 ⭐":"✔ Solved!"}
$("#eli").onclick=()=>$("#elib").classList.toggle("on");
$("#ra").onclick=()=>{if(!window.speechSynthesis)return;if(speechSynthesis.speaking){speechSynthesis.cancel();return}speechSynthesis.speak(new SpeechSynthesisUtterance($$(".blk p").map(e=>e.textContent).join(". ")))}}
const q=$("#qd");
if(q){const Q=JSON.parse(q.textContent),p=new URLSearchParams(location.search).get("level"),qs=p===null?Q:Q.filter(x=>x.l==p);let i=0,ok=0,k3=0;
const show=()=>{const x=qs[i];if(!x)return end();$("#qn").textContent="Question "+(i+1)+" of "+qs.length;$("#qt").textContent=x.q;$("#qe").textContent="";$("#nx").style.display="none";const o=$("#qo");o.innerHTML="";o.dataset.d="";
x.o.forEach((t,j)=>{const b=document.createElement("button");b.className="opt";b.textContent=t;b.onclick=()=>{if(o.dataset.d)return;o.dataset.d=1;const g=j==x.a,r=b.getBoundingClientRect();b.classList.add(g?"ok":"no");o.children[x.a].classList.add("ok");$("#qe").textContent=(g?"Correct! ":"Not quite. ")+x.e;
if(g){ok++;k3++;const pt=10+(k3>=3?5:0);if(!give("qd",x.q,pt,r.left+r.width/2,r.top,"+"+pt+(k3>=3?" 🔥":"")))burst(r.left+r.width/2,r.top,"✓")}else k3=0;$("#nx").style.display="inline-block"};o.append(b)})};
const end=()=>{const f=ok/qs.length;$("#qz").innerHTML='<div class="blk qn"><b>Result</b><p style="white-space:normal;font-family:inherit;font-size:1.4rem">'+ok+" / "+qs.length+" correct · "+(f>=.9?"🏆 Quantum Master":f>=.6?"🔓 Lock Breaker":"🔑 Keep exploring")+'</p></div><button class="pill" onclick="location.reload()">Try again</button>';if(f>=.6)burst(innerWidth/2+100,innerHeight/3,f>=.9?"🏆":"🔓")};
$("#nx").onclick=()=>{i++;show()};show()}
const gs=$("#gs");if(gs)gs.oninput=()=>$$(".gt2").forEach(e=>e.style.display=e.textContent.toLowerCase().includes(gs.value.toLowerCase())?"":"none");
const w1=$("#w1"),w2=$("#w2");
function fr(now){requestAnimationFrame(fr);const t=(now-T0)/1000;
if(cv&&pl){const c=cv.getContext("2d");c.clearRect(0,0,1200,520);c.save();A[n](c,t,...V);c.restore()}
if(w1){let c=w1.getContext("2d");c.clearRect(0,0,1200,420);const p=(t%12)/12,x=100+p*1000,op=p>.6;cs(c,"2026",100,335,18,"#8b90b3");cs(c,"the future →",1100,335,18,"#8b90b3");c.fillStyle="#333a66";c.fillRect(100,300,1000,6);
for(let i=0;i<6;i++){const f=(t*.5+i/6)%1;c.fillStyle="#2dd4bf";c.fillRect(120+f*330,150+Math.sin(i*2)*30,16,10)}
c.fillStyle=op?"rgba(248,113,113,.3)":"rgba(96,165,250,.25)";c.strokeStyle=op?"#f87171":"#60a5fa";c.lineWidth=4;c.beginPath();c.roundRect(560,110,200,150,16);c.fill();c.stroke();cs(c,op?"🔓":"🔒",660,215,64);
cs(c,"Your encrypted data is copied today",260,110,18,"#2dd4bf");cs(c,op?"A future quantum computer opens the stored copy":"The copy is stored, still unreadable",660,85,22,op?"#f87171":"#60a5fa");
c.beginPath();c.arc(x,303,12,0,7);c.fillStyle="#fbbf24";c.fill();cs(c,"Nobody knows the date. Data that must stay secret for years has to be protected now.",600,395,18,"#cfd2ec")}
if(w2){const c=w2.getContext("2d"),b=+$("#bits").value,Y=k=>360-k*7;c.clearRect(0,0,1200,420);c.strokeStyle="#333a66";c.lineWidth=2;c.beginPath();c.moveTo(80,360);c.lineTo(1150,360);c.moveTo(80,360);c.lineTo(80,60);c.stroke();
c.beginPath();for(let k=8;k<=256;k+=8){const x=80+k*4.1,y=Y(k/2*.30103);k==8?c.moveTo(x,y):c.lineTo(x,y)}c.strokeStyle="#a78bfa";c.lineWidth=3;c.stroke();
c.beginPath();c.arc(80+b*4.1,Y(b/2*.30103),10,0,7);c.fillStyle="#fbbf24";c.fill();cs(c,b+"-bit number → about 10^"+(b/2*.30103).toFixed(0)+" trial divisions",600,30,24);cs(c,"x: size of the number in bits · y: log10 of candidate divisors (naive trial division only)",600,405,16,"#8b90b3")}}
requestAnimationFrame(fr);

const tc=$("#tc");
if(tc){const TH=[["RSA","Broken: Shor’s algorithm is fast, not just faster.",2],["ECC / Diffie-Hellman","Broken by the discrete-log version of Shor.",2],["AES-128","Weakened: Grover roughly halves the key strength. Use longer keys.",1],["AES-256","Holds: only a square-root speed-up, still strong.",0],["Lattice (ML-KEM)","Holds: no known efficient quantum attack (believed, not proven).",0]];
let th=0,t0=-9;const bs=$$("#tb button");bs.forEach((b,i)=>b.onclick=()=>{th=i;t0=(performance.now()-T0)/1000;bs.forEach(x=>x.classList.remove("on"));b.classList.add("on");const v=$("#tv");v.className="note";v.textContent="Firing…";setTimeout(()=>{v.className="note "+(TH[i][2]==0?"ok":"bad");v.textContent=TH[i][0]+": "+TH[i][1]},2300)});
const yr=[...Array(16)].map((_,i)=>Math.sin(i*12.9898+1)*43758.5453%1),yc=$("#yc"),nz=$("#nz");let yd=0;
nz.oninput=()=>nz.nextElementSibling.textContent=nz.value;["#mx","#my","#mz"].forEach(s=>{const e=$(s);e.oninput=()=>e.nextElementSibling.textContent=e.value});
function dT(c,t){const st=TH[th][2],d=t-t0,X=860;c.clearRect(0,0,1200,420);c.fillStyle="#1a1440";c.fillRect(0,340,1200,80);
const f=Math.min(1,Math.max(0,d)/.5);c.fillStyle="#6b5b95";c.fillRect(120,320,150,20);c.save();c.translate(200,320);c.rotate(d<0?-.9:-.9+f*1.5);c.fillStyle="#a78bfa";c.fillRect(-10,-110,20,120);c.beginPath();c.arc(0,-112,20,0,7);c.fill();c.restore();cs(c,"Quantum computer",200,395,16,"#a78bfa");
if(d>=.4&&d<2){const p=(d-.4)/1.6;c.beginPath();c.arc(230+(X-230)*p,230-Math.sin(p*3.14)*130+p*20,14,0,7);c.fillStyle="#fbbf24";c.shadowColor="#fbbf24";c.shadowBlur=20;c.fill();c.shadowBlur=0}
const k=Math.max(0,d-2);for(let r=0;r<8;r++)for(let q=0;q<4;q++){let x=X+q*30,y=340-(r+1)*27,a=1;const h=(r*7+q*13)%10/10;if(st==2||(st==1&&r>=4)){x+=(h-.3)*260*Math.min(1,k*1.2);y+=k*k*200*(h+.3);a=Math.max(0,1-k*.5)}c.globalAlpha=a;c.fillStyle=(r+q)%2?"#4338ca":"#6366f1";c.fillRect(x,y,28,25)}c.globalAlpha=1;
if(st==0&&d>2){c.strokeStyle="rgba(45,212,191,"+(.5+.3*Math.sin(t*5))+")";c.lineWidth=5;c.beginPath();c.roundRect(X-12,340-8*27-10,144,8*27+20,14);c.stroke()}
cs(c,TH[th][0]+" wall",X+60,60,20,"#e8eaf6")}
function dY(c){const n=+nz.value/100,s=yr.map((r,k)=>Math.cos(6.283*4*k/16)+n*3.2*r),M=[];for(let f=0;f<16;f++){let a=0,b=0;s.forEach((v,k)=>{a+=v*Math.cos(6.283*f*k/16);b+=v*Math.sin(6.283*f*k/16)});M.push(Math.hypot(a,b)/16)}
const h=M.slice(1,9),mx=Math.max(...h),i=h.indexOf(mx),rs=h.filter((_,j)=>j!=i),mean=rs.reduce((a,b)=>a+b,0)/rs.length,fd=i==3&&mx>2.5*mean;c.clearRect(0,0,1200,440);
cs(c,"What the quantum lockpick hears (16 samples)",600,24,18,"#8b90b3");s.forEach((v,k)=>{const x=100+k*66,y=115-v*18;if(k){c.strokeStyle="rgba(167,139,250,.35)";c.beginPath();c.moveTo(x-66,115-s[k-1]*18);c.lineTo(x,y);c.stroke()}c.beginPath();c.arc(x,y,7,0,7);c.fillStyle=fd?"#2dd4bf":"#a78bfa";c.fill()});
cs(c,"Its spectrum: bars show which repeat lengths it can hear",600,225,18,"#8b90b3");h.forEach((v,j)=>{const x=170+j*125,H=Math.min(v*300,150);c.fillStyle=j==3&&fd?"#fbbf24":"#a78bfa";c.fillRect(x,395-H,70,H);cs(c,"repeat "+(j+1),x+35,420,15,"#8b90b3")});return fd}
function dM(c){const X=+$("#mx").value,Y=+$("#my").value,Z=+$("#mz").value,k=22,late=X+Y>Z;c.clearRect(0,0,1200,300);c.fillStyle="#2dd4bf";c.fillRect(50,110,X*k,46);c.fillStyle=late&&X+Y>Z?"#a78bfa":"#8b5cf6";c.fillRect(50+X*k,110,Y*k,46);
cs(c,"X = "+X+" y: data must stay secret",50+X*k/2,100,15,"#2dd4bf");cs(c,"Y = "+Y+" y: migrate",50+X*k+Y*k/2,182,15,"#a78bfa");c.strokeStyle="#fbbf24";c.lineWidth=4;c.setLineDash([8,6]);c.beginPath();c.moveTo(50+Z*k,70);c.lineTo(50+Z*k,210);c.stroke();c.setLineDash([]);cs(c,"Z = "+Z+" y: quantum computer arrives (a guess)",Math.min(Math.max(50+Z*k,260),940),55,15,"#fbbf24");
cs(c,late?"X + Y = "+(X+Y)+" > Z = "+Z+": you are already "+(X+Y-Z)+" years late":"X + Y = "+(X+Y)+" ≤ Z = "+Z+": "+(Z-X-Y)+" years of margin",600,262,24,late?"#f87171":"#2dd4bf")}
(function L2(now){requestAnimationFrame(L2);const t=(now-T0)/1000;dT(tc.getContext("2d"),t);const fd=dY(yc.getContext("2d")),yv=$("#yv");yv.className="note "+(fd?"bad":"ok");yv.textContent=fd?"Clear peak found: the lockpick grabs the pattern and the lock OPENS.":"No clean peak: nothing to grab, so the lock HOLDS.";
if(!fd&&!yd&&+nz.value>0){yd=1;const r=yc.getBoundingClientRect();if(give("ext","yard",20,r.left+r.width/2,r.top+r.height/2))$("#ys").textContent="✔ Lock holds! +20 ⭐";else $("#ys").textContent="✔ Lock holds!"}dM($("#mc").getContext("2d"))})(0)}
