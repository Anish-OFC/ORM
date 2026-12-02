# EX.No: 02 DEVELOP A DJANGO ORM FOOD DELIVERY APPLICATION

## Date
02-12-2026

## AIM

To develop a Django application for an online food delivery platform using Django Object Relational Mapping (ORM) and manage food order records through the Django Admin interface.

## ALGORITHM

1. Create a Django project and an application named `orders`.
2. Add the `orders` application to `INSTALLED_APPS`.
3. Define the `FoodOrder` model with customer name, food item, quantity, price, delivery address and order status fields.
4. Use Django's automatically generated primary key for each food order.
5. Register the `FoodOrder` model in the Django Admin interface.
6. Create and apply migrations to generate the database table.
7. Create a management command to insert ten sample food orders.
8. Run the Django development server.
9. Open the Django Admin page and sign in.
10. View and verify the ten food order records.

## PROGRAM

The application is developed using Python, Django ORM and SQLite.

**Database table:** `orders_foodorder`

**Model fields:**

| Field | Type |
|---|---|
| id | BigAutoField (Primary Key) |
| customer_name | CharField |
| food_item | CharField |
| quantity | PositiveIntegerField |
| price | DecimalField |
| delivery_address | TextField |
| order_status | CharField |

**Project files:**
- [FoodOrder model](./orders/models.py)
- [Django Admin configuration](./orders/admin.py)
- [Command to populate ten orders](./orders/management/commands/populate_orders.py)
- [Django project settings](./fooddelivery/settings.py)

**Run the application (Windows):**

```powershell
python -m venv .venv
.venv\\Scripts\\activate
pip install Django==5.2.8
python manage.py makemigrations
python manage.py migrate
python manage.py populate_orders
python manage.py createsuperuser
python manage.py runserver
```

Open http://127.0.0.1:8000/admin/ and sign in to view the orders.

## OUTPUT

The Django Admin page displays ten food order records with customer names, food items, quantities, prices, delivery addresses and order statuses.

![Django Admin output showing ten food orders](./Screenshot%202026-12-02%20210109.png)

## RESULT

The Django ORM food delivery application was successfully developed. The `orders_foodorder` table was created in SQLite and populated with ten sample food orders, which were displayed in the Django Admin interface.


## Ex 03 – Student CRUD using Django

See the [Ex 03 Student CRUD application](./Ex03-CRUD/README.md).
