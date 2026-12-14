import json,os,time,urllib.request,urllib.error
from django.http import JsonResponse
from .levels import LEVELS

HITS={}
SYS=("You are the friendly guide of the website 'Break the Lock, Build the Lock', which teaches post-quantum cryptography (PQC) to complete beginners. "
"Answer in simple words with an everyday analogy first, then the quantum or maths idea. Keep answers under 150 words unless asked for more. "
"Stay on quantum computing, cryptography and this site (levels 0 to 8, quiz, Threat-Yardstick-Clock page, Quantum-Safe Twin, glossary). "
"Be honest: lattice security is believed hard, not proven, and nothing is broken by quantum computers today. If unsure, say so. Politely decline unrelated requests. ")

def ask(request):
    if request.method!="POST": return JsonResponse({"error":"POST only"},status=405)
    ip=request.META.get("REMOTE_ADDR","?");now=time.time();h=[t for t in HITS.get(ip,[]) if now-t<60]
    if len(h)>=15: return JsonResponse({"error":"Too many questions this minute. Please wait a little."},status=429)
    HITS[ip]=h+[now]
    key=(os.environ.get("GEMINI_API_KEY") or "").strip().strip('"').strip("'")
    if not key: return JsonResponse({"error":"The assistant is not set up yet. Set GEMINI_API_KEY in .env (or your environment)."},status=503)
    try: d=json.loads(request.body)
    except ValueError: return JsonResponse({"error":"Bad request."},status=400)
    msg=str(d.get("message",""))[:600].strip()
    if not msg: return JsonResponse({"error":"Empty question."},status=400)
    hist=[{"role":"user" if m.get("role")=="user" else "model","parts":[{"text":str(m.get("text",""))[:800]}]} for m in (d.get("history") or [])[-6:] if isinstance(m,dict)]
    ctx=""
    try:
        i=int(d.get("level"));l=LEVELS[i]
        ctx="The learner is on Level %d (%s). Analogy: %s Explanation: %s"%(i,l["t"],l["ana"],l["q"])
    except (TypeError,ValueError,IndexError): pass
    body={"system_instruction":{"parts":[{"text":SYS+ctx}]},"contents":hist+[{"role":"user","parts":[{"text":msg}]}],"generationConfig":{"maxOutputTokens":1024,"temperature":0.5}}
    primary=(os.environ.get("GEMINI_MODEL") or "gemini-4-hydrogen").strip()
    models=[primary]+([m for m in ("gemini-3.5-flash-lite","gemini-3.1-flash-lite") if m!=primary])
    j=None;last_err=None;last_code=502
    for idx,model in enumerate(models):
        url="https://generativelanguage.googleapis.com/v1beta/models/%s:generateContent"%model
        for attempt in range(2):
            req=urllib.request.Request(url,json.dumps(body).encode(),{"Content-Type":"application/json","x-goog-api-key":key})
            try:
                with urllib.request.urlopen(req,timeout=25) as r: j=json.load(r)
                break
            except urllib.error.HTTPError as e:
                detail=""
                try:
                    err=json.loads(e.read().decode("utf-8","ignore"))
                    detail=err.get("error",{}).get("message","")
                except Exception: pass
                last_err="Gemini error (%s): %s"%(e.code,detail or "Check GEMINI_API_KEY and GEMINI_MODEL.")
                if e.code in (429,500,502,503,504):
                    time.sleep(0.6)
                    continue
                return JsonResponse({"error":last_err},status=502)
            except Exception as ex:
                last_err="Could not reach Gemini (%s). Check your internet connection."%type(ex).__name__
                time.sleep(0.4)
        if j is not None: break
    if j is None:
        return JsonResponse({"error":last_err or "Gemini is temporarily busy. Please try again."},status=last_code)
    try: t="".join(p.get("text","") for p in j["candidates"][0]["content"]["parts"]).strip()
    except (KeyError,IndexError,TypeError): t=""
    return JsonResponse({"reply":t or "I couldn't answer that one. Try rephrasing it."})
