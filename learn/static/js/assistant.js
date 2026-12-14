(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],fab=$("#aib"),box=$("#aix"),log=$("#ail"),inp=$("#aii"),H=[];
if(!fab||!box||!log||!inp)return;
fab.onclick=()=>box.classList.toggle("on");
const add=(w,t)=>{const d=document.createElement("div");d.className="m "+w;d.textContent=t;log.append(d);log.scrollTop=log.scrollHeight;return d};
async function send(t){t=t.trim();if(!t)return;add("u",t);inp.value="";const w=add("a","Thinking…");
try{const r=await fetch("/api/ask/",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:t,history:H.slice(-6),level:document.body.dataset.level})}),j=await r.json(),a=j.reply||j.error||"Something went wrong.";w.textContent=a;if(j.reply)H.push({role:"user",text:t},{role:"model",text:a})}catch(e){w.textContent="Could not reach the server."}log.scrollTop=log.scrollHeight}
$("#aif").onsubmit=e=>{e.preventDefault();send(inp.value)};$$(".aic").forEach(b=>b.onclick=()=>send(b.textContent));
add("a","Hi! I’m your quantum guide, powered by Gemini. Ask me anything about this site or the topic. I can make mistakes, so double-check key facts.")})();
