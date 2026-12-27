from django.contrib import admin
from django.utils.html import format_html
from .models import SiteSettings, WishSection


@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    fieldsets = (
        ("Names", {"fields": ("your_name", "partner_name")}),
        ("Password page", {"fields": ("gate_title", "gate_hint")}),
        ("Wish page - top", {"fields": ("wish_eyebrow", "wish_title", "cover_image", "wish_intro")}),
        ("Wish page - bottom", {"fields": ("closing_message",)}),
        ("Music (optional)", {"fields": ("song_title", "song")}),
    )

    def has_add_permission(self, request):
        return not SiteSettings.objects.exists()

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(WishSection)
class WishSectionAdmin(admin.ModelAdmin):
    list_display = ("preview", "heading", "short_text", "order")
    list_editable = ("order",)
    ordering = ("order", "id")

    @admin.display(description="Photo")
    def preview(self, obj):
        if obj.image:
            return format_html('<img src="{}" style="height:48px;border-radius:4px">', obj.image.url)
        return "-"

    @admin.display(description="Text")
    def short_text(self, obj):
        return obj.text[:70]
