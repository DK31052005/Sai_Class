import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { StudentList } from './student-list';

describe('StudentList', () => {
  let component: StudentList;
  let fixture: ComponentFixture<StudentList>;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [StudentList],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(StudentList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and filter students by search query', () => {
    expect(component).toBeTruthy();
    const initialCount = component.filteredStudents().length;
    component.searchQuery.set('Rahul');
    expect(component.filteredStudents().length).toBeLessThan(initialCount);
    expect(component.filteredStudents()[0].name).toContain('Rahul');
  });
});
