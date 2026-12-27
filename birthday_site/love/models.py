from django.db import models


class SiteSettings(models.Model):
    """One row only - edit it in the admin."""

    your_name = models.CharField(max_length=100, default="Me")
    partner_name = models.CharField(max_length=100, default="My Love")

    gate_title = models.CharField(
        max_length=120, default="Something special is waiting for you",
        help_text="Headline on the password page."
    )
    gate_hint = models.CharField(
        max_length=160, default="Hint: the day you were born (DD/MM)",
        help_text="Small hint shown under the password box."
    )

    wish_eyebrow = models.CharField(max_length=80, default="Happy Birthday")
    wish_title = models.CharField(
        max_length=160, default="To the love of my life",
        help_text="Big heading at the top of the wish page."
    )
    cover_image = models.ImageField(
        upload_to="cover/", blank=True, null=True,
        help_text="Optional round photo shown at the very top of the wish page."
    )
    wish_intro = models.TextField(
        blank=True, help_text="Short opening lines before the story starts."
    )

    closing_message = models.TextField(
        default="Happy Birthday, my love. Here's to forever.",
        help_text="Final message at the bottom."
    )

    song_title = models.CharField(max_length=150, blank=True)
    song = models.FileField(
        upload_to="audio/", blank=True, null=True,
        help_text="Optional mp3 - adds a small play button on the wish page."
    )

    class Meta:
        verbose_name = "Site Settings"
        verbose_name_plural = "Site Settings"

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Site settings for {self.partner_name}"


class WishSection(models.Model):
    """One chapter of the long birthday wish: text + (optional) picture.
    Add as many as you like - they appear in 'order'."""

    heading = models.CharField(max_length=150, blank=True, help_text="Optional small heading.")
    text = models.TextField(help_text="Your words for this part. Blank lines make new paragraphs.")
    image = models.ImageField(upload_to="wish/", blank=True, null=True)
    caption = models.CharField(max_length=200, blank=True)
    order = models.PositiveIntegerField(default=0, help_text="Lower numbers appear first.")

    class Meta:
        ordering = ["order", "id"]

    def __str__(self):
        return self.heading or self.text[:50]
