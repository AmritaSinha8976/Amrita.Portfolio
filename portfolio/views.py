from django.shortcuts import render
from .data import PROFILE

def index(request):
    return render(request, "portfolio/index.html", PROFILE)
