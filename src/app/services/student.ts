import { Injectable, signal } from '@angular/core';

export interface Student {
  id: string;
  name: string;
  grade: string;
  batch: string;
  contactNumber: string;
  parentName?: string;
  board?: 'CBSE' | 'ICSE' | 'SSC' | 'HSC';
  status: 'Active' | 'Inactive';
  enrollmentDate: string;
  avatarUrl?: string;
}

const STORAGE_KEY = 'sai_classes_students_v1';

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
      parentName: 'Mr. Suresh Sharma',
      board: 'CBSE',
      status: 'Active',
      enrollmentDate: '2026-04-15',
      avatarUrl: 'https://ui-avatars.com/api/?name=Rahul+Sharma&background=1d4ed8&color=fff'
    },
    {
      id: 'STU-002',
      name: 'Priya Patel',
      grade: '12th',
      batch: '12th Science - PCM',
      contactNumber: '+91 8765432109',
      parentName: 'Mrs. Kavita Patel',
      board: 'HSC',
      status: 'Active',
      enrollmentDate: '2026-06-10',
      avatarUrl: 'https://ui-avatars.com/api/?name=Priya+Patel&background=10b981&color=fff'
    },
    {
      id: 'STU-003',
      name: 'Amit Singh',
      grade: '11th',
      batch: '11th Science',
      contactNumber: '+91 7654321098',
      parentName: 'Mr. Rajesh Singh',
      board: 'HSC',
      status: 'Inactive',
      enrollmentDate: '2026-01-20',
      avatarUrl: 'https://ui-avatars.com/api/?name=Amit+Singh&background=ef4444&color=fff'
    },
    {
      id: 'STU-004',
      name: 'Neha Gupta',
      grade: '9th',
      batch: '9th Foundation',
      contactNumber: '+91 9988776655',
      parentName: 'Mrs. Sunita Gupta',
      board: 'ICSE',
      status: 'Active',
      enrollmentDate: '2026-02-01',
      avatarUrl: 'https://ui-avatars.com/api/?name=Neha+Gupta&background=4f46e5&color=fff'
    },
    {
      id: 'STU-005',
      name: 'Aarav Kulkarni',
      grade: '10th',
      batch: '10th Science - Evening',
      contactNumber: '+91 9822334455',
      parentName: 'Mr. Prasad Kulkarni',
      board: 'SSC',
      status: 'Active',
      enrollmentDate: '2026-05-08',
      avatarUrl: 'https://ui-avatars.com/api/?name=Aarav+Kulkarni&background=0f294a&color=fff'
    },
    {
      id: 'STU-006',
      name: 'Diya Deshmukh',
      grade: '8th',
      batch: '8th Foundation',
      contactNumber: '+91 9765412390',
      parentName: 'Mrs. Meera Deshmukh',
      board: 'CBSE',
      status: 'Active',
      enrollmentDate: '2026-06-22',
      avatarUrl: 'https://ui-avatars.com/api/?name=Diya+Deshmukh&background=d97706&color=fff'
    }
  ];

  students = signal<Student[]>(this.loadInitialStudents());

  private loadInitialStudents(): Student[] {
    try {
      const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fall back to default seeded records if storage is unavailable
    }
    return this.initialStudents;
  }

  private persist(list: Student[]) {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      }
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }

  getStudents(): Student[] {
    return this.students();
  }

  getStudentById(id: string): Student | undefined {
    return this.students().find(s => s.id === id);
  }

  private generateNextId(list: Student[]): string {
    const maxNum = list.reduce((max, item) => {
      const match = item.id.match(/STU-(\d+)/);
      const num = match ? parseInt(match[1], 10) : 0;
      return num > max ? num : max;
    }, 0);
    return `STU-${String(maxNum + 1).padStart(3, '0')}`;
  }

  addStudent(student: Omit<Student, 'id' | 'avatarUrl'>): Student {
    const current = this.students();
    const newId = this.generateNextId(current);
    const newStudent: Student = {
      ...student,
      id: newId,
      avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(student.name)}&background=1d4ed8&color=fff`
    };
    const updated = [newStudent, ...current];
    this.students.set(updated);
    this.persist(updated);
    return newStudent;
  }

  updateStudent(id: string, changes: Partial<Omit<Student, 'id'>>): void {
    const updated = this.students().map(s => {
      if (s.id !== id) return s;
      const nextName = changes.name ?? s.name;
      return {
        ...s,
        ...changes,
        avatarUrl:
          changes.name && changes.name !== s.name
            ? `https://ui-avatars.com/api/?name=${encodeURIComponent(nextName)}&background=1d4ed8&color=fff`
            : s.avatarUrl
      };
    });
    this.students.set(updated);
    this.persist(updated);
  }

  toggleStatus(id: string): void {
    const student = this.getStudentById(id);
    if (!student) return;
    this.updateStudent(id, {
      status: student.status === 'Active' ? 'Inactive' : 'Active'
    });
  }

  deleteStudent(id: string): void {
    const updated = this.students().filter(s => s.id !== id);
    this.students.set(updated);
    this.persist(updated);
  }
}
