import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student';
import { AttendanceStatus, ErpStoreService } from '../../services/erp-store.service';
import { ToastService } from '../../shared/toast.service';

@Component({
  selector: 'app-attendance-tracker',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="erp-page-header">
      <div>
        <h1>Daily Attendance Tracker</h1>
        <p class="subtitle">Record student attendance per batch with instant rate calculation.</p>
      </div>
      <button type="button" class="btn btn-gradient" (click)="markAllPresent()" [disabled]="batchStudents().length === 0">
        <i class="fa-solid fa-check-double"></i> Mark All Present
      </button>
    </div>

    <div class="controls-card glass-card">
      <div class="control-field">
        <label for="att-date">Session Date</label>
        <input id="att-date" type="date" [ngModel]="selectedDate()" (ngModelChange)="selectedDate.set($event)">
      </div>

      <div class="control-field">
        <label for="att-batch">Select Batch</label>
        <select id="att-batch" [ngModel]="selectedBatch()" (ngModelChange)="selectedBatch.set($event)">
          <option value="ALL">All Active Batches</option>
          @for (b of batches(); track b.id) {
            <option [value]="b.name">{{ b.name }}</option>
          }
        </select>
      </div>

      <div class="summary-pills">
        <span class="status-badge present">Present: {{ counts().present }}</span>
        <span class="status-badge late">Late: {{ counts().late }}</span>
        <span class="status-badge absent">Absent: {{ counts().absent }}</span>
      </div>
    </div>

    <div class="erp-table-wrap">
      <table class="erp-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Batch</th>
            <th>Current Status</th>
            <th>Mark Roll Call</th>
          </tr>
        </thead>
        <tbody>
          @for (student of batchStudents(); track student.id) {
            @let status = getStatus(student.id);
            <tr>
              <td>
                <div class="student-cell">
                  <img [src]="student.avatarUrl" [alt]="student.name">
                  <div>
                    <strong>{{ student.name }}</strong>
                    <small>{{ student.id }}</small>
                  </div>
                </div>
              </td>
              <td>{{ student.batch }}</td>
              <td>
                <span class="status-badge" [class.present]="status === 'Present'" [class.late]="status === 'Late'"
                  [class.absent]="status === 'Absent'">
                  {{ status }}
                </span>
              </td>
              <td>
                <div class="pill-actions">
                  @for (opt of statuses; track opt) {
                    <button type="button" class="mark-btn" [class.active]="status === opt"
                      (click)="setStatus(student.id, opt)">
                      {{ opt }}
                    </button>
                  }
                </div>
              </td>
            </tr>
          } @empty {
            <tr>
              <td colspan="4" class="empty-msg">No active students in this batch.</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .controls-card {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      flex-wrap: wrap;
      gap: 16px;
      margin-bottom: 20px;
      padding: 18px 22px;
    }

    .control-field label {
      display: block;
      font-size: 0.8rem;
      font-weight: 600;
      margin-bottom: 5px;
      color: var(--text-secondary);
    }

    .control-field input,
    .control-field select {
      padding: 9px 12px;
      border-radius: 9px;
      border: 1px solid var(--border-color);
      background: var(--bg-primary);
      font-family: inherit;
    }

    .summary-pills {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      margin-left: auto;
    }

    .student-cell {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .student-cell img {
      width: 36px;
      height: 36px;
      border-radius: 50%;
    }

    .student-cell strong {
      display: block;
    }

    .student-cell small {
      color: var(--text-secondary);
    }

    .pill-actions {
      display: flex;
      gap: 6px;
    }

    .mark-btn {
      padding: 6px 12px;
      border-radius: 8px;
      border: 1px solid var(--border-color);
      background: #ffffff;
      font-family: inherit;
      font-size: 0.82rem;
      font-weight: 600;
      cursor: pointer;
    }

    .mark-btn.active {
      background: var(--navy-900);
      color: #ffffff;
      border-color: var(--navy-900);
    }

    .empty-msg {
      text-align: center;
      padding: 36px !important;
      color: var(--text-secondary);
    }
  `]
})
export class AttendanceTracker {
  private studentService = inject(StudentService);
  private erpStore = inject(ErpStoreService);
  private toast = inject(ToastService);

  readonly statuses: AttendanceStatus[] = ['Present', 'Late', 'Absent'];
  batches = this.erpStore.batches;

  selectedDate = signal(new Date().toISOString().split('T')[0]);
  selectedBatch = signal('ALL');

  batchStudents = computed(() => {
    const batch = this.selectedBatch();
    return this.studentService
      .students()
      .filter(s => s.status === 'Active' && (batch === 'ALL' || s.batch === batch));
  });

  counts = computed(() => {
    let present = 0;
    let late = 0;
    let absent = 0;
    for (const s of this.batchStudents()) {
      const st = this.getStatus(s.id);
      if (st === 'Present') present++;
      else if (st === 'Late') late++;
      else absent++;
    }
    return { present, late, absent };
  });

  getStatus(studentId: string): AttendanceStatus {
    return this.erpStore.getAttendanceStatus(this.selectedDate(), this.selectedBatch(), studentId);
  }

  setStatus(studentId: string, status: AttendanceStatus) {
    this.erpStore.setAttendanceStatus(this.selectedDate(), this.selectedBatch(), studentId, status);
  }

  markAllPresent() {
    const ids = this.batchStudents().map(s => s.id);
    this.erpStore.markBatchAllPresent(this.selectedDate(), this.selectedBatch(), ids);
    this.toast.show(`Marked ${ids.length} students Present for ${this.selectedDate()}.`, 'success');
  }
}
