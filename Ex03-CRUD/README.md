# EX.No: 03 DEVELOP A DJANGO-BASED CRUD APPLICATION

## Date
02-12-2026

## AIM

To develop a Django-based web application that performs CRUD (Create, Read, Update, and Delete) operations on student records.

## ALGORITHM

1. Create a Django project and an application.
2. Define the `Student` model with the required fields: Name, Roll Number, Email, Department and Year.
3. Run migrations to create the database table.
4. Configure URL routing for Home, Add, Update, and Delete operations.
5. Create the home view to retrieve and display all student records.
6. Create the add view to insert a new student record into the database.
7. Create the update view to modify an existing student record using its ID.
8. Create the delete view to remove a student record using its ID.
9. Design the HTML pages with forms and buttons for Add, View, Update, and Delete operations.
10. Run the Django development server and perform all CRUD operations through the web browser.

## PROGRAM

The application is developed using Django, Python, HTML and CSS with SQLite as the backend database.

**Project files:**
- [Student model](./students/models.py)
- [CRUD views](./students/views.py)
- [URL configuration](./students/urls.py)
- [Student form](./students/forms.py)
- [Student list page](./students/templates/students/student_list.html)
- [Add and update page](./students/templates/students/student_form.html)
- [Delete confirmation page](./students/templates/students/student_confirm_delete.html)
- [Django project settings](./studentcrud/settings.py)

**Run the application (Windows):**

```powershell
python -m venv .venv
.venv\\Scripts\\activate
pip install django==5.2.8
python manage.py makemigrations
python manage.py migrate
python manage.py runserver 8002
```

Open http://127.0.0.1:8002/ in your browser.

## OUTPUT

The following screenshot shows the Student Management System output.

![Student CRUD application output](./Screenshot%202026-12-02%20212830.png)

## RESULT

A Django-based CRUD web application was successfully developed to perform Create, Read, Update, and Delete operations on student records using SQLite as the backend database.
