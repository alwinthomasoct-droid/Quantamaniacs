(()=>{
const DATA={
  id:"root",t:"Post Quantum Cryptography",lvl:0,open:false,
  c:[
    {id:"b1",t:"1 Locks and keys",lvl:1,open:false,c:[
      {t:"Meaning: Public padlock and private key",lvl:2},
      {t:"Analogy: Mixing paint or secret garden",lvl:2},
      {t:"Key number: RSA-2048 or ECC-256",lvl:2}
    ]},
    {id:"b2",t:"2 Numbers and clock",lvl:1,open:false,c:[
      {t:"Meaning: Modulo arithmetic and GCD",lvl:2},
      {t:"Analogy: Clock wrapping around 12 or 17",lvl:2},
      {t:"Key number: Modulo size q: 17 or 97",lvl:2}
    ]},
    {id:"b3",t:"3 Period",lvl:1,open:false,c:[
      {t:"Meaning: Repeating pattern in powers mod N",lvl:2},
      {t:"Analogy: Drumbeat repeating over time",lvl:2},
      {t:"Key number: Period r: 4 or 6",lvl:2}
    ]},
    {id:"b4",t:"4 RSA",lvl:1,open:false,c:[
      {t:"Meaning: Factoring large primes is hard",lvl:2},
      {t:"Analogy: Multiplying paint vs un-mixing",lvl:2},
      {t:"Key number: Toy primes 3 and 11",lvl:2}
    ]},
    {id:"b5",t:"5 Waves and Fourier",lvl:1,open:false,c:[
      {t:"Meaning: Quantum Fourier Transform finds frequencies",lvl:2},
      {t:"Analogy: Music app turning sound to frequencies",lvl:2},
      {t:"Key number: Spacing, peaks, QFT",lvl:2}
    ]},
    {id:"b6",t:"6 Qubits",lvl:1,open:false,c:[
      {t:"Meaning: Superposition, entanglement, interference",lvl:2},
      {t:"Analogy: Wave carrying both on and off",lvl:2},
      {t:"Key number: Amplitude squared: |a|² + |b|² = 1",lvl:2}
    ]},
    {id:"b7",t:"7 Shor (Pick, Period, Peaks, Primes)",lvl:1,open:false,c:[
      {t:"Meaning: Quantum algorithm breaking RSA and ECC",lvl:2},
      {t:"Analogy: Catapult destroying castle walls",lvl:2},
      {t:"Key number: N = 15 = 3 × 5",lvl:2}
    ]},
    {id:"b8",t:"8 Lattices",lvl:1,open:false,c:[
      {t:"Meaning: Shortest Vector Problem in dimensions",lvl:2},
      {t:"Analogy: Endless orchard of trees in grid",lvl:2},
      {t:"Key number: Dimension β: 400",lvl:2}
    ]},
    {id:"b9",t:"9 LWE noise",lvl:1,open:false,c:[
      {t:"Meaning: Learning With Errors hides secrets",lvl:2},
      {t:"Analogy: Smudged recipe book arithmetic",lvl:2},
      {t:"Key number: Toy modulus q: 97",lvl:2}
    ]},
    {id:"b10",t:"10 Real world (NIST)",lvl:1,open:false,c:[
      {t:"Meaning: Threat, Yardstick, Clock migration",lvl:2},
      {t:"Analogy: Harvest now, decrypt later deadline",lvl:2},
      {t:"Key number: NIST standards year: 2024",lvl:2}
    ]}
  ]
};

const wrap=document.getElementById("mm-wrap"),svg=document.getElementById("mm-svg"),
      vp=document.getElementById("mm-vp"),gE=document.getElementById("mm-edges"),
      gN=document.getElementById("mm-nodes"),cnt=document.getElementById("mm-cnt"),
      zp=document.getElementById("mm-zp");
if(!wrap||!svg)return;

const NS="http://www.w3.org/2000/svg";
const mc=document.createElement("canvas").getContext("2d");
const tw=(s,sz)=>{mc.font=`500 ${sz}px Inter,system-ui,sans-serif`;return Math.ceil(mc.measureText(s).width)};
const H=34,VGAP=14,BGAP=22,COL=[0,290,590];

function prep(n){
  const fs=n.lvl===0?14:13;
  n.w=tw(n.t,fs)+(n.c?36:24);
  if(n.c)n.c.forEach(prep);
}
prep(DATA);

function layout(){
  let y=0;
  function place(n,col){
    n.x=col;
    if(!n.c||!n.open){
      n.y=y;
      y+=H+VGAP;
      return n.y;
    }
    const ys=n.c.map((ch,i)=>{
      const cy=place(ch,n.x+n.w+95);
      if(n.lvl===0&&i<n.c.length-1&&ch.open)y+=BGAP;
      return cy;
    });
    n.y=(ys[0]+ys[ys.length-1])/2;
    return n.y;
  }
  place(DATA,0);
}

let tx=0,ty=0,sc=1,drag=false,dx=0,dy=0,moved=false;
const apply=()=>{vp.setAttribute("transform",`translate(${tx.toFixed(1)},${ty.toFixed(1)}) scale(${sc.toFixed(3)})`);zp.textContent=Math.round(sc*100)+"%"};

function bounds(){
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,n=0;
  (function walk(nd){
    n++;
    x0=Math.min(x0,nd.x);y0=Math.min(y0,nd.y);
    x1=Math.max(x1,nd.x+nd.w+20);y1=Math.max(y1,nd.y+H);
    if(nd.c&&nd.open)nd.c.forEach(walk);
  })(DATA);
  return{x0,y0,w:x1-x0,h:y1-y0,n};
}

function fit(){
  const r=wrap.getBoundingClientRect(),b=bounds(),pad=44;
  sc=Math.min((r.width-pad*2)/Math.max(b.w,1),(r.height-pad*2)/Math.max(b.h,1),1.25);
  sc=Math.max(0.28,sc);
  tx=r.width/2-(b.x0+b.w/2)*sc;
  ty=r.height/2-(b.y0+b.h/2)*sc;
  apply();
}

const STYLES=[
  {fill:"#2c344e",stroke:"#818cf8",edge:"#818cf8",tx:"#f8fafc"},
  {fill:"#333d54",stroke:"#6366f1",edge:"#6366f1",tx:"#e8eaf6"},
  {fill:"#203a3b",stroke:"#2dd4bf",edge:"#2dd4bf",tx:"#d1fae5"}
];

function el(tag,attrs){
  const e=document.createElementNS(NS,tag);
  for(const k in attrs)e.setAttribute(k,attrs[k]);
  return e;
}

function render(doFit){
  layout();
  gE.innerHTML="";gN.innerHTML="";
  let count=0;

  function drawEdges(n){
    if(!n.c||!n.open)return;
    const x1=n.x+n.w+14,y1=n.y+H/2;
    n.c.forEach(ch=>{
      const x2=ch.x,y2=ch.y+H/2,mx=(x1+x2)/2;
      const st=STYLES[ch.lvl];
      const p=el("path",{
        d:`M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`,
        fill:"none",stroke:st.edge,"stroke-opacity":"0.55","stroke-width":"1.8"
      });
      gE.appendChild(p);
      drawEdges(ch);
    });
  }

  function drawNodes(n){
    count++;
    const st=STYLES[n.lvl],g=el("g",{transform:`translate(${n.x},${n.y})`,style:n.c?"cursor:pointer":"cursor:default"});
    const rect=el("rect",{width:n.w,height:H,rx:8,ry:8,fill:st.fill,stroke:st.stroke,"stroke-width":n.lvl===0?"1.6":"1.1"});
    const txt=el("text",{x:14,y:H/2+4.5,fill:st.tx,"font-size":n.lvl===0?"14":"13","font-weight":"500","font-family":"Inter,system-ui,sans-serif"});
    txt.textContent=n.t;
    g.append(rect,txt);

    if(n.c){
      const cx=n.w+14,cy=H/2;
      const ln=el("line",{x1:n.w,y1:cy,x2:cx-8,y2:cy,stroke:st.stroke,"stroke-width":"1.4"});
      const c=el("circle",{cx,cy,r:8,fill:"#161b2e",stroke:st.stroke,"stroke-width":"1.4"});
      const s=el("text",{x:cx,y:cy+4,fill:"#e8eaf6","font-size":"13","font-weight":"600","text-anchor":"middle"});
      s.textContent=n.open?"−":"+";
      g.append(ln,c,s);
      g.addEventListener("click",e=>{
        e.stopPropagation();
        if(moved)return;
        n.open=!n.open;
        if(!n.open&&n.lvl===0)n.c.forEach(ch=>ch.open=false);
        render(n.lvl===0);
      });
    }
    gN.appendChild(g);
    if(n.c&&n.open)n.c.forEach(drawNodes);
  }

  drawEdges(DATA);
  drawNodes(DATA);
  cnt.textContent=count+(count===1?" visible node":" visible nodes");
  if(doFit)fit();
}

wrap.addEventListener("pointerdown",e=>{
  if(e.button!==0)return;
  drag=true;moved=false;dx=e.clientX-tx;dy=e.clientY-ty;
  wrap.style.cursor="grabbing";
});
window.addEventListener("pointermove",e=>{
  if(!drag)return;
  const nx=e.clientX-dx,ny=e.clientY-dy;
  if(Math.hypot(nx-tx,ny-ty)>3)moved=true;
  tx=nx;ty=ny;apply();
});
window.addEventListener("pointerup",()=>{drag=false;wrap.style.cursor="grab";setTimeout(()=>moved=false,30)});

wrap.addEventListener("wheel",e=>{
  e.preventDefault();
  const r=wrap.getBoundingClientRect(),mx=e.clientX-r.left,my=e.clientY-r.top;
  const k=e.deltaY<0?1.12:1/1.12,ns=Math.min(2.2,Math.max(0.25,sc*k));
  tx=mx-(mx-tx)*(ns/sc);ty=my-(my-ty)*(ns/sc);sc=ns;apply();
},{passive:false});

document.getElementById("mm-exp").onclick=()=>{DATA.open=true;DATA.c.forEach(ch=>ch.open=true);render(true)};
document.getElementById("mm-col").onclick=()=>{DATA.open=false;DATA.c.forEach(ch=>ch.open=false);render(true)};
document.getElementById("mm-fit").onclick=fit;
document.getElementById("mm-zm").onclick=()=>{const r=wrap.getBoundingClientRect(),mx=r.width/2,my=r.height/2,ns=Math.max(0.25,sc/1.2);tx=mx-(mx-tx)*(ns/sc);ty=my-(my-ty)*(ns/sc);sc=ns;apply()};
document.getElementById("mm-zp2").onclick=()=>{const r=wrap.getBoundingClientRect(),mx=r.width/2,my=r.height/2,ns=Math.min(2.2,sc*1.2);tx=mx-(mx-tx)*(ns/sc);ty=my-(my-ty)*(ns/sc);sc=ns;apply()};
window.addEventListener("resize",fit);

render(true);
})();
