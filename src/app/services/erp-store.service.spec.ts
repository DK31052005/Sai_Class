import { TestBed } from '@angular/core/testing';
import { ErpStoreService } from './erp-store.service';
import { StudentService } from './student';

describe('ErpStoreService', () => {
  let erp: ErpStoreService;
  let students: StudentService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    erp = TestBed.inject(ErpStoreService);
    students = TestBed.inject(StudentService);
  });

  it('should admit a website inquiry into student directory and fee ledger', () => {
    const beforeStudents = students.getStudents().length;
    const beforeFees = erp.fees().length;

    const inquiry = erp.submitInquiry({
      name: 'Meera Kulkarni',
      phone: '+91 9822001122',
      standard: '10',
      preferredBatch: 'Morning Batch (7:00 AM)',
      source: 'Enrollment Modal'
    });

    const admitted = erp.admitInquiryAsStudent(inquiry.id);
    expect(admitted).toBeTruthy();
    expect(students.getStudents().length).toBe(beforeStudents + 1);
    expect(erp.fees().length).toBe(beforeFees + 1);
    expect(erp.inquiries().find(i => i.id === inquiry.id)?.status).toBe('Admitted');
  });

  it('should record fee payments and update collected revenue', () => {
    const pendingFee = erp.fees().find(f => f.paidAmount < f.totalFee)!;
    const prevRevenue = erp.totalRevenueCollected();

    erp.recordFeePayment(pendingFee.id, 3000, 'UPI');
    expect(erp.totalRevenueCollected()).toBe(prevRevenue + 3000);
  });

  it('should update attendance statuses per date and batch', () => {
    const first = students.getStudents()[0];
    erp.setAttendanceStatus('2026-12-17', first.batch, first.id, 'Late');
    expect(erp.getAttendanceStatus('2026-12-17', first.batch, first.id)).toBe('Late');
  });
});
