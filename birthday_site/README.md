# Birthday Website 💌 (password page + long wish)

**Page 1** – an arched, dark "doorway" with a password box.
Password: **28/12** (28-12, 28.12, 28 12 and 2812 also work).

**Page 2** – a long, scrolling birthday wish. You write the chapters and
add the pictures yourself from the Django admin.

## Run it

```bash
python3 -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

- Site:  http://127.0.0.1:8000/
- Admin: http://127.0.0.1:8000/admin/

## Add your wish and pictures

In `/admin/`:

1. **Site Settings** (create it once): your name, her name, password-page
   title/hint, wish-page heading, optional round cover photo, closing message,
   optional mp3.
2. **Wish sections** – add one per chapter: heading (optional), your text
   (blank line = new paragraph), a picture (optional) and a caption.
   Use the **order** number to arrange them. Add as many as you want.

Chapters with a picture show it in an arch frame beside the text and
alternate left/right. Chapters without a picture are centered text.

## Change the password

In `birthday_site/settings.py`:

```python
SITE_PASSWORD = "28/12"
```

## Change colors / fonts

Top of `love/static/love/css/style.css` (`--ink`, `--rose`, `--gold`, ...).

## Before sharing publicly

Set `DEBUG = False`, add your domain to `ALLOWED_HOSTS`, use a fresh
`SECRET_KEY`. The password only guards the page itself; uploaded image URLs
are not secret, so this is for a surprise, not for confidential content.
