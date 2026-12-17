import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EnrollmentService } from '../shared/enrollment.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  enrollmentService = inject(EnrollmentService);
  currentYear = new Date().getFullYear();

  bookDemo() {
    this.enrollmentService.open();
  }
}
