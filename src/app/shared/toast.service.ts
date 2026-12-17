import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  id: number;
  title?: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
}

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private counter = 0;
  toasts = signal<ToastMessage[]>([]);

  show(message: string, type: ToastMessage['type'] = 'success', title?: string, durationMs = 4000) {
    const id = ++this.counter;
    this.toasts.update(list => [...list, { id, title, message, type }]);
    if (durationMs > 0) {
      setTimeout(() => this.dismiss(id), durationMs);
    }
  }

  dismiss(id: number) {
    this.toasts.update(list => list.filter(item => item.id !== id));
  }
}
