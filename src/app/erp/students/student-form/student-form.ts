import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { StudentService } from '../../../services/student';

@Component({
  selector: 'app-student-form',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm {
  private fb = inject(FormBuilder);
  private studentService = inject(StudentService);
  private router = inject(Router);

  studentForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    grade: ['', Validators.required],
    batch: ['', Validators.required],
    contactNumber: ['', [Validators.required, Validators.pattern('^[+0-9 ]{10,14}$')]],
    status: ['Active', Validators.required],
    enrollmentDate: [new Date().toISOString().split('T')[0], Validators.required]
  });

  isSubmitting = false;

  onSubmit() {
    if (this.studentForm.valid) {
      this.isSubmitting = true;
      // Simulate API call
      setTimeout(() => {
        this.studentService.addStudent(this.studentForm.value);
        this.router.navigate(['/erp/students']);
      }, 600);
    } else {
      this.studentForm.markAllAsTouched();
    }
  }
}
