# Ex 02 - Django ORM Food Delivery Application

## Aim
Develop a Django application to manage an online food delivery platform using Object Relational Mapping (ORM).

## Database design
Table: `orders_foodorder`

| Field | Type | Description |
|---|---|---|
| id | BigAutoField | Primary key |
| customer_name | CharField | Customer name |
| food_item | CharField | Food item |
| quantity | PositiveIntegerField | Quantity |
| price | DecimalField | Price |
| delivery_address | TextField | Delivery address |
| order_status | CharField | Pending, Preparing or Delivered |

## Run locally
1. `python -m venv .venv`
2. `.venv\\Scripts\\activate`
3. `pip install Django==5.2.8`
4. `python manage.py makemigrations`
5. `python manage.py migrate`
6. `python manage.py populate_orders`
7. `python manage.py createsuperuser`
8. `python manage.py runserver`
9. Open `http://127.0.0.1:8000/admin/` and sign in.

The `populate_orders` command inserts ten sample orders. Django automatically creates the primary key `id`.

## Result
The Django ORM application creates the food-order table and stores ten sample food orders in SQLite.

## Admin output screenshot
The screenshot below is the full, uncropped screenshot from the local PC, showing the ten food orders in Django Admin.

![Full Django Admin screenshot](Screenshot%202026-12-02%20210109.png)


## Ex 03 – Student CRUD using Django

See the complete [Student CRUD application](Ex03-CRUD/README.md) with create, read, update and delete operations.
