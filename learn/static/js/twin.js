(()=>{
const cv=$("#tw"),c=cv.getContext("2d"),SC=54;
const RGB={v:[239,68,68],a:[45,212,191],p:[74,222,128],x:[71,85,105]};
const AT=[0,-5.3],QC=[6.1,3.5];

// [name, lock, status, X(shelf-life), Y(migrate), x, z, h, targetPQC, protocol, shape]
const D=[
  ["Edge TLS Gateway","ECDHE-P256","v",5,2,-2.3,-2.0,1.1,"ML-KEM-768+X25519","TLS 1.3","rack"],
  ["Payment HSM / KMS","RSA-2048","v",10,4,2.3,-2.2,1.35,"ML-KEM-768","PKCS#1 / KMS","vault"],
  ["Core Records DB","ECC-256","v",25,3,-3.7,0.9,1.85,"ML-KEM-768","Secp256r1","cluster"],
  ["Site-to-Site VPN","DH-2048","v",8,3,3.7,0.9,1.05,"ML-KEM-768","IKEv2 IPsec","rack"],
  ["IoT / Wi-Fi RADIUS","ECC-256","v",3,1,-1.8,3.3,0.9,"ML-KEM-768","EAP-TLS","tower"],
  ["CI/CD Code Signer","RSA-2048","v",15,5,2.0,3.2,1.2,"ML-DSA-65","RSA-PSS","rack"],
  ["Archive SAN","AES-256-GCM","a",20,2,-4.9,-3.3,1.25,"AES-256-GCM","Symmetric","cluster"],
  ["PQC Pilot Kiosk","ML-KEM-768","p",6,0,4.9,-3.0,0.95,"ML-KEM-768","Hybrid TLS","rack"]
];

let st,lk,crew,atk,dn,hov=-1,th=35,gb=0;
const Z=()=>+$("#tz").value;
const late=i=>D[i][2]==="v"&&D[i][3]+D[i][4]>Z();
const P=(x,y,z)=>{const a=th*Math.PI/180,X=x*Math.cos(a)-z*Math.sin(a),Q=x*Math.sin(a)+z*Math.cos(a);return[600+X*SC,295+Q*SC*.48-y*SC*.92,Q]};

function tab(){
  $("#crew").textContent=crew;
  const safe=st.filter(s=>s==="a"||s==="p").length;
  $("#tw-rd").textContent=Math.round(safe/D.length*100)+"%";
  $("#twt").innerHTML=D.map((a,i)=>{
    const isL=late(i),isV=st[i]==="v";
    const risk=st[i]==="p"||st[i]==="a"?"NONE":isL?"HIGH (HNDL)":isV?"MEDIUM":"BREACHED";
    const badge={
      v:isL?"🟠 LATE: migrate first":"🔴 Vulnerable (has margin)",
      a:"🟦 Holds (Grover-safe)",
      p:"🟢 Quantum-safe ("+lk[i]+")",
      x:"💥 Key recovered (HNDL exposed)"
    }[st[i]];
    return `<tr style="${hov===i?"background:rgba(167,139,250,.12)":""}">
      <td><b>${a[0]}</b><br><small style="color:var(--mu)">${a[9]}</small></td>
      <td>${lk[i]}</td><td>${a[3]}y</td><td>${a[4]}y</td>
      <td>${a[2]==="v"?(a[3]+a[4])+(isL?" > ":" ≤ ")+Z()+"y":"n/a"}</td>
      <td style="color:${risk.startsWith("HIGH")?"#fbbf24":risk==="BREACHED"?"#f87171":risk==="NONE"?"#2dd4bf":"#cfd2ec"}">${risk}</td>
      <td>${badge}</td></tr>`;
  }).join("");
}

function reset(){
  st=D.map(a=>a[2]);lk=D.map(a=>a[1]);crew=3;atk=-1;gb=0;
  dn=new Array(D.length+1).fill(0);
  const m=$("#twr");m.className="note";
  m.textContent="Click any red asset (especially amber-ringed LATE ones) to deploy a PQC migration crew, then run CRQC Attack.";
  $("#tw-atk").disabled=false;
  tab();
}

function box(x,y0,z,w,d,h,rgb,led){
  const a=th*Math.PI/180,sn=Math.sin(a),co=Math.cos(a),hw=w/2,hd=d/2;
  [[-1,0,0,.62],[1,0,0,.85],[0,0,-1,.52],[0,0,1,.74],[0,1,0,1.08]].forEach(f=>{
    if(!(f[0]*sn+f[2]*co>0||f[1]))return;
    let q;
    if(f[1])q=[[-hw,y0+h,-hd],[hw,y0+h,-hd],[hw,y0+h,hd],[-hw,y0+h,hd]];
    else if(f[0])q=[[f[0]*hw,y0,-hd],[f[0]*hw,y0,hd],[f[0]*hw,y0+h,hd],[f[0]*hw,y0+h,-hd]];
    else q=[[-hw,y0,f[2]*hd],[hw,y0,f[2]*hd],[hw,y0+h,f[2]*hd],[-hw,y0+h,f[2]*hd]];
    c.beginPath();
    q.forEach((p,i)=>{const s=P(x+p[0],p[1],z+p[2]);i?c.lineTo(s[0],s[1]):c.moveTo(s[0],s[1])});
    c.closePath();
    c.fillStyle="rgb("+rgb.map(v=>Math.min(255,v*f[3]|0))+")";
    c.fill();
    c.strokeStyle="rgba(255,255,255,.18)";c.lineWidth=1;c.stroke();
  });
  if(led){
    const L=P(x,y0+h*.72,z+hd+.02);
    c.fillStyle=led;c.beginPath();c.arc(L[0],L[1],2.8,0,7);c.fill();
  }
}

function drawAsset(a,i,t){
  const col=RGB[st[i]],blink=(Math.sin(t*5+i)>0)?"#fff":(st[i]==="p"?"#4ade80":st[i]==="a"?"#2dd4bf":"#fca5a5");
  const s=a[10],x=a[5],z=a[6],h=a[7];
  if(s==="cluster"){
    box(x-.34,0,z,0.58,1.15,h,col,blink);
    box(x+.34,0,z,0.58,1.15,h*.86,col,blink);
  }else if(s==="vault"){
    box(x,0,z,1.35,1.25,h*.78,col,blink);
    box(x,h*.78,z,0.95,0.85,h*.28,[90,105,135]);
  }else if(s==="tower"){
    box(x,0,z,1.0,1.0,h,col,blink);
    const b0=P(x,h,z),b1=P(x,h+.55,z);
    c.strokeStyle="#cbd5e1";c.lineWidth=2;c.beginPath();c.moveTo(b0[0],b0[1]);c.lineTo(b1[0],b1[1]);c.stroke();
    c.fillStyle=st[i]==="p"?"#4ade80":"#f87171";c.beginPath();c.arc(b1[0],b1[1],3.5,0,7);c.fill();
  }else{
    box(x,0,z,1.15,1.15,h,col,blink);
    box(x,h,z,0.9,0.9,0.12,[51,65,85]);
  }
}

function drawQC(t){
  const x=QC[0],z=QC[1];
  box(x,0,z,1.5,1.5,0.35,[55,48,107]);
  box(x,0.35,z,1.1,1.1,0.55,[109,40,217]);
  box(x,0.9,z,0.75,0.75,0.45,[217,179,67]);
  const top=P(x,1.45,z);
  c.fillStyle="rgba(167,139,250,"+(0.45+0.25*Math.sin(t*4))+")";
  c.beginPath();c.arc(top[0],top[1],10,0,7);c.fill();
}

function fin(){
  const n=st.filter(s=>s==="x").length;
  const bl=D.filter((a,i)=>st[i]==="x"&&late(i)).length;
  const e=$("#twr"),q=cv.getBoundingClientRect();
  if(!bl){
    e.className="note ok";
    e.textContent="Quantum-safe where it counts! Every late asset survived Q-Day. "+n+" low-urgency asset(s) were breached, but Mosca’s rule gave them margin for Wave 2.";
    if(give("ext","twin",30,q.left+q.width/2,q.top+q.height/2))e.textContent+=" +30 ⭐";
  }else{
    e.className="note bad";
    e.textContent=bl+" late asset(s) breached! Eve’s previously harvested "+Math.floor(gb)+" GB archive from those systems is now readable. Reset and prioritize amber Mosca rings.";
  }
}

function fr(now){
  requestAnimationFrame(fr);
  const t=(now-T0)/1000;
  th=+$("#yw").value+Math.sin(t*.35)*4;
  c.clearRect(0,0,1200,580);

  // Perspective floor grid
  c.strokeStyle="rgba(148,163,184,.12)";c.lineWidth=1;
  for(let i=-7;i<=7;i++){
    let a=P(i,0,-6),b=P(i,0,6);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();
    a=P(-7,0,i*6/7);b=P(7,0,i*6/7);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();
  }

  // Fiber links & live encrypted packets
  const r0=P(0,.12,0);
  D.forEach((a,i)=>{
    const p=P(a[5],.12,a[6]),f=(t*.42+i*.14)%1;
    c.strokeStyle=st[i]==="x"?"rgba(239,68,68,.35)":st[i]==="p"?"rgba(74,222,128,.45)":"rgba(99,102,241,.45)";
    c.lineWidth=2;c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(r0[0],r0[1]);c.stroke();
    c.fillStyle=st[i]==="x"?"#ef4444":st[i]==="p"?"#4ade80":st[i]==="a"?"#2dd4bf":"#a5b4fc";
    c.beginPath();c.arc(p[0]+(r0[0]-p[0])*f,p[1]+(r0[1]-p[1])*f-3,3.8,0,7);c.fill();
  });

  // Passive fiber tap -> Eve HNDL archive
  const tap=P(0,.12,-2.2),a0=P(AT[0],.12,AT[1]);
  c.strokeStyle="rgba(248,113,113,.6)";c.setLineDash([6,5]);c.lineWidth=2;
  c.beginPath();c.moveTo(r0[0],r0[1]);c.lineTo(tap[0],tap[1]);c.lineTo(a0[0],a0[1]);c.stroke();
  c.setLineDash([]);
  const vulnCount=st.filter(s=>s==="v").length;
  if(atk<0&&vulnCount>0)gb+=vulnCount*0.035;
  $("#tw-gb").textContent=Math.floor(gb)+" GB";
  for(let k=0;k<3;k++){
    const f=(t*.55+k/3)%1;
    c.fillStyle=vulnCount?"#fca5a5":"#475569";
    c.beginPath();c.arc(r0[0]+(a0[0]-r0[0])*f,r0[1]+(a0[1]-r0[1])*f-3,3.5,0,7);c.fill();
  }

  // Depth-sorted 3D items
  const it=[
    {z:P(0,0,0)[2],f:()=>{box(0,0,0,1.25,1.25,0.48,[79,70,229],"#2dd4bf");box(0,0.48,0,0.8,0.8,0.12,[30,41,59])}},
    {z:P(AT[0],0,AT[1])[2],f:()=>{box(AT[0]-.4,0,AT[1],0.85,1.1,1.05,[51,65,85],"#f87171");box(AT[0]+.45,0,AT[1],0.85,1.1,0.9,[71,85,105],"#f87171")}},
    {z:P(QC[0],0,QC[1])[2],f:()=>drawQC(t)}
  ];
  D.forEach((a,i)=>it.push({z:P(a[5],0,a[6])[2],f:()=>drawAsset(a,i,t)}));
  it.sort((p,q)=>p.z-q.z).forEach(o=>o.f());

  // Rings & Labels
  D.forEach((a,i)=>{
    const T=P(a[5],a[7],a[6]),b=P(a[5],0,a[6]);
    if(hov===i&&atk<0){
      c.beginPath();c.ellipse(b[0],b[1],64,32,0,0,7);
      c.strokeStyle="rgba(255,255,255,.55)";c.lineWidth=2;c.stroke();
    }
    if(atk<0&&late(i)&&st[i]==="v"){
      c.beginPath();c.ellipse(b[0],b[1],58+4*Math.sin(t*6),28,0,0,7);
      c.strokeStyle="rgba(251,191,36,.95)";c.lineWidth=3;c.stroke();
    }
    cs(c,a[0],T[0],T[1]-28,14,"#f1f5f9");
    cs(c,lk[i]+(st[i]==="x"?" 🔓":""),T[0],T[1]-11,12,st[i]==="x"?"#f87171":st[i]==="p"?"#4ade80":"#94a3b8");
  });

  const tA=P(AT[0],1.1,AT[1]),tQ=P(QC[0],1.45,QC[1]);
  cs(c,"Eve HNDL Vault ("+Math.floor(gb)+" GB)",tA[0],tA[1]-14,14,"#fca5a5");
  cs(c,"CRQC (Shor + QFT)",tQ[0],tQ[1]-16,14,"#c4b5fd");
  cs(c,"Core Switch & Tap",r0[0],r0[1]+28,13,"#a5b4fc");

  // CRQC Attack sequence
  if(atk>=0){
    const ta=t-atk,q=P(QC[0],1.45,QC[1]);
    D.forEach((a,i)=>{
      const s0=i*0.75,T=P(a[5],a[7],a[6]);
      if(ta>=s0&&ta<s0+0.55){
        c.strokeStyle="rgba(196,181,253,.95)";c.lineWidth=3.5;c.shadowColor="#a78bfa";c.shadowBlur=18;
        c.beginPath();c.moveTo(q[0],q[1]);
        for(let k=1;k<=8;k++)c.lineTo(q[0]+(T[0]-q[0])*k/8+(k<8?Math.sin(t*42+k)*7:0),q[1]+(T[1]-q[1])*k/8+(k<8?Math.cos(t*39+k)*7:0));
        c.stroke();c.shadowBlur=0;
      }
      if(ta>=s0+0.55&&!dn[i]){
        dn[i]=1;
        if(st[i]==="v"){
          st[i]="x";
          const r=cv.getBoundingClientRect();
          burst(r.left+T[0]/1200*r.width,r.top+T[1]/580*r.height,"💥");
        }
        tab();
      }
      if(ta>=s0+0.55&&(st[i]==="a"||st[i]==="p")){
        const b=P(a[5],a[7]/2,a[6]);
        c.strokeStyle="rgba(74,222,128,"+(.45+.3*Math.sin(t*6))+")";
        c.lineWidth=3.5;c.beginPath();c.ellipse(b[0],b[1],56,46,0,0,7);c.stroke();
      }
    });
    if(ta>D.length*0.75+0.4&&!dn[D.length]){dn[D.length]=1;fin()}
  }

  // Canvas HUD
  c.fillStyle="rgba(10,6,28,.75)";c.strokeStyle="rgba(255,255,255,.14)";c.lineWidth=1;
  c.beginPath();c.roundRect(14,14,250,74,10);c.fill();c.stroke();
  cs(c,"DIGITAL TWIN TELEMETRY",26,34,11,"#2dd4bf","left");
  cs(c,"Late (Mosca): "+D.filter((_,i)=>late(i)&&st[i]==="v").length+"   Safe: "+st.filter(s=>s==="a"||s==="p").length+"/"+D.length,26,56,13,"#e8eaf6","left");
  cs(c,"Q-Day Horizon Z = "+Z()+" yrs",26,75,12,"#fbbf24","left");
}

function pick(e){
  const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)*1200/r.width,y=(e.clientY-r.top)*580/r.height;
  let b=-1,bd=68;
  D.forEach((a,i)=>{const p=P(a[5],a[7]/2,a[6]),d=Math.hypot(p[0]-x,p[1]-y);if(d<bd){bd=d;b=i}});
  return b;
}

cv.onmousemove=e=>{const nh=atk>=0?-1:pick(e);if(nh!==hov){hov=nh;tab()}};
cv.onmouseleave=()=>{if(hov!==-1){hov=-1;tab()}};
cv.onclick=e=>{
  if(atk>=0)return;
  const b=pick(e),m=$("#twr");
  if(b<0)return;
  if(st[b]!=="v"){m.textContent=D[b][0]+" is already quantum-safe ("+lk[b]+").";return}
  if(!crew){m.textContent="No migration crews left. Reset to try a different priority plan.";return}
  st[b]="p";lk[b]=D[b][8];crew--;m.className="note ok";
  m.textContent=D[b][0]+" migrated to "+lk[b]+".";
  if(late(b))give("ext","tw"+b,5,e.clientX,e.clientY);
  tab();
};

$("#tz").oninput=()=>{$("#tz").nextElementSibling.textContent=$("#tz").value;tab()};
$("#yw").oninput=()=>{$("#yw").nextElementSibling.textContent=$("#yw").value};
$("#tw-atk").onclick=()=>{if(atk>=0)return;atk=(performance.now()-T0)/1000;$("#tw-atk").disabled=true;const m=$("#twr");m.className="note";m.textContent="Simulating CRQC Shor attack against all campus assets…"};
$("#tw-rst").onclick=reset;
reset();requestAnimationFrame(fr);
})();
