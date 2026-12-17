import { Injectable, computed, inject, signal } from '@angular/core';
import { Student, StudentService } from './student';

export interface BatchItem {
  id: string;
  name: string;
  grade: string;
  subjectFocus: string;
  facultyName: string;
  schedule: string;
  room: string;
  capacity: number;
  status: 'Active' | 'Filling Fast' | 'Full';
}

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  grade: string;
  batch: string;
  totalFee: number;
  paidAmount: number;
  lastPaymentDate: string;
  paymentMode: 'UPI' | 'Cash' | 'Card' | 'Bank Transfer' | 'Pending';
  receiptNo?: string;
}

export type AttendanceStatus = 'Present' | 'Absent' | 'Late';

export interface AdmissionInquiry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  standard: string;
  preferredBatch: string;
  source: 'Enrollment Modal' | 'Contact Form' | 'Quiz Recommendation';
  message?: string;
  createdAt: string;
  status: 'New' | 'Contacted' | 'Admitted';
  unread: boolean;
}

export interface NoticeItem {
  id: string;
  title: string;
  audience: string;
  message: string;
  createdAt: string;
}

export interface ActivityEvent {
  id: string;
  kind: 'student' | 'fee' | 'attendance' | 'inquiry' | 'notice';
  title: string;
  detail: string;
  timeLabel: string;
}

const STORAGE_ERP_KEY = 'sai_classes_erp_state_v1';

interface PersistedErpState {
  batches: BatchItem[];
  fees: FeeRecord[];
  attendance: Record<string, Record<string, AttendanceStatus>>;
  inquiries: AdmissionInquiry[];
  notices: NoticeItem[];
  activities: ActivityEvent[];
}

@Injectable({
  providedIn: 'root'
})
export class ErpStoreService {
  private studentService = inject(StudentService);

  private defaultBatches: BatchItem[] = [
    {
      id: 'BAT-01',
      name: '8th Foundation',
      grade: '8th',
      subjectFocus: 'Maths, Science & Olympiad',
      facultyName: 'Mrs. Anjali Mehta',
      schedule: 'Mon–Fri • 4:30 PM – 6:15 PM',
      room: 'Room 201 (Kakde Plaza)',
      capacity: 18,
      status: 'Active'
    },
    {
      id: 'BAT-02',
      name: '9th Foundation',
      grade: '9th',
      subjectFocus: 'CBSE / ICSE Core PCM + English',
      facultyName: 'Dr. S. K. Gupta',
      schedule: 'Mon–Sat • 4:00 PM – 5:45 PM',
      room: 'Room 202 (Kakde Plaza)',
      capacity: 20,
      status: 'Active'
    },
    {
      id: 'BAT-03',
      name: '10th Science - Morning',
      grade: '10th',
      subjectFocus: 'Board Mastery (Maths & Science)',
      facultyName: 'Mrs. Anjali Mehta',
      schedule: 'Mon–Sat • 7:00 AM – 8:45 AM',
      room: 'Room 201 (Kakde Plaza)',
      capacity: 20,
      status: 'Filling Fast'
    },
    {
      id: 'BAT-04',
      name: '10th Science - Evening',
      grade: '10th',
      subjectFocus: 'Board Mastery (Maths & Science)',
      facultyName: 'Ms. Priya Singh',
      schedule: 'Mon–Sat • 5:30 PM – 7:15 PM',
      room: 'Room 203 (Kakde Plaza)',
      capacity: 20,
      status: 'Active'
    },
    {
      id: 'BAT-05',
      name: '11th Science',
      grade: '11th',
      subjectFocus: 'Physics, Chemistry & Maths',
      facultyName: 'Dr. S. K. Gupta',
      schedule: 'Daily • 7:30 AM – 9:30 AM',
      room: 'Lab Hall A',
      capacity: 18,
      status: 'Active'
    },
    {
      id: 'BAT-06',
      name: '12th Science - PCM',
      grade: '12th',
      subjectFocus: 'HSC/CBSE Boards + MHT-CET',
      facultyName: 'Dr. S. K. Gupta',
      schedule: 'Daily • 6:45 PM – 8:45 PM',
      room: 'Lab Hall A',
      capacity: 18,
      status: 'Filling Fast'
    }
  ];

  private defaultFees: FeeRecord[] = [
    {
      id: 'FEE-101',
      studentId: 'STU-001',
      studentName: 'Rahul Sharma',
      grade: '10th',
      batch: '10th Science - Morning',
      totalFee: 18000,
      paidAmount: 18000,
      lastPaymentDate: '2026-11-10',
      paymentMode: 'UPI',
      receiptNo: 'SC-2026-0411'
    },
    {
      id: 'FEE-102',
      studentId: 'STU-002',
      studentName: 'Priya Patel',
      grade: '12th',
      batch: '12th Science - PCM',
      totalFee: 28000,
      paidAmount: 15000,
      lastPaymentDate: '2026-12-02',
      paymentMode: 'Bank Transfer',
      receiptNo: 'SC-2026-0488'
    },
    {
      id: 'FEE-103',
      studentId: 'STU-003',
      studentName: 'Amit Singh',
      grade: '11th',
      batch: '11th Science',
      totalFee: 24000,
      paidAmount: 8000,
      lastPaymentDate: '2026-09-18',
      paymentMode: 'Cash',
      receiptNo: 'SC-2026-0302'
    },
    {
      id: 'FEE-104',
      studentId: 'STU-004',
      studentName: 'Neha Gupta',
      grade: '9th',
      batch: '9th Foundation',
      totalFee: 15000,
      paidAmount: 15000,
      lastPaymentDate: '2026-10-25',
      paymentMode: 'UPI',
      receiptNo: 'SC-2026-0395'
    },
    {
      id: 'FEE-105',
      studentId: 'STU-005',
      studentName: 'Aarav Kulkarni',
      grade: '10th',
      batch: '10th Science - Evening',
      totalFee: 18000,
      paidAmount: 12000,
      lastPaymentDate: '2026-12-05',
      paymentMode: 'UPI',
      receiptNo: 'SC-2026-0510'
    },
    {
      id: 'FEE-106',
      studentId: 'STU-006',
      studentName: 'Diya Deshmukh',
      grade: '8th',
      batch: '8th Foundation',
      totalFee: 12000,
      paidAmount: 0,
      lastPaymentDate: '-',
      paymentMode: 'Pending'
    }
  ];

  private defaultInquiries: AdmissionInquiry[] = [
    {
      id: 'INQ-01',
      name: 'Tanvi Joshi',
      phone: '+91 9823411220',
      email: 'tanvi.joshi@example.com',
      standard: '10',
      preferredBatch: 'Evening Batch (5:30 PM)',
      source: 'Enrollment Modal',
      message: 'Looking for 10th CBSE Maths & Science demo class this weekend.',
      createdAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
      status: 'New',
      unread: true
    },
    {
      id: 'INQ-02',
      name: 'Omkar Patil',
      phone: '+91 9766109822',
      standard: '12-science',
      preferredBatch: 'Morning Batch (7:30 AM)',
      source: 'Contact Form',
      message: 'Interested in 12th HSC Physics + MHT-CET guidance.',
      createdAt: new Date(Date.now() - 8 * 3600 * 1000).toISOString(),
      status: 'New',
      unread: true
    }
  ];

  private defaultNotices: NoticeItem[] = [
    {
      id: 'NOT-01',
      title: 'Sunday Board Prelim #4 Schedule',
      audience: 'Class 10 & Class 12',
      message: 'Full-syllabus Mathematics & Science test begins at 9:00 AM sharp in Rooms 201–203.',
      createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString()
    }
  ];

  private defaultActivities: ActivityEvent[] = [
    {
      id: 'ACT-1',
      kind: 'student',
      title: 'Aarav Kulkarni',
      detail: 'Enrolled in 10th Science - Evening Batch',
      timeLabel: '2 hours ago'
    },
    {
      id: 'ACT-2',
      kind: 'fee',
      title: 'Priya Patel',
      detail: 'Installment of ₹15,000 recorded via Bank Transfer',
      timeLabel: '5 hours ago'
    },
    {
      id: 'ACT-3',
      kind: 'inquiry',
      title: 'Tanvi Joshi',
      detail: 'Requested free demo class for Class 10 CBSE',
      timeLabel: 'Today'
    }
  ];

  private initial = this.loadState();

  batches = signal<BatchItem[]>(this.initial.batches);
  fees = signal<FeeRecord[]>(this.initial.fees);
  attendanceByDateBatch = signal<Record<string, Record<string, AttendanceStatus>>>(this.initial.attendance);
  inquiries = signal<AdmissionInquiry[]>(this.initial.inquiries);
  notices = signal<NoticeItem[]>(this.initial.notices);
  activities = signal<ActivityEvent[]>(this.initial.activities);

  unreadInquiriesCount = computed(() => this.inquiries().filter(i => i.unread).length);
  totalRevenueCollected = computed(() => this.fees().reduce((sum, f) => sum + f.paidAmount, 0));
  totalFeePending = computed(() =>
    this.fees().reduce((sum, f) => sum + Math.max(0, f.totalFee - f.paidAmount), 0)
  );
  activeStudentCount = computed(
    () => this.studentService.students().filter(s => s.status === 'Active').length
  );

  private loadState(): PersistedErpState {
    try {
      const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_ERP_KEY) : null;
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedErpState>;
        return {
          batches: parsed.batches?.length ? parsed.batches : this.defaultBatches,
          fees: parsed.fees?.length ? parsed.fees : this.defaultFees,
          attendance: parsed.attendance ?? {},
          inquiries: parsed.inquiries ?? this.defaultInquiries,
          notices: parsed.notices ?? this.defaultNotices,
          activities: parsed.activities?.length ? parsed.activities : this.defaultActivities
        };
      }
    } catch {
      // Fallback to defaults
    }
    return {
      batches: this.defaultBatches,
      fees: this.defaultFees,
      attendance: {},
      inquiries: this.defaultInquiries,
      notices: this.defaultNotices,
      activities: this.defaultActivities
    };
  }

  private saveState() {
    try {
      if (typeof localStorage !== 'undefined') {
        const snapshot: PersistedErpState = {
          batches: this.batches(),
          fees: this.fees(),
          attendance: this.attendanceByDateBatch(),
          inquiries: this.inquiries(),
          notices: this.notices(),
          activities: this.activities()
        };
        localStorage.setItem(STORAGE_ERP_KEY, JSON.stringify(snapshot));
      }
    } catch {
      // Ignore storage write errors
    }
  }

  getBatchEnrolledCount(batchName: string): number {
    return this.studentService.students().filter(s => s.batch === batchName && s.status === 'Active').length;
  }

  addBatch(batch: Omit<BatchItem, 'id'>): void {
    const nextNum = this.batches().length + 1;
    const item: BatchItem = {
      ...batch,
      id: `BAT-${String(nextNum).padStart(2, '0')}`
    };
    this.batches.update(list => [item, ...list]);
    this.pushActivity('student', item.name, `New batch created under ${item.facultyName}`);
    this.saveState();
  }

  recordFeePayment(feeId: string, amount: number, mode: FeeRecord['paymentMode']): FeeRecord | undefined {
    let updatedRecord: FeeRecord | undefined;
    const today = new Date().toISOString().split('T')[0];
    this.fees.update(list =>
      list.map(record => {
        if (record.id !== feeId) return record;
        const paidAmount = Math.min(record.totalFee, record.paidAmount + Math.max(0, amount));
        updatedRecord = {
          ...record,
          paidAmount,
          lastPaymentDate: today,
          paymentMode: mode,
          receiptNo: record.receiptNo || `SC-2026-${Math.floor(1000 + Math.random() * 9000)}`
        };
        return updatedRecord;
      })
    );
    if (updatedRecord) {
      this.pushActivity(
        'fee',
        updatedRecord.studentName,
        `Fee payment of ₹${amount.toLocaleString('en-IN')} via ${mode}`
      );
      this.saveState();
    }
    return updatedRecord;
  }

  ensureFeeRecordForStudent(student: Student, totalFee = 18000): void {
    const exists = this.fees().some(f => f.studentId === student.id);
    if (exists) return;
    const newFee: FeeRecord = {
      id: `FEE-${100 + this.fees().length + 1}`,
      studentId: student.id,
      studentName: student.name,
      grade: student.grade,
      batch: student.batch,
      totalFee,
      paidAmount: 0,
      lastPaymentDate: '-',
      paymentMode: 'Pending'
    };
    this.fees.update(list => [newFee, ...list]);
    this.saveState();
  }

  getAttendanceStatus(date: string, batchName: string, studentId: string): AttendanceStatus {
    const key = `${date}::${batchName}`;
    return this.attendanceByDateBatch()[key]?.[studentId] ?? 'Present';
  }

  setAttendanceStatus(date: string, batchName: string, studentId: string, status: AttendanceStatus): void {
    const key = `${date}::${batchName}`;
    this.attendanceByDateBatch.update(map => ({
      ...map,
      [key]: {
        ...(map[key] ?? {}),
        [studentId]: status
      }
    }));
    this.saveState();
  }

  markBatchAllPresent(date: string, batchName: string, studentIds: string[]): void {
    const key = `${date}::${batchName}`;
    const entries: Record<string, AttendanceStatus> = {};
    for (const id of studentIds) {
      entries[id] = 'Present';
    }
    this.attendanceByDateBatch.update(map => ({
      ...map,
      [key]: entries
    }));
    this.pushActivity('attendance', batchName, `Attendance marked for ${studentIds.length} students`);
    this.saveState();
  }

  submitInquiry(input: Omit<AdmissionInquiry, 'id' | 'createdAt' | 'status' | 'unread'>): AdmissionInquiry {
    const inquiry: AdmissionInquiry = {
      ...input,
      id: `INQ-${String(this.inquiries().length + 1).padStart(2, '0')}`,
      createdAt: new Date().toISOString(),
      status: 'New',
      unread: true
    };
    this.inquiries.update(list => [inquiry, ...list]);
    this.pushActivity('inquiry', inquiry.name, `New ${inquiry.source} inquiry for Class ${inquiry.standard}`);
    this.saveState();
    return inquiry;
  }

  markInquiriesRead(): void {
    this.inquiries.update(list => list.map(i => ({ ...i, unread: false })));
    this.saveState();
  }

  admitInquiryAsStudent(inquiryId: string): Student | null {
    const target = this.inquiries().find(i => i.id === inquiryId);
    if (!target) return null;

    const gradeMap: Record<string, { grade: string; batch: string; fee: number }> = {
      '5': { grade: '8th', batch: '8th Foundation', fee: 8000 },
      '6': { grade: '8th', batch: '8th Foundation', fee: 9000 },
      '7': { grade: '8th', batch: '8th Foundation', fee: 10000 },
      '8': { grade: '8th', batch: '8th Foundation', fee: 12000 },
      '9': { grade: '9th', batch: '9th Foundation', fee: 15000 },
      '10': { grade: '10th', batch: '10th Science - Morning', fee: 18000 },
      '11-science': { grade: '11th', batch: '11th Science', fee: 24000 },
      '12-science': { grade: '12th', batch: '12th Science - PCM', fee: 28000 }
    };

    const mapped = gradeMap[target.standard] ?? {
      grade: '10th',
      batch: '10th Science - Morning',
      fee: 18000
    };

    const newStudent = this.studentService.addStudent({
      name: target.name,
      grade: mapped.grade,
      batch: mapped.batch,
      contactNumber: target.phone,
      status: 'Active',
      enrollmentDate: new Date().toISOString().split('T')[0]
    });

    this.ensureFeeRecordForStudent(newStudent, mapped.fee);
    this.inquiries.update(list =>
      list.map(i => (i.id === inquiryId ? { ...i, status: 'Admitted', unread: false } : i))
    );
    this.pushActivity('student', newStudent.name, `Admitted from website inquiry into ${newStudent.batch}`);
    this.saveState();
    return newStudent;
  }

  publishNotice(title: string, audience: string, message: string): void {
    const notice: NoticeItem = {
      id: `NOT-${String(this.notices().length + 1).padStart(2, '0')}`,
      title,
      audience,
      message,
      createdAt: new Date().toISOString()
    };
    this.notices.update(list => [notice, ...list]);
    this.pushActivity('notice', title, `Notice sent to ${audience}`);
    this.saveState();
  }

  pushActivity(kind: ActivityEvent['kind'], title: string, detail: string): void {
    const item: ActivityEvent = {
      id: `ACT-${Date.now()}`,
      kind,
      title,
      detail,
      timeLabel: 'Just now'
    };
    this.activities.update(list => [item, ...list].slice(0, 12));
  }
}
