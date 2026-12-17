import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ErpStoreService } from '../../services/erp-store.service';
import { AcademyDataService } from '../../services/academy-data.service';
import { ToastService } from '../../shared/toast.service';

@Component({
  selector: 'app-batch-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="erp-page-header">
      <div>
        <h1>Batches &amp; Timetables</h1>
        <p class="subtitle">Monitor batch capacity, room allocations, and create new cohorts.</p>
      </div>
      <button type="button" class="btn btn-gradient" (click)="showModal.set(true)">
        <i class="fa-solid fa-plus"></i> Create Batch
      </button>
    </div>

    <div class="batches-grid">
      @for (batch of enrichedBatches(); track batch.id) {
        <article class="glass-card batch-card">
          <div class="batch-head">
            <span class="badge">{{ batch.grade }} Grade</span>
            <span class="status-badge" [class.active]="batch.enrolled < batch.capacity"
              [class.late]="batch.enrolled >= batch.capacity">
              {{ batch.enrolled >= batch.capacity ? 'Full' : batch.status }}
            </span>
          </div>

          <h3>{{ batch.name }}</h3>
          <p class="focus">{{ batch.subjectFocus }}</p>

          <div class="details">
            <span><i class="fa-solid fa-chalkboard-user"></i> {{ batch.facultyName }}</span>
            <span><i class="fa-regular fa-clock"></i> {{ batch.schedule }}</span>
            <span><i class="fa-solid fa-door-open"></i> {{ batch.room }}</span>
          </div>

          <div class="cap-box">
            <div class="cap-top">
              <span>Seats Filled</span>
              <strong>{{ batch.enrolled }} / {{ batch.capacity }}</strong>
            </div>
            <div class="cap-track">
              <div class="cap-fill" [style.width.%]="batch.pct"></div>
            </div>
          </div>
        </article>
      }
    </div>

    @if (showModal()) {
      <div class="modal-backdrop" (click)="showModal.set(false)">
        <div class="modal-box" (click)="$event.stopPropagation()">
          <h3>Create New Batch</h3>
          <form (ngSubmit)="createBatch()">
            <div class="field">
              <label for="b-name">Batch Name *</label>
              <input id="b-name" type="text" [(ngModel)]="name" name="name" required placeholder="e.g. 10th ICSE Weekend">
            </div>
            <div class="two-col">
              <div class="field">
                <label for="b-grade">Grade</label>
                <select id="b-grade" [(ngModel)]="grade" name="grade">
                  <option>8th</option>
                  <option>9th</option>
                  <option>10th</option>
                  <option>11th</option>
                  <option>12th</option>
                </select>
              </div>
              <div class="field">
                <label for="b-cap">Capacity</label>
                <input id="b-cap" type="number" min="5" max="30" [(ngModel)]="capacity" name="capacity">
              </div>
            </div>
            <div class="field">
              <label for="b-subj">Subject Focus *</label>
              <input id="b-subj" type="text" [(ngModel)]="subjectFocus" name="subjectFocus" required
                placeholder="e.g. Maths & Science Prelim Prep">
            </div>
            <div class="field">
              <label for="b-fac">Assigned Mentor</label>
              <select id="b-fac" [(ngModel)]="facultyName" name="facultyName">
                @for (f of faculty; track f.id) {
                  <option [value]="f.name">{{ f.name }} ({{ f.subject }})</option>
                }
              </select>
            </div>
            <div class="two-col">
              <div class="field">
                <label for="b-sched">Schedule *</label>
                <input id="b-sched" type="text" [(ngModel)]="schedule" name="schedule" required
                  placeholder="Sat–Sun • 9:00 AM">
              </div>
              <div class="field">
                <label for="b-room">Classroom</label>
                <input id="b-room" type="text" [(ngModel)]="room" name="room" placeholder="Room 201">
              </div>
            </div>
            <div class="modal-actions">
              <button type="button" class="btn btn-outline" (click)="showModal.set(false)">Cancel</button>
              <button type="submit" class="btn btn-gradient">Save Batch</button>
            </div>
          </form>
        </div>
      </div>
    }
  `,
  styles: [`
    .batches-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
    }

    .batch-card {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .batch-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .batch-card h3 {
      margin: 0;
      font-size: 1.15rem;
    }

    .focus {
      color: var(--text-secondary);
      font-size: 0.88rem;
      margin: 0;
    }

    .details {
      display: grid;
      gap: 6px;
      font-size: 0.86rem;
      color: var(--text-primary);
    }

    .details i {
      width: 18px;
      color: var(--erp-primary);
    }

    .cap-box {
      margin-top: auto;
      padding-top: 10px;
      border-top: 1px solid var(--border-color);
    }

    .cap-top {
      display: flex;
      justify-content: space-between;
      font-size: 0.84rem;
      margin-bottom: 6px;
    }

    .cap-track {
      height: 8px;
      background: #e2e8f0;
      border-radius: 999px;
      overflow: hidden;
    }

    .cap-fill {
      height: 100%;
      background: var(--gradient-primary);
    }

    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.6);
      display: grid;
      place-items: center;
      padding: 16px;
      z-index: 2000;
    }

    .modal-box {
      background: #ffffff;
      border-radius: 16px;
      padding: 24px;
      width: 100%;
      max-width: 480px;
    }

    .two-col {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
    }

    .field {
      margin-top: 12px;
    }

    .field label {
      display: block;
      font-size: 0.82rem;
      font-weight: 600;
      margin-bottom: 5px;
    }

    .field input,
    .field select {
      width: 100%;
      padding: 9px 11px;
      border: 1px solid var(--border-color);
      border-radius: 8px;
      font-family: inherit;
    }

    .modal-actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      margin-top: 18px;
    }
  `]
})
export class BatchList {
  private erpStore = inject(ErpStoreService);
  private data = inject(AcademyDataService);
  private toast = inject(ToastService);

  faculty = this.data.faculty;
  showModal = signal(false);

  name = '';
  grade = '10th';
  capacity = 20;
  subjectFocus = '';
  facultyName = this.faculty[0].name;
  schedule = '';
  room = 'Room 201 (Kakde Plaza)';

  enrichedBatches = computed(() =>
    this.erpStore.batches().map(batch => {
      const enrolled = this.erpStore.getBatchEnrolledCount(batch.name);
      const pct = Math.min(100, Math.round((enrolled / batch.capacity) * 100));
      return { ...batch, enrolled, pct };
    })
  );

  createBatch() {
    if (!this.name.trim() || !this.subjectFocus.trim() || !this.schedule.trim()) return;
    this.erpStore.addBatch({
      name: this.name.trim(),
      grade: this.grade,
      subjectFocus: this.subjectFocus.trim(),
      facultyName: this.facultyName,
      schedule: this.schedule.trim(),
      room: this.room.trim() || 'Room 201',
      capacity: this.capacity || 20,
      status: 'Active'
    });
    this.toast.show(`Batch "${this.name}" created.`, 'success', 'Batch Added');
    this.name = '';
    this.subjectFocus = '';
    this.schedule = '';
    this.showModal.set(false);
  }
}
