import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { WalletApiService } from '../../services/wallet-api.service';
import { ToastService } from '../../shared/components/toast/toast.service';

@Component({
  selector: 'app-wallet-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="page">
      <h2>Créer un portefeuille</h2>
      <form [formGroup]="form" (ngSubmit)="submit()">
        <label>Nom complet</label>
        <input formControlName="name" placeholder="Ex: Moussa Diallo" />
        <label>Numéro de téléphone</label>
        <input formControlName="phone" placeholder="771234567" />
        <label>Email (optionnel)</label>
        <input formControlName="email" type="email" placeholder="exemple@mail.com" />
        <button type="submit" [disabled]="form.invalid || loading">
          {{ loading ? 'Création...' : 'Créer le portefeuille' }}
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
      width: 100%; padding: .75rem; background: #4f46e5; color: white;
      border: none; border-radius: 8px; font-size: 1rem; cursor: pointer;
    }
    button:disabled { background: #a5b4fc; }
  `]
})
export class WalletCreateComponent {
  private fb = inject(FormBuilder);
  private api = inject(WalletApiService);
  private toast = inject(ToastService);
  private router = inject(Router);
  loading = false;

  form = this.fb.group({
    name: ['', Validators.required],
    phone: ['', [Validators.required, Validators.pattern(/^\d{9}$/)]],
    email: ['']
  });

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.api.createWallet(this.form.value as any).subscribe({
      next: () => {
        this.toast.success('Portefeuille créé avec succès !');
        this.router.navigate(['/admin/wallets']);
      },
      error: () => { this.loading = false; }
    });
  }
}