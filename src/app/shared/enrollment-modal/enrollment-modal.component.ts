import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EnrollmentService } from '../enrollment.service';
import { ErpStoreService } from '../../services/erp-store.service';
import { ToastService } from '../toast.service';

@Component({
  selector: 'app-enrollment-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="modal-backdrop" (click)="close()">
      <div class="modal-content" (click)="$event.stopPropagation()" role="dialog" aria-modal="true"
        aria-labelledby="enroll-title">
        <button type="button" class="close-btn" (click)="close()" aria-label="Close modal">
          <i class="fa-solid fa-xmark"></i>
        </button>

        @if (!submitted) {
          <div class="modal-header">
            <span class="pill"><i class="fa-solid fa-sparkles"></i> Free Trial + Assessment</span>
            <h2 id="enroll-title">Book Your Demo Class</h2>
            <p>Reserve a seat at Sai Classes, Karvenagar. Small batches of max 20 students.</p>
          </div>

          <form (ngSubmit)="submit()" #enrollForm="ngForm">
            <div class="form-group">
              <label for="enroll-name">Student Full Name *</label>
              <input id="enroll-name" type="text" [(ngModel)]="name" name="name" required minlength="2"
                placeholder="e.g. Aarav Kulkarni">
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="enroll-phone">Parent / Student Phone *</label>
                <input id="enroll-phone" type="tel" [(ngModel)]="phone" name="phone" required
                  pattern="^[+0-9\\s-]{10,15}$" placeholder="+91 98500 23955">
              </div>

              <div class="form-group">
                <label for="enroll-std">Standard *</label>
                <select id="enroll-std" [(ngModel)]="standard" name="standard" required>
                  <option value="" disabled>Select Class</option>
                  <option value="5">Class 5</option>
                  <option value="6">Class 6</option>
                  <option value="7">Class 7</option>
                  <option value="8">Class 8</option>
                  <option value="9">Class 9</option>
                  <option value="10">Class 10 (Board)</option>
                  <option value="11-science">Class 11 (Science)</option>
                  <option value="12-science">Class 12 (Science)</option>
                </select>
              </div>
            </div>

            <div class="form-group">
              <label for="enroll-batch">Preferred Batch Timing</label>
              <select id="enroll-batch" [(ngModel)]="preferredBatch" name="preferredBatch">
                <option value="Morning Batch (7:00 AM)">Morning Batch (7:00 AM – 8:45 AM)</option>
                <option value="Evening Batch (5:00 PM)">Evening Batch (5:00 PM – 7:00 PM)</option>
                <option value="Weekend Batch (Sat–Sun)">Weekend Batch (Sat – Sun)</option>
              </select>
            </div>

            <div class="form-group">
              <label for="enroll-notes">Course / Board Note (Optional)</label>
              <input id="enroll-notes" type="text" [(ngModel)]="notes" name="notes"
                placeholder="e.g. CBSE Maths & Science, evening preferred">
            </div>

            <button type="submit" class="btn btn-secondary submit-btn" [disabled]="!enrollForm.form.valid">
              <i class="fa-solid fa-paper-plane"></i> Confirm Free Demo Seat
            </button>
          </form>
        } @else {
          <div class="success-view">
            <div class="success-icon"><i class="fa-solid fa-circle-check"></i></div>
            <h3>Demo Request Received!</h3>
            <p>
              Thank you, <strong>{{ name }}</strong>! Our academic coordinator will call you on
              <strong>{{ phone }}</strong> within 2 hours to confirm your trial slot.
            </p>
            <div class="success-meta">
              <span><i class="fa-solid fa-graduation-cap"></i> Class {{ standard }}</span>
              <span><i class="fa-regular fa-clock"></i> {{ preferredBatch }}</span>
            </div>
            <div class="success-actions">
              <a [href]="whatsAppHref()" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
                <i class="fab fa-whatsapp"></i> Chat on WhatsApp
              </a>
              <button type="button" class="btn btn-primary" (click)="close()">Done</button>
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(8, 20, 38, 0.68);
      backdrop-filter: blur(6px);
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 16px;
      z-index: 2500;
      animation: fadeIn 0.2s ease-out;
    }

    .modal-content {
      background: #ffffff;
      padding: 32px;
      border-radius: 20px;
      width: 100%;
      max-width: 480px;
      position: relative;
      box-shadow: 0 24px 50px rgba(8, 20, 38, 0.3);
      animation: slideUp 0.25s ease-out;
    }

    .close-btn {
      position: absolute;
      top: 16px;
      right: 16px;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: #f1f5f9;
      border: none;
      font-size: 1rem;
      cursor: pointer;
      color: #475569;
      display: grid;
      place-items: center;
      transition: all 0.2s;
    }

    .close-btn:hover {
      background: #e2e8f0;
      color: #0f172a;
    }

    .modal-header {
      margin-bottom: 22px;
    }

    .pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: var(--accent-color);
      color: var(--primary-color);
      font-size: 0.76rem;
      font-weight: 700;
      padding: 5px 12px;
      border-radius: 999px;
      margin-bottom: 10px;
    }

    h2 {
      color: var(--navy-900);
      font-size: 1.55rem;
      margin-bottom: 4px;
    }

    .modal-header p {
      color: var(--text-gray);
      font-size: 0.9rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }

    .form-group {
      margin-bottom: 15px;
    }

    label {
      display: block;
      margin-bottom: 6px;
      font-weight: 600;
      font-size: 0.85rem;
      color: var(--navy-900);
    }

    input, select {
      width: 100%;
      padding: 10px 12px;
      border: 1.5px solid #e2e8f0;
      border-radius: 10px;
      font-size: 0.94rem;
      font-family: inherit;
      background: #f8fafc;
      transition: border-color 0.2s, background 0.2s;
    }

    input:focus, select:focus {
      outline: none;
      border-color: var(--primary-color);
      background: #ffffff;
    }

    .submit-btn {
      width: 100%;
      padding: 13px;
      margin-top: 4px;
    }

    .success-view {
      text-align: center;
      padding: 12px 0;
    }

    .success-icon {
      width: 64px;
      height: 64px;
      margin: 0 auto 16px;
      border-radius: 50%;
      background: rgba(16, 185, 129, 0.14);
      color: #059669;
      display: grid;
      place-items: center;
      font-size: 2rem;
    }

    .success-view h3 {
      font-size: 1.4rem;
      color: var(--navy-900);
      margin-bottom: 8px;
    }

    .success-view p {
      color: var(--text-gray);
      font-size: 0.94rem;
      margin-bottom: 16px;
    }

    .success-meta {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 22px;
    }

    .success-meta span {
      background: #f1f5f9;
      padding: 6px 12px;
      border-radius: 999px;
      font-size: 0.82rem;
      font-weight: 600;
      color: var(--navy-900);
    }

    .success-actions {
      display: flex;
      justify-content: center;
      gap: 12px;
      flex-wrap: wrap;
    }

    @media (max-width: 520px) {
      .form-row {
        grid-template-columns: 1fr;
      }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes slideUp {
      from { transform: translateY(16px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
  `]
})
export class EnrollmentModalComponent implements OnInit {
  private enrollmentService = inject(EnrollmentService);
  private erpStore = inject(ErpStoreService);
  private toastService = inject(ToastService);

  name = '';
  phone = '';
  standard = '10';
  preferredBatch = 'Evening Batch (5:00 PM)';
  notes = '';
  submitted = false;

  ngOnInit() {
    const prefill = this.enrollmentService.prefill();
    if (prefill) {
      if (prefill.standard) this.standard = prefill.standard;
      if (prefill.preferredBatch) this.preferredBatch = prefill.preferredBatch;
      if (prefill.course || prefill.notes) {
        this.notes = [prefill.course, prefill.notes].filter(Boolean).join(' — ');
      }
    }
  }

  close() {
    this.enrollmentService.close();
  }

  submit() {
    this.erpStore.submitInquiry({
      name: this.name.trim(),
      phone: this.phone.trim(),
      standard: this.standard,
      preferredBatch: this.preferredBatch,
      source: 'Enrollment Modal',
      message: this.notes.trim() || `Demo class inquiry for Class ${this.standard}`
    });
    this.submitted = true;
    this.toastService.show(
      `Demo request logged for ${this.name}. It is now visible in the ERP Portal too!`,
      'success',
      'Seat Reserved'
    );
  }

  whatsAppHref(): string {
    const text = `Hello Sai Classes! I just requested a demo class for ${this.name} (Class ${this.standard}, ${this.preferredBatch}). ${this.notes}`;
    return `https://wa.me/919850023955?text=${encodeURIComponent(text)}`;
  }
}
