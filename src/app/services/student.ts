import { Injectable, signal } from '@angular/core';

export interface Student {
  id: string;
  name: string;
  grade: string;
  batch: string;
  contactNumber: string;
  status: 'Active' | 'Inactive';
  enrollmentDate: string;
  avatarUrl?: string;
}

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private initialStudents: Student[] = [
    {
      id: 'STU-001',
      name: 'Rahul Sharma',
      grade: '10th',
      batch: '10th Science - Morning',
      contactNumber: '+91 9876543210',
      status: 'Active',
      enrollmentDate: '2023-04-15',
      avatarUrl: 'https://ui-avatars.com/api/?name=Rahul+Sharma&background=3b82f6&color=fff'
    },
    {
      id: 'STU-002',
      name: 'Priya Patel',
      grade: '12th',
      batch: '12th Commerce',
      contactNumber: '+91 8765432109',
      status: 'Active',
      enrollmentDate: '2022-06-10',
      avatarUrl: 'https://ui-avatars.com/api/?name=Priya+Patel&background=10b981&color=fff'
    },
    {
      id: 'STU-003',
      name: 'Amit Singh',
      grade: '11th',
      batch: '11th Science',
      contactNumber: '+91 7654321098',
      status: 'Inactive',
      enrollmentDate: '2023-01-20',
      avatarUrl: 'https://ui-avatars.com/api/?name=Amit+Singh&background=ef4444&color=fff'
    },
    {
      id: 'STU-004',
      name: 'Neha Gupta',
      grade: '9th',
      batch: '9th Foundation',
      contactNumber: '+91 9988776655',
      status: 'Active',
      enrollmentDate: '2024-02-01',
      avatarUrl: 'https://ui-avatars.com/api/?name=Neha+Gupta&background=6366f1&color=fff'
    }
  ];

  // Using signals for reactive state management
  students = signal<Student[]>(this.initialStudents);

  getStudents() {
    return this.students();
  }

  addStudent(student: Omit<Student, 'id' | 'avatarUrl'>) {
    const newId = `STU-00${this.students().length + 1}`;
    const newStudent: Student = {
      ...student,
      id: newId,
      avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=random&color=fff`
    };

    this.students.update(curr => [newStudent, ...curr]);
  }

  deleteStudent(id: string) {
    this.students.update(curr => curr.filter(s => s.id !== id));
  }
}
