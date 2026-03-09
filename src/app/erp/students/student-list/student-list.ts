import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../../services/student';

@Component({
  selector: 'app-student-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {
  studentService = inject(StudentService);

  // Expose signal directly to template
  students = this.studentService.students;

  deleteStudent(id: string) {
    if (confirm('Are you sure you want to remove this student?')) {
      this.studentService.deleteStudent(id);
    }
  }
}
