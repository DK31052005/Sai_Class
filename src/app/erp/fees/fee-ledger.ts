import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ErpStoreService, FeeRecord } from '../../services/erp-store.service';
import { ToastService } from '../../shared/toast.service';

@Component({
  selector: 'app-fee-ledger',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="erp-page-header">
      <div>
        <h1>Fee Ledger &amp; Receipts</h1>
        <p class="subtitle">Track student installments, record payments, and generate instant fee receipts.</p>
      </div>
      <div class="fee-kpis">
        <span class="status-badge paid">Collected: ₹{{ collected() | number }}</span>
        <span class="status-badge pending">Pending: ₹{{ pending() | number }}</span>
      </div>
    </div>

    <div class="filter-strip glass-card">
      @for (tab of tabs; track tab) {
        <button type="button" class="tab-btn" [class.active]="statusFilter() === tab" (click)="statusFilter.set(tab)">
          {{ tab }}
        </button>
      }
    </div>

    <div class="erp-table-wrap">
      <table class="erp-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Batch</th>
            <th>Total Fee</th>
            <th>Paid</th>
            <th>Balance</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          @for (fee of filteredFees(); track fee.id) {
            @let due = fee.totalFee - fee.paidAmount;
            @let st = fee.paidAmount >= fee.totalFee ? 'Paid' : fee.paidAmount > 0 ? 'Partial' : 'Pending';
            <tr>
              <td>
                <strong>{{ fee.studentName }}</strong>
                <small class="sub">{{ fee.studentId }} • {{ fee.paymentMode }}</small>
              </td>
              <td>{{ fee.batch }}</td>
              <td>₹{{ fee.totalFee | number }}</td>
              <td class="paid-text">₹{{ fee.paidAmount | number }}</td>
              <td>₹{{ due | number }}</td>
              <td>
                <span class="status-badge" [class.paid]="st === 'Paid'" [class.partial]="st === 'Partial'"
                  [class.pending]="st === 'Pending'">
                  {{ st }}
                </span>
              </td>
              <td>
                <div class="btn-row">
                  @if (due > 0) {
                    <button type="button" class="btn btn-primary btn-xs" (click)="openPaymentModal(fee)">
                      Collect Fee
                    </button>
                  }
                  @if (fee.paidAmount > 0) {
                    <button type="button" class="erp-icon-btn" title="View Receipt" (click)="receiptItem.set(fee)">
                      <i class="fa-solid fa-receipt"></i>
                    </button>
                  }
                </div>
              </td>
            </tr>
          }
        </tbody>
      </table>
    </div>

    @if (payingRecord(); as rec) {
      <div class="modal-backdrop" (click)="payingRecord.set(null)">
        <div class="modal-box" (click)="$event.stopPropagation()">
          <h3>Record Fee Payment</h3>
          <p class="sub">{{ rec.studentName }} • Balance Due: ₹{{ rec.totalFee - rec.paidAmount | number }}</p>
          <form (ngSubmit)="submitPayment()">
            <div class="field">
              <label for="pay-amt">Amount (₹)</label>
              <input id="pay-amt" type="number" min="500" [max]="rec.totalFee - rec.paidAmount"
                [(ngModel)]="paymentAmount" name="amount" required>
            </div>
            <div class="field">
              <label for="pay-mode">Payment Mode</label>
              <select id="pay-mode" [(ngModel)]="paymentMode" name="mode">
                <option value="UPI">UPI / GPay / PhonePe</option>
                <option value="Cash">Cash</option>
                <option value="Bank Transfer">Bank Transfer / NEFT</option>
                <option value="Card">Debit / Credit Card</option>
              </select>
            </div>
            <div class="modal-actions">
              <button type="button" class="btn btn-outline" (click)="payingRecord.set(null)">Cancel</button>
              <button type="submit" class="btn btn-gradient">Confirm Payment</button>
            </div>
          </form>
        </div>
      </div>
    }

    @if (receiptItem(); as r) {
      <div class="modal-backdrop" (click)="receiptItem.set(null)">
        <div class="modal-box receipt-box" (click)="$event.stopPropagation()">
          <div class="receipt-head">
            <strong>SAI CLASSES — FEE RECEIPT</strong>
            <span>{{ r.receiptNo || 'SC-2026' }}</span>
          </div>
          <p class="sub">Shop No. 237, 2nd Floor, Kakde Plaza, Karvenagar, Pune 411052</p>
          <hr>
          <div class="r-row"><span>Student:</span><strong>{{ r.studentName }} ({{ r.studentId }})</strong></div>
          <div class="r-row"><span>Batch:</span><strong>{{ r.batch }}</strong></div>
          <div class="r-row"><span>Mode:</span><strong>{{ r.paymentMode }}</strong></div>
          <div class="r-row"><span>Date:</span><strong>{{ r.lastPaymentDate }}</strong></div>
          <div class="r-row total"><span>Total Paid:</span><strong>₹{{ r.paidAmount | number }}</strong></div>
          <div class="r-row"><span>Balance Remaining:</span><strong>₹{{ r.totalFee - r.paidAmount | number }}</strong></div>
          <div class="modal-actions">
            <button type="button" class="btn btn-primary" (click)="receiptItem.set(null)">Close</button>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .fee-kpis {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }

    .filter-strip {
      display: flex;
      gap: 10px;
      padding: 12px 16px;
      margin-bottom: 18px;
      flex-wrap: wrap;
    }

    .tab-btn {
      padding: 8px 16px;
      border-radius: 999px;
      border: 1px solid var(--border-color);
      background: #ffffff;
      font-family: inherit;
      font-weight: 600;
      cursor: pointer;
    }

    .tab-btn.active {
      background: var(--navy-900);
      color: #ffffff;
      border-color: var(--navy-900);
    }

    .sub {
      display: block;
      font-size: 0.8rem;
      color: var(--text-secondary);
    }

    .paid-text {
      color: #047857;
      font-weight: 700;
    }

    .btn-row {
      display: flex;
      gap: 8px;
      align-items: center;
    }

    .btn-xs {
      padding: 7px 12px;
      font-size: 0.8rem;
    }

    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.6);
      display: grid;
      place-items: center;
      padding: 16px;
      z-index: 2100;
    }

    .modal-box {
      background: #ffffff;
      border-radius: 16px;
      padding: 24px;
      width: 100%;
      max-width: 430px;
    }

    .field {
      margin-top: 14px;
    }

    .field label {
      display: block;
      font-size: 0.84rem;
      font-weight: 600;
      margin-bottom: 5px;
    }

    .field input,
    .field select {
      width: 100%;
      padding: 10px;
      border-radius: 8px;
      border: 1px solid var(--border-color);
      font-family: inherit;
    }

    .modal-actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      margin-top: 18px;
    }

    .receipt-head {
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: var(--navy-900);
      margin-bottom: 4px;
    }

    .receipt-box hr {
      border: 0;
      border-top: 1px dashed var(--border-color);
      margin: 14px 0;
    }

    .r-row {
      display: flex;
      justify-content: space-between;
      padding: 6px 0;
      font-size: 0.9rem;
    }

    .r-row.total {
      border-top: 1px solid var(--border-color);
      margin-top: 8px;
      padding-top: 10px;
      font-size: 1rem;
      color: #047857;
    }
  `]
})
export class FeeLedger {
  private erpStore = inject(ErpStoreService);
  private toast = inject(ToastService);

  readonly tabs: Array<'All' | 'Paid' | 'Partial' | 'Pending'> = ['All', 'Paid', 'Partial', 'Pending'];
  statusFilter = signal<'All' | 'Paid' | 'Partial' | 'Pending'>('All');

  collected = this.erpStore.totalRevenueCollected;
  pending = this.erpStore.totalFeePending;

  payingRecord = signal<FeeRecord | null>(null);
  receiptItem = signal<FeeRecord | null>(null);
  paymentAmount = 0;
  paymentMode: FeeRecord['paymentMode'] = 'UPI';

  filteredFees = computed(() => {
    const filter = this.statusFilter();
    return this.erpStore.fees().filter(f => {
      const status = f.paidAmount >= f.totalFee ? 'Paid' : f.paidAmount > 0 ? 'Partial' : 'Pending';
      return filter === 'All' || status === filter;
    });
  });

  openPaymentModal(rec: FeeRecord) {
    this.payingRecord.set(rec);
    this.paymentAmount = rec.totalFee - rec.paidAmount;
    this.paymentMode = 'UPI';
  }

  submitPayment() {
    const rec = this.payingRecord();
    if (!rec || this.paymentAmount <= 0) return;
    const updated = this.erpStore.recordFeePayment(rec.id, this.paymentAmount, this.paymentMode);
    this.payingRecord.set(null);
    if (updated) {
      this.toast.show(
        `Recorded ₹${this.paymentAmount.toLocaleString('en-IN')} from ${updated.studentName}.`,
        'success',
        'Payment Saved'
      );
    }
  }
}
