from django.urls import path
from . import views

urlpatterns = [
    path("", views.gate, name="gate"),
    path("wish/", views.wish, name="wish"),
    path("lock/", views.lock, name="lock"),
    path("memories/", views.memories, name="memories"),
]
