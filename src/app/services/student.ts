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
const AVATAR_PALETTE = ['#1d4ed8', '#059669', '#dc2626', '#4f46e5', '#0f294a', '#d97706'];

export function createInitialsAvatar(name: string, bgHex?: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const initials =
    parts.length >= 2
      ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
      : (parts[0]?.slice(0, 2) || 'SC').toUpperCase();
  const paletteIdx =
    name.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % AVATAR_PALETTE.length;
  const fill = bgHex || AVATAR_PALETTE[paletteIdx];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" rx="40" fill="${fill}"/><text x="50%" y="53%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-size="28" font-weight="700">${initials}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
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
      parentName: 'Mr. Suresh Sharma',
      board: 'CBSE',
      status: 'Active',
      enrollmentDate: '2026-04-15',
      avatarUrl: createInitialsAvatar('Rahul Sharma', '#1d4ed8')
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
      avatarUrl: createInitialsAvatar('Priya Patel', '#059669')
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
      avatarUrl: createInitialsAvatar('Amit Singh', '#dc2626')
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
      avatarUrl: createInitialsAvatar('Neha Gupta', '#4f46e5')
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
      avatarUrl: createInitialsAvatar('Aarav Kulkarni', '#0f294a')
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
      avatarUrl: createInitialsAvatar('Diya Deshmukh', '#d97706')
    }
  ];

  students = signal<Student[]>(this.loadInitialStudents());

  private loadInitialStudents(): Student[] {
    try {
      const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((item: Student) => ({
            ...item,
            avatarUrl:
              !item.avatarUrl || item.avatarUrl.startsWith('https://ui-avatars.com')
                ? createInitialsAvatar(item.name)
                : item.avatarUrl
          }));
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
      avatarUrl: createInitialsAvatar(student.name)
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
            ? createInitialsAvatar(nextName)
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
