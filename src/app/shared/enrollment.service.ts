import { Injectable, signal } from '@angular/core';

export interface EnrollmentPrefill {
  standard?: string;
  course?: string;
  preferredBatch?: string;
  notes?: string;
}

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {
  isOpen = signal(false);
  prefill = signal<EnrollmentPrefill | null>(null);

  open(prefill?: EnrollmentPrefill) {
    this.prefill.set(prefill ?? null);
    this.isOpen.set(true);
  }

  close() {
    this.isOpen.set(false);
    this.prefill.set(null);
  }
}
