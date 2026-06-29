import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { WalletApiService } from '../../services/wallet-api.service';
import { ToastService } from '../../shared/components/toast/toast.service';

@Component({
  selector: 'app-deposit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="page">
      <h2>Dépôt</h2>
      <form [formGroup]="form" (ngSubmit)="submit()">
        <label>ID du portefeuille</label>
        <input formControlName="walletId" placeholder="ID du portefeuille" />
        <label>Montant (XOF)</label>
        <input formControlName="amount" type="number" placeholder="10000" />
        <button type="submit" [disabled]="form.invalid || loading">
          {{ loading ? 'Dépôt en cours...' : 'Effectuer le dépôt' }}
        </button>
      </form>
    </div>
  `,
  styles: [`
    .page { padding: 2rem; max-width: 480px; margin: 0 auto; }
    label { display: block; margin-bottom: .25rem; font-size: .875rem; color: #64748b; }
    input {
      width: 100%; padding: .625rem .875rem; border: 1px solid #e2e8f0;
      border-radius: 8px; margin-bottom: 1rem; font-size: 1rem; box-sizing: border-box;
    }
    button {
      width: 100%; padding: .75rem; background: #22c55e; color: white;
      border: none; border-radius: 8px; font-size: 1rem; cursor: pointer;
    }
    button:disabled { background: #86efac; }
  `]
})
export class DepositComponent {
  private fb = inject(FormBuilder);
  private api = inject(WalletApiService);
  private toast = inject(ToastService);
  loading = false;

  form = this.fb.group({
    walletId: ['', Validators.required],
    amount: [null, [Validators.required, Validators.min(1)]]
  });

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.api.deposit(this.form.value.walletId!, { amount: this.form.value.amount! }).subscribe({
      next: () => {
        this.toast.success('Dépôt effectué avec succès !');
        this.form.reset();
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }
}