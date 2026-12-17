import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-stack" aria-live="polite" aria-atomic="true">
      @for (toast of toastService.toasts(); track toast.id) {
        <div class="toast-card" [class]="'toast-' + toast.type" role="status">
          <div class="toast-icon">
            @switch (toast.type) {
              @case ('success') { <i class="fa-solid fa-circle-check"></i> }
              @case ('info') { <i class="fa-solid fa-circle-info"></i> }
              @case ('warning') { <i class="fa-solid fa-triangle-exclamation"></i> }
              @case ('error') { <i class="fa-solid fa-circle-exclamation"></i> }
            }
          </div>
          <div class="toast-body">
            @if (toast.title) {
              <strong>{{ toast.title }}</strong>
            }
            <p>{{ toast.message }}</p>
          </div>
          <button type="button" class="toast-close" (click)="toastService.dismiss(toast.id)" aria-label="Dismiss notification">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
      }
    </div>
  `,
  styles: [`
    .toast-stack {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 12px;
      max-width: 380px;
      width: calc(100vw - 32px);
      pointer-events: none;
    }

    .toast-card {
      pointer-events: auto;
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 14px 16px;
      border-radius: 14px;
      background: #0f172a;
      color: #f8fafc;
      box-shadow: 0 14px 32px rgba(15, 23, 42, 0.28);
      border: 1px solid rgba(255, 255, 255, 0.1);
      animation: toastSlideIn 0.25s ease-out;
    }

    .toast-icon {
      font-size: 1.2rem;
      margin-top: 2px;
      flex-shrink: 0;
    }

    .toast-success .toast-icon { color: #34d399; }
    .toast-info .toast-icon { color: #60a5fa; }
    .toast-warning .toast-icon { color: #fbbf24; }
    .toast-error .toast-icon { color: #f87171; }

    .toast-body {
      flex: 1;
      font-size: 0.9rem;
      line-height: 1.45;
    }

    .toast-body strong {
      display: block;
      font-size: 0.92rem;
      margin-bottom: 2px;
    }

    .toast-body p {
      margin: 0;
      color: #cbd5e1;
    }

    .toast-close {
      background: none;
      border: none;
      color: #94a3b8;
      cursor: pointer;
      padding: 2px 4px;
      font-size: 0.95rem;
    }

    .toast-close:hover {
      color: #ffffff;
    }

    @keyframes toastSlideIn {
      from {
        opacity: 0;
        transform: translateY(14px) scale(0.96);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
  `]
})
export class ToastContainerComponent {
  toastService = inject(ToastService);
}
