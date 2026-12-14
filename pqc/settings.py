import os
from pathlib import Path
BASE_DIR=Path(__file__).resolve().parent.parent
_env=BASE_DIR/".env"
if _env.exists():
    for _ln in _env.read_text(encoding="utf-8").splitlines():
        _ln=_ln.strip()
        if not _ln or _ln.startswith("#") or "=" not in _ln: continue
        _k,_v=_ln.split("=",1)
        _k,_v=_k.strip(),_v.strip().strip('"').strip("'")
        if _k and _v and not os.environ.get(_k): os.environ[_k]=_v
SECRET_KEY=os.environ.get("SECRET_KEY","dev-only-change-me")
DEBUG=os.environ.get("DEBUG","1")=="1"
ALLOWED_HOSTS=os.environ.get("ALLOWED_HOSTS","localhost,127.0.0.1").split(",")
INSTALLED_APPS=["django.contrib.staticfiles","learn"]
MIDDLEWARE=[
    "django.middleware.security.SecurityMiddleware",
    "whitenoise.middleware.WhiteNoiseMiddleware",
    "django.middleware.common.CommonMiddleware",
]
ROOT_URLCONF="pqc.urls"
TEMPLATES=[{"BACKEND":"django.template.backends.django.DjangoTemplates","APP_DIRS":True,"OPTIONS":{"context_processors":["django.template.context_processors.request","learn.ctx.nav"]}}]
WSGI_APPLICATION="pqc.wsgi.application"
DATABASES={}
STATIC_URL="static/"
STATIC_ROOT=BASE_DIR/"staticfiles"
DEFAULT_AUTO_FIELD="django.db.models.BigAutoField"
