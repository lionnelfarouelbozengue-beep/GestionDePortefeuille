import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from './toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-container">
      <div
        class="toast"
        *ngFor="let toast of toastService.toasts(); trackBy: trackById"
        [ngClass]="'toast-' + toast.type"
      >
        {{ toast.message }}
      </div>
    </div>
  `,
  styles: [`
    .toast-container {
      position: fixed;
      bottom: 1.5rem;
      right: 1.5rem;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: .5rem;
    }
    .toast {
      padding: .75rem 1.25rem;
      border-radius: 8px;
      color: white;
      font-size: .95rem;
      box-shadow: 0 4px 12px rgba(0,0,0,.15);
      animation: fadein .3s ease;
    }
    .toast-success { background: #22c55e; }
    .toast-error   { background: #ef4444; }
    .toast-info    { background: #3b82f6; }

    @keyframes fadein {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class ToastComponent {
  toastService = inject(ToastService);

  trackById(index: number, toast: any) {
    return toast.id;
  }
}