import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { StudentService } from '../../../services/student';
import { ErpStoreService } from '../../../services/erp-store.service';
import { ToastService } from '../../../shared/toast.service';

@Component({
  selector: 'app-student-form',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm implements OnInit {
  private fb = inject(FormBuilder);
  private studentService = inject(StudentService);
  private erpStore = inject(ErpStoreService);
  private toast = inject(ToastService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  batches = this.erpStore.batches;
  editingId: string | null = null;
  isSubmitting = false;

  studentForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    grade: ['', Validators.required],
    batch: ['', Validators.required],
    contactNumber: ['', [Validators.required, Validators.pattern('^[+0-9 ]{10,15}$')]],
    status: ['Active', Validators.required],
    enrollmentDate: [new Date().toISOString().split('T')[0], Validators.required]
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const existing = this.studentService.getStudentById(id);
      if (existing) {
        this.editingId = id;
        this.studentForm.patchValue({
          name: existing.name,
          grade: existing.grade,
          batch: existing.batch,
          contactNumber: existing.contactNumber,
          status: existing.status,
          enrollmentDate: existing.enrollmentDate
        });
      }
    }
  }

  onSubmit() {
    if (!this.studentForm.valid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    const value = this.studentForm.value;

    if (this.editingId) {
      this.studentService.updateStudent(this.editingId, value);
      this.toast.show(`Updated profile for ${value.name}.`, 'success', 'Student Updated');
    } else {
      const created = this.studentService.addStudent(value);
      this.erpStore.ensureFeeRecordForStudent(created);
      this.erpStore.pushActivity('student', created.name, `Registered in ${created.batch}`);
      this.toast.show(`${created.name} (${created.id}) added to directory.`, 'success', 'Student Registered');
    }

    this.router.navigate(['/erp/students']);
  }
}
