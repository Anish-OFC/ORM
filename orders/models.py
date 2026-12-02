from django.db import models

class FoodOrder(models.Model):
    customer_name = models.CharField(max_length=100)
    food_item = models.CharField(max_length=100)
    quantity = models.PositiveIntegerField(default=1)
    price = models.DecimalField(max_digits=8, decimal_places=2)
    delivery_address = models.TextField()
    order_status = models.CharField(max_length=30, default="Pending")

    def __str__(self):
        return f"{self.customer_name} - {self.food_item}"
