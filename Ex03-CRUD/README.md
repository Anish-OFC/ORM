# Ex 03 - Student CRUD using Django

Student Management System built with Django, HTML, CSS and SQLite.

## Features
- Create student records
- Read and view all student records
- Update student details
- Delete student records with confirmation

## Fields
Name, Roll Number (unique), Email, Department and Year.

## Run on Windows
```powershell
python -m venv .venv
.venv\\Scripts\\activate
pip install django==5.2.8
python manage.py makemigrations
python manage.py migrate
python manage.py runserver 8002
```
Open http://127.0.0.1:8002/.


## Output Screenshot

![Student CRUD application output](./Screenshot%202026-12-02%20212830.png)

The screenshot above shows the application output for this practical.
