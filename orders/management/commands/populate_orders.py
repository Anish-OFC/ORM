from django.core.management.base import BaseCommand
from orders.models import FoodOrder

class Command(BaseCommand):
    help = "Add ten sample food orders"

    def handle(self, *args, **options):
        records = [
            ("Arun", "Veg Burger", 2, "180.00", "Chennai", "Delivered"),
            ("Priya", "Margherita Pizza", 1, "299.00", "Tambaram", "Preparing"),
            ("Rahul", "Chicken Biryani", 2, "360.00", "Velachery", "Delivered"),
            ("Divya", "Masala Dosa", 3, "210.00", "Adyar", "Pending"),
            ("Karthik", "Paneer Wrap", 1, "150.00", "Guindy", "Preparing"),
            ("Meena", "Veg Fried Rice", 2, "240.00", "Porur", "Delivered"),
            ("Sanjay", "Chicken Sandwich", 1, "175.00", "Anna Nagar", "Pending"),
            ("Kavya", "French Fries", 2, "120.00", "Mylapore", "Delivered"),
            ("Vijay", "Pasta Alfredo", 1, "260.00", "Chromepet", "Preparing"),
            ("Anu", "Chocolate Brownie", 2, "160.00", "OMR", "Pending"),
        ]
        for customer, food, quantity, price, address, status in records:
            FoodOrder.objects.get_or_create(
                customer_name=customer, food_item=food,
                defaults={"quantity": quantity, "price": price,
                          "delivery_address": address, "order_status": status},
            )
        self.stdout.write(self.style.SUCCESS("10 sample food orders are ready."))
