from django.contrib import admin
from .models import FoodOrder

@admin.register(FoodOrder)
class FoodOrderAdmin(admin.ModelAdmin):
    list_display = ("id", "customer_name", "food_item", "quantity", "price", "order_status")
    search_fields = ("customer_name", "food_item")
    list_filter = ("order_status",)
