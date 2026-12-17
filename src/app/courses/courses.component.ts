import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AcademyDataService, CourseItem } from '../services/academy-data.service';
import { EnrollmentService } from '../shared/enrollment.service';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './courses.component.html',
  styleUrls: ['./courses.component.css']
})
export class CoursesComponent {
  private data = inject(AcademyDataService);
  private enrollmentService = inject(EnrollmentService);

  readonly categories: Array<'All' | CourseItem['category']> = ['All', 'Foundation', 'Boards', 'Science'];
  readonly allCourses = this.data.courses;
  readonly feeStructure = this.data.feeStructure;

  selectedCategory = signal<'All' | CourseItem['category']>('All');
  searchTerm = signal('');
  activeSyllabusCourse = signal<CourseItem | null>(null);

  // Interactive Fee & Scholarship Calculator Signals
  calcStandardId = signal('std-10');
  billingCycle = signal<'yearly' | 'monthly'>('yearly');
  hasSibling = signal(false);
  meritDiscountPct = signal(0);

  filteredCourses = computed(() => {
    const cat = this.selectedCategory();
    const term = this.searchTerm().trim().toLowerCase();
    return this.allCourses.filter(course => {
      const matchesCat = cat === 'All' || course.category === cat;
      const matchesTerm =
        !term ||
        course.title.toLowerCase().includes(term) ||
        course.classLabel.toLowerCase().includes(term) ||
        course.description.toLowerCase().includes(term) ||
        course.boards.some(b => b.toLowerCase().includes(term));
      return matchesCat && matchesTerm;
    });
  });

  selectedFeePlan = computed(
    () => this.feeStructure.find(f => f.id === this.calcStandardId()) ?? this.feeStructure[5]
  );

  feeSummary = computed(() => {
    const plan = this.selectedFeePlan();
    const cycle = this.billingCycle();
    const baseTotal = cycle === 'yearly' ? plan.yearly : plan.monthly * 12;
    const siblingPct = this.hasSibling() ? 10 : 0;
    const combinedPct = Math.min(25, siblingPct + this.meritDiscountPct());
    const payableYearly = Math.round(baseTotal * (1 - combinedPct / 100));
    const totalSaved = plan.monthly * 12 - payableYearly;
    const perMonthEquivalent = Math.round(payableYearly / 12);

    return {
      baseTotal,
      combinedPct,
      payableYearly,
      monthlyRate: Math.round(plan.monthly * (1 - combinedPct / 100)),
      perMonthEquivalent,
      totalSaved: Math.max(0, totalSaved)
    };
  });

  openEnrollment(course?: CourseItem) {
    if (course) {
      this.enrollmentService.open({
        standard: course.standardValue,
        course: `${course.title} (${course.classLabel})`,
        notes: `Schedule interest: ${course.schedule}`
      });
    } else {
      this.enrollmentService.open();
    }
  }

  bookFromCalculator() {
    const plan = this.selectedFeePlan();
    const summary = this.feeSummary();
    this.enrollmentService.open({
      standard: plan.standardValue,
      course: plan.standard,
      notes: `${this.billingCycle() === 'yearly' ? 'Annual Plan' : 'Monthly Plan'} (~₹${summary.payableYearly.toLocaleString('en-IN')}/yr, ${summary.combinedPct}% concession)`
    });
  }

  openSyllabus(course: CourseItem) {
    this.activeSyllabusCourse.set(course);
  }

  closeSyllabus() {
    this.activeSyllabusCourse.set(null);
  }
}
