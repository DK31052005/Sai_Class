import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { StudentService } from '../../services/student';
import { ErpStoreService } from '../../services/erp-store.service';
import { AcademyDataService } from '../../services/academy-data.service';
import { ToastService } from '../../shared/toast.service';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  private studentService = inject(StudentService);
  private erpStore = inject(ErpStoreService);
  private data = inject(AcademyDataService);
  private toast = inject(ToastService);
  private router = inject(Router);

  students = this.studentService.students;
  batches = this.erpStore.batches;
  inquiries = this.erpStore.inquiries;
  activities = this.erpStore.activities;
  notices = this.erpStore.notices;

  totalStudents = computed(() => this.students().length);
  activeStudents = this.erpStore.activeStudentCount;
  activeBatches = computed(() => this.batches().length);
  facultyCount = this.data.faculty.length;
  revenueCollected = this.erpStore.totalRevenueCollected;
  pendingFees = this.erpStore.totalFeePending;

  batchUtilization = computed(() =>
    this.batches().map(batch => {
      const enrolled = this.erpStore.getBatchEnrolledCount(batch.name);
      const pct = Math.min(100, Math.round((enrolled / batch.capacity) * 100));
      return { ...batch, enrolled, pct };
    })
  );

  showNoticeModal = signal(false);
  noticeTitle = '';
  noticeAudience = 'All Batches (Class 5–12)';
  noticeMessage = '';

  admitInquiry(id: string) {
    const student = this.erpStore.admitInquiryAsStudent(id);
    if (student) {
      this.toast.show(
        `${student.name} (${student.id}) admitted to ${student.batch}!`,
        'success',
        'Student Enrolled'
      );
    }
  }

  openNoticeModal() {
    this.showNoticeModal.set(true);
  }

  submitNotice() {
    if (!this.noticeTitle.trim() || !this.noticeMessage.trim()) return;
    this.erpStore.publishNotice(
      this.noticeTitle.trim(),
      this.noticeAudience,
      this.noticeMessage.trim()
    );
    this.toast.show('Notice published to batch feed!', 'success', 'Notice Sent');
    this.noticeTitle = '';
    this.noticeMessage = '';
    this.showNoticeModal.set(false);
  }

  exportStudentsCsv() {
    const rows = [
      ['ID', 'Name', 'Grade', 'Batch', 'Contact', 'Status', 'Enrollment Date'],
      ...this.students().map(s => [
        s.id,
        s.name,
        s.grade,
        s.batch,
        s.contactNumber,
        s.status,
        s.enrollmentDate
      ])
    ];
    const csv = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sai-classes-students-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    this.toast.show('Student directory exported as CSV.', 'info', 'Export Complete');
  }

  navigateTo(path: string) {
    this.router.navigate([path]);
  }
}
