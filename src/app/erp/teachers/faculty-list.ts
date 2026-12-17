import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AcademyDataService } from '../../services/academy-data.service';
import { ErpStoreService } from '../../services/erp-store.service';

@Component({
  selector: 'app-faculty-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="erp-page-header">
      <div>
        <h1>Faculty Directory</h1>
        <p class="subtitle">Subject specialists, qualifications, and assigned batch load across Sai Classes.</p>
      </div>
      <span class="badge">{{ facultyCards().length }} Active Mentors</span>
    </div>

    <div class="faculty-grid">
      @for (member of facultyCards(); track member.id) {
        <article class="glass-card faculty-card">
          <div class="top-row">
            <img [src]="member.image" [alt]="member.name">
            <div>
              <span class="badge">{{ member.subject }}</span>
              <h3>{{ member.name }}</h3>
              <small>{{ member.qualification }}</small>
            </div>
          </div>

          <p class="spec">{{ member.specialization }}</p>

          <div class="meta-row">
            <span><i class="fa-solid fa-briefcase"></i> {{ member.experienceYears }} yrs exp</span>
            <span><i class="fa-solid fa-layer-group"></i> {{ member.liveBatchCount }} active batches</span>
          </div>
        </article>
      }
    </div>
  `,
  styles: [`
    .faculty-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
      gap: 20px;
    }

    .faculty-card {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .top-row {
      display: flex;
      align-items: center;
      gap: 14px;
    }

    .top-row img {
      width: 64px;
      height: 64px;
      border-radius: 16px;
      object-fit: cover;
      border: 2px solid var(--border-color);
    }

    .top-row h3 {
      margin: 4px 0 2px;
      font-size: 1.12rem;
    }

    .top-row small {
      color: var(--text-secondary);
      font-size: 0.82rem;
    }

    .spec {
      color: var(--text-secondary);
      font-size: 0.9rem;
      margin: 0;
    }

    .meta-row {
      display: flex;
      justify-content: space-between;
      padding-top: 12px;
      border-top: 1px solid var(--border-color);
      font-size: 0.84rem;
      font-weight: 600;
      color: var(--navy-900);
    }

    .meta-row i {
      color: var(--erp-primary);
      margin-right: 4px;
    }
  `]
})
export class FacultyList {
  private data = inject(AcademyDataService);
  private erpStore = inject(ErpStoreService);

  facultyCards = computed(() =>
    this.data.faculty.map(member => {
      const liveBatchCount =
        this.erpStore.batches().filter(b => b.facultyName === member.name).length ||
        member.assignedBatches;
      return { ...member, liveBatchCount };
    })
  );
}
