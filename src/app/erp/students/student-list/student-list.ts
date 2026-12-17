import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Student, StudentService } from '../../../services/student';
import { ToastService } from '../../../shared/toast.service';

@Component({
  selector: 'app-student-list',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {
  private studentService = inject(StudentService);
  private toast = inject(ToastService);

  students = this.studentService.students;

  searchQuery = signal('');
  gradeFilter = signal('');
  statusFilter = signal('');
  currentPage = signal(1);
  readonly pageSize = 5;

  pendingDeleteStudent = signal<Student | null>(null);

  filteredStudents = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    const grade = this.gradeFilter();
    const status = this.statusFilter();

    return this.students().filter(s => {
      const matchesQ =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.contactNumber.toLowerCase().includes(q) ||
        s.batch.toLowerCase().includes(q);
      const matchesGrade = !grade || s.grade === grade;
      const matchesStatus = !status || s.status === status;
      return matchesQ && matchesGrade && matchesStatus;
    });
  });

  totalPages = computed(() => Math.max(1, Math.ceil(this.filteredStudents().length / this.pageSize)));

  pagedStudents = computed(() => {
    const page = Math.min(this.currentPage(), this.totalPages());
    const start = (page - 1) * this.pageSize;
    return this.filteredStudents().slice(start, start + this.pageSize);
  });

  pageRangeText = computed(() => {
    const total = this.filteredStudents().length;
    if (total === 0) return 'Showing 0 results';
    const page = Math.min(this.currentPage(), this.totalPages());
    const start = (page - 1) * this.pageSize + 1;
    const end = Math.min(page * this.pageSize, total);
    return `Showing ${start} to ${end} of ${total} students`;
  });

  onFilterChange() {
    this.currentPage.set(1);
  }

  toggleStatus(student: Student) {
    this.studentService.toggleStatus(student.id);
    this.toast.show(`${student.name} status updated.`, 'info');
  }

  requestDelete(student: Student) {
    this.pendingDeleteStudent.set(student);
  }

  confirmDelete() {
    const target = this.pendingDeleteStudent();
    if (!target) return;
    this.studentService.deleteStudent(target.id);
    this.pendingDeleteStudent.set(null);
    this.toast.show(`${target.name} removed from directory.`, 'warning', 'Student Deleted');
  }
}
