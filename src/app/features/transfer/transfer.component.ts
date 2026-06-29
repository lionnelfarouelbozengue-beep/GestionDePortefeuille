import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { WalletApiService } from '../../services/wallet-api.service';
import { BalanceStore } from '../../core/services/balance.store';
import { ToastService } from '../../shared/components/toast/toast.service';

@Component({
  selector: 'app-transfer',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="page">
      <h2>Transfert d'argent</h2>

      <form [formGroup]="form" (ngSubmit)="submit()">

        <label>Numéro destinataire</label>
        <input formControlName="receiverPhone" placeholder="771234567" />

        <span
          class="error"
          *ngIf="form.get('receiverPhone')?.touched && form.get('receiverPhone')?.invalid"
        >
          Numéro invalide (9 chiffres requis)
        </span>

        <label>Montant (XOF)</label>
        <input formControlName="amount" type="number" placeholder="5000" />

        <span
          class="error"
          *ngIf="form.get('amount')?.touched && form.get('amount')?.invalid"
        >
          Montant invalide (minimum 1)
        </span>

        <label>Description</label>
        <input formControlName="description" placeholder="Optionnel" />

        <button type="submit" [disabled]="form.invalid || loading">
          {{ loading ? 'Envoi...' : 'Envoyer' }}
        </button>

      </form>
    </div>
  `,
  styles: [`
    .page { padding: 2rem; max-width: 480px; margin: 0 auto; }
    h2 { margin-bottom: 1.5rem; }
    label { display: block; margin-bottom: .25rem; font-size: .875rem; color: #64748b; }
    input {
      width: 100%; padding: .625rem .875rem; border: 1px solid #e2e8f0;
      border-radius: 8px; margin-bottom: 1rem; font-size: 1rem; box-sizing: border-box;
    }
    .error { color: #ef4444; font-size: .8rem; display: block; margin-top: -.75rem; margin-bottom: .75rem; }
    button {
      width: 100%; padding: .75rem; background: #4f46e5; color: white;
      border: none; border-radius: 8px; font-size: 1rem; cursor: pointer;
    }
    button:disabled { background: #a5b4fc; }
  `]
})
export class TransferComponent {
  private fb = inject(FormBuilder);
  private api = inject(WalletApiService);
  private store = inject(BalanceStore);
  private toast = inject(ToastService);

  loading = false;

  form = this.fb.group({
    receiverPhone: ['', [Validators.required, Validators.pattern(/^\d{9}$/)]],
    amount: [null, [Validators.required, Validators.min(1)]],
    description: ['']
  });

  submit() {
    if (this.form.invalid) return;

    this.loading = true;

    const payload = {
      senderPhone: this.store.currentPhone(),
      receiverPhone: this.form.value.receiverPhone!,
      amount: this.form.value.amount!,
      description: this.form.value.description || ''
    };

    this.api.transfer(payload).subscribe({
      next: () => {
        this.toast.success('Transfert effectué avec succès !');
        this.store.refresh();
        this.form.reset();
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }
}