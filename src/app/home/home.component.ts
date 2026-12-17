import { Component, HostListener, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AcademyDataService, CourseItem } from '../services/academy-data.service';
import { EnrollmentService } from '../shared/enrollment.service';
import { ReadinessQuizComponent } from '../shared/readiness-quiz/readiness-quiz.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ReadinessQuizComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  private data = inject(AcademyDataService);
  private enrollment = inject(EnrollmentService);

  highlights = this.data.highlights;
  courses = this.data.courses.slice(1, 4); // Maths 9-10, Science 9-10, English 6-12
  testimonials = this.data.testimonials;
  galleryItems = this.data.galleryItems;
  toppers = this.data.toppers;
  faqs = this.data.faqs.map(item => ({ ...item, open: false }));

  activeLightboxIndex = signal<number | null>(null);

  toggleFaq(index: number) {
    this.faqs[index].open = !this.faqs[index].open;
  }

  bookDemo(course?: CourseItem) {
    if (course) {
      this.enrollment.open({
        standard: course.standardValue,
        course: `${course.title} (${course.classLabel})`
      });
    } else {
      this.enrollment.open();
    }
  }

  openLightbox(index: number) {
    this.activeLightboxIndex.set(index);
  }

  closeLightbox() {
    this.activeLightboxIndex.set(null);
  }

  stepLightbox(delta: number) {
    const idx = this.activeLightboxIndex();
    if (idx === null) return;
    const total = this.galleryItems.length;
    this.activeLightboxIndex.set((idx + delta + total) % total);
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    if (this.activeLightboxIndex() !== null) {
      this.closeLightbox();
    }
  }
}
