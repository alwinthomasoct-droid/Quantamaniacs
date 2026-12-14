from django.urls import path
from . import views,ai
urlpatterns=[path("",views.cover,name="cover"),path("levels/",views.levels,name="levels"),path("level/<int:n>/",views.level,name="level"),
path("quiz/",views.quiz,name="quiz"),path("api/ask/",ai.ask),path("mindmap/",views.mindmap,name="mindmap"),path("twin/",views.twin,name="twin"),path("tyc/",views.tyc,name="tyc"),path("why/",views.why,name="why"),path("glossary/",views.glossary,name="glossary")]
