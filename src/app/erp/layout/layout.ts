import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { StudentService, createInitialsAvatar } from '../../services/student';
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

  isSidebarOpen = typeof window !== 'undefined' ? window.innerWidth > 820 : true;
  adminAvatar = createInitialsAvatar('Admin User', '#4f46e5');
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

  closeOnMobile() {
    if (typeof window !== 'undefined' && window.innerWidth <= 820) {
      this.isSidebarOpen = false;
    }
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
    this.closeOnMobile();
    this.router.navigate(path);
  }
}
