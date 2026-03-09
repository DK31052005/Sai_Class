import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './navbar/navbar.component';
import { FooterComponent } from './footer/footer.component';
import { EnrollmentModalComponent } from './shared/enrollment-modal/enrollment-modal.component';
import { EnrollmentService } from './shared/enrollment.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, FooterComponent, EnrollmentModalComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  enrollmentService = inject(EnrollmentService);
}
