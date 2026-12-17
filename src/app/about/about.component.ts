import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AcademyDataService } from '../services/academy-data.service';
import { EnrollmentService } from '../shared/enrollment.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  private data = inject(AcademyDataService);
  private enrollment = inject(EnrollmentService);

  faculty = this.data.faculty;
  selectedSubject = signal<string>('All');

  subjects = ['All', 'Physics', 'Mathematics', 'Chemistry', 'English'];

  filteredFaculty = computed(() => {
    const subj = this.selectedSubject();
    return subj === 'All'
      ? this.faculty
      : this.faculty.filter(member => member.subject === subj);
  });

  pillars = [
    {
      step: '01',
      title: 'Concept-First Lectures',
      description: 'Visual derivations and real-world intuition before touching textbook formulas.'
    },
    {
      step: '02',
      title: 'Weekly Board-Pattern Tests',
      description: 'Every Sunday test simulates CBSE/ICSE/SSC step-marking so exam anxiety vanishes.'
    },
    {
      step: '03',
      title: 'Saturday Doubt Clinics',
      description: '1-on-1 remedial mentoring ensures no student moves ahead with an unresolved gap.'
    }
  ];

  bookDemo() {
    this.enrollment.open();
  }
}
