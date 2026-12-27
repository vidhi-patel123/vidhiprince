import re
from django.conf import settings
from django.contrib.staticfiles import finders
from django.shortcuts import render, redirect
from django.templatetags.static import static
from .models import SiteSettings, WishSection

SESSION_KEY = "birthday_unlocked"

# ============================================================
#  ADD YOUR PHOTOS HERE
#  1. Copy your image files into:  love/static/love/photos/
#  2. Add one line per photo below:
#         ("love/photos/FILE-NAME.jpg", "caption shown on hover"),
#     The caption can be empty:  ("love/photos/FILE-NAME.jpg", ""),
#  They appear on the page in the same order as this list.
# ============================================================
PHOTOS = [
    ("love/photos/1.jpeg", "Our favourite day❤️"),
    ("love/photos/2.jpeg", "Cutiess🧿"),
    ("love/photos/3.jpeg", "First pic ever👩🏻‍❤️‍👨🏻"),
    ("love/photos/4.jpeg", "Us, always😘"),
    ("love/photos/5.jpeg", "That smile💗"),
    ("love/photos/6.jpeg", "Kuchuupuchuu🥰"),
]


def _photos():
    items = []
    for path, caption in PHOTOS:
        if settings.DEBUG and not finders.find(path):
            print(f"[photos] FILE NOT FOUND: love/static/{path}  (check the name and the folder)")
        items.append({"url": static(path), "caption": caption})
    return items


def _normalize(value):
    """'28/12', '28-12', '28 12', '2812' all become '2812'."""
    return re.sub(r"\D", "", value or "")


def gate(request):
    site = SiteSettings.objects.first()
    unlocked = bool(request.session.get(SESSION_KEY))

    error = False
    if request.method == "POST":
        attempt = _normalize(request.POST.get("password", ""))
        if attempt and attempt == _normalize(settings.SITE_PASSWORD):
            request.session[SESSION_KEY] = True
            return redirect("wish")
        error = True

    return render(request, "love/gate.html", {
        "site": site, "error": error, "unlocked": unlocked,
    })


def wish(request):
    if not request.session.get(SESSION_KEY):
        return redirect("gate")
    return render(request, "love/wish.html", {
        "site": SiteSettings.objects.first(),
        "sections": WishSection.objects.all(),
        "photos": _photos(),
    })


def lock(request):
    request.session.pop(SESSION_KEY, None)
    return redirect("gate")


def memories(request):
    return render(request, "love/memories.html", {
        "site": SiteSettings.objects.first(),
        "photos": _photos(),
    })