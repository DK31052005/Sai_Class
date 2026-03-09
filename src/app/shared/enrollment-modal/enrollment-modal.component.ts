import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EnrollmentService } from '../enrollment.service';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-enrollment-modal',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
    <div class="modal-backdrop" (click)="close()">
      <div class="modal-content" (click)="$event.stopPropagation()">
        <button class="close-btn" (click)="close()">&times;</button>
        <h2>Enroll Now</h2>
        <p>Join Sai_Class and start your journey to success!</p>
        
        <form (ngSubmit)="submit()">
          <div class="form-group">
            <label>Student Name</label>
            <input type="text" [(ngModel)]="name" name="name" required placeholder="Enter student name">
          </div>
          
          <div class="form-group">
            <label>Phone Number</label>
            <input type="tel" [(ngModel)]="phone" name="phone" required placeholder="Enter phone number">
          </div>
          
          <div class="form-group">
            <label>Standard</label>
            <select [(ngModel)]="standard" name="standard">
              <option value="" disabled selected>Select Class</option>
              <option value="5">Class 5</option>
              <option value="6">Class 6</option>
              <option value="7">Class 7</option>
              <option value="8">Class 8</option>
              <option value="9">Class 9</option>
              <option value="10">Class 10</option>
              <option value="11-science">Class 11 (Science)</option>
              <option value="12-science">Class 12 (Science)</option>
            </select>
          </div>

          <button type="submit" class="submit-btn" [disabled]="!name || !phone">Submit Application</button>
        </form>
      </div>
    </div>
  `,
    styles: [`
    .modal-backdrop {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 2000;
      animation: fadeIn 0.3s;
    }

    .modal-content {
      background: white;
      padding: 30px;
      border-radius: 15px;
      width: 90%;
      max-width: 400px;
      position: relative;
      animation: slideUp 0.3s;
      box-shadow: 0 10px 40px rgba(0,0,0,0.2);
    }

    .close-btn {
      position: absolute;
      top: 15px;
      right: 20px;
      background: none;
      border: none;
      font-size: 2rem;
      cursor: pointer;
      color: #666;
    }

    h2 {
      color: var(--primary-color, #0056b3);
      margin-top: 0;
    }

    .form-group {
      margin-bottom: 15px;
    }

    label {
      display: block;
      margin-bottom: 5px;
      font-weight: 500;
      font-size: 0.9rem;
    }

    input, select {
      width: 100%;
      padding: 10px;
      border: 1px solid #ddd;
      border-radius: 5px;
      font-size: 1rem;
    }

    .submit-btn {
      width: 100%;
      padding: 12px;
      background-color: var(--secondary-color, #ffd700);
      border: none;
      border-radius: 5px;
      font-weight: 700;
      color: var(--primary-color, #0056b3);
      cursor: pointer;
      transition: opacity 0.3s;
    }

    .submit-btn:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes slideUp {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
  `]
})
export class EnrollmentModalComponent {
    enrollmentService = inject(EnrollmentService);

    name = '';
    phone = '';
    standard = '';

    close() {
        this.enrollmentService.close();
    }

    submit() {
        alert(`Thank you, ${this.name}! We will contact you at ${this.phone} shortly.`);
        this.close();
    }
}
