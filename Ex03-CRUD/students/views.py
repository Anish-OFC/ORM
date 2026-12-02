from django.shortcuts import render,redirect,get_object_or_404
from .models import Student
from .forms import StudentForm
def student_list(request): return render(request,'students/student_list.html',{'students':Student.objects.all().order_by('roll_number')})
def student_create(request):
    form=StudentForm(request.POST or None)
    if request.method=='POST' and form.is_valid(): form.save(); return redirect('student_list')
    return render(request,'students/student_form.html',{'form':form,'heading':'Add Student'})
def student_update(request,pk):
    student=get_object_or_404(Student,pk=pk); form=StudentForm(request.POST or None,instance=student)
    if request.method=='POST' and form.is_valid(): form.save(); return redirect('student_list')
    return render(request,'students/student_form.html',{'form':form,'heading':'Update Student'})
def student_delete(request,pk):
    student=get_object_or_404(Student,pk=pk)
    if request.method=='POST': student.delete(); return redirect('student_list')
    return render(request,'students/student_confirm_delete.html',{'student':student})