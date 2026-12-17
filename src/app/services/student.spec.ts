import { TestBed } from '@angular/core/testing';
import { StudentService } from './student';

describe('StudentService', () => {
  let service: StudentService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(StudentService);
  });

  it('should be created with seeded students', () => {
    expect(service).toBeTruthy();
    expect(service.getStudents().length).toBeGreaterThanOrEqual(4);
  });

  it('should generate unique sequential IDs even after deletions', () => {
    const initial = service.getStudents();
    service.deleteStudent(initial[1].id);
    const added = service.addStudent({
      name: 'Kiran Verma',
      grade: '10th',
      batch: '10th Science - Morning',
      contactNumber: '+91 9811122233',
      status: 'Active',
      enrollmentDate: '2026-12-17'
    });
    const ids = service.getStudents().map(s => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(added.id).toBe('STU-007');
  });

  it('should update student details and toggle status', () => {
    const first = service.getStudents()[0];
    service.updateStudent(first.id, { batch: '10th Science - Evening' });
    expect(service.getStudentById(first.id)?.batch).toBe('10th Science - Evening');

    const prevStatus = first.status;
    service.toggleStatus(first.id);
    expect(service.getStudentById(first.id)?.status).not.toBe(prevStatus);
  });
});
