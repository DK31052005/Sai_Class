import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { ErpStoreService } from '../services/erp-store.service';
import { ToastService } from '../shared/toast.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  private erpStore = inject(ErpStoreService);
  private toastService = inject(ToastService);

  formData = {
    name: '',
    phone: '',
    email: '',
    standard: '10',
    subject: '',
    message: ''
  };

  submittedSuccess = signal(false);
  lastInquiryName = signal('');

  onSubmit(form: NgForm) {
    if (!form.valid) return;

    this.erpStore.submitInquiry({
      name: this.formData.name.trim(),
      phone: this.formData.phone.trim(),
      email: this.formData.email.trim(),
      standard: this.formData.standard,
      preferredBatch: 'Counseling Call',
      source: 'Contact Form',
      message: `${this.formData.subject.trim()}: ${this.formData.message.trim()}`
    });

    this.lastInquiryName.set(this.formData.name.trim());
    this.submittedSuccess.set(true);
    this.toastService.show(
      'Your message has been sent to our Karvenagar office and logged in ERP!',
      'success',
      'Inquiry Submitted'
    );

    form.resetForm({ standard: '10' });
  }
}
