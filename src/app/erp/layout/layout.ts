import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { StudentService } from '../../services/student';
import { ErpStoreService } from '../../services/erp-store.service';

@Component({
  selector: 'app-layout',
  imports: [CommonModule, FormsModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout {
  private studentService = inject(StudentService);
  private erpStore = inject(ErpStoreService);
  private router = inject(Router);

  isSidebarOpen = true;
  globalQuery = signal('');
  showNotifications = signal(false);

  unreadCount = this.erpStore.unreadInquiriesCount;
  inquiries = this.erpStore.inquiries;

  quickResults = computed(() => {
    const q = this.globalQuery().trim().toLowerCase();
    if (!q) return { students: [], batches: [] };
    return {
      students: this.studentService
        .students()
        .filter(s => s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q))
        .slice(0, 4),
      batches: this.erpStore
        .batches()
        .filter(b => b.name.toLowerCase().includes(q) || b.facultyName.toLowerCase().includes(q))
        .slice(0, 3)
    };
  });

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  toggleNotifications() {
    this.showNotifications.update(v => !v);
  }

  markAllRead() {
    this.erpStore.markInquiriesRead();
  }

  jumpToRoute(path: string[]) {
    this.globalQuery.set('');
    this.showNotifications.set(false);
    this.router.navigate(path);
  }
}
