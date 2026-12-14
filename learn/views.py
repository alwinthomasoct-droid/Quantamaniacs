from django.http import Http404
from django.shortcuts import render
from .levels import LEVELS
from .quiz import QUIZ
from .glossary import GLOSSARY

def cover(r): return render(r,"cover.html")
def levels(r): return render(r,"levels.html")
def quiz(r): return render(r,"quiz.html",{"quiz":QUIZ})
def mindmap(r): return render(r,"mindmap.html")
def twin(r): return render(r,"twin.html")
def tyc(r): return render(r,"tyc.html")
def why(r): return render(r,"why.html")
def glossary(r): return render(r,"glossary.html",{"terms":GLOSSARY})

def level(r,n):
    if not 0<=n<len(LEVELS): raise Http404
    return render(r,"level.html",{"l":LEVELS[n],"n":n,"prev":n-1 if n>0 else None,"next":n+1 if n<len(LEVELS)-1 else None})
