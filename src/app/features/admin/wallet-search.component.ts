import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { WalletApiService } from '../../services/wallet-api.service';
import { Wallet } from '../../models/wallet.model';
import { XofPipe } from '../../shared/pipes/xof.pipe';

@Component({
  selector: 'app-wallet-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, XofPipe],
  template: `
    <div class="page">
      <h2>Recherche de client</h2>

      <form [formGroup]="form" (ngSubmit)="search()">
        <input formControlName="phone" placeholder="Numéro de téléphone" />

        <button type="submit" [disabled]="form.invalid">
          Rechercher
        </button>
      </form>

      <div *ngIf="wallet" class="result-card">
        <p><strong>Nom :</strong> {{ wallet.name }}</p>
        <p><strong>Téléphone :</strong> {{ wallet.phone }}</p>
        <p><strong>Solde :</strong> {{ wallet.balance | xof }}</p>
      </div>

      <p class="error" *ngIf="notFound">
        Aucun portefeuille trouvé pour ce numéro.
      </p>
    </div>
  `,
  styles: [`
    .page {
      padding: 2rem;
      max-width: 480px;
      margin: 0 auto;
    }
    form {
      display: flex;
      gap: .75rem;
      margin-bottom: 1.5rem;
    }
    input {
      flex: 1;
      padding: .625rem .875rem;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      font-size: 1rem;
    }
    button {
      padding: .625rem 1.25rem;
      background: #4f46e5;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
    }
    .result-card {
      padding: 1.25rem;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      background: #f8fafc;
    }
    .error {
      color: #ef4444;
    }
  `]
})
export class WalletSearchComponent {
  private fb = inject(FormBuilder);
  private api = inject(WalletApiService);

  wallet: Wallet | null = null;
  notFound = false;

  form = this.fb.group({
    phone: ['', [Validators.required, Validators.pattern(/^\d{9}$/)]]
  });

  search() {
    this.wallet = null;
    this.notFound = false;

    this.api.getWalletByPhone(this.form.value.phone!).subscribe({
      next: w => {
        this.wallet = w;
      },
      error: () => {
        this.notFound = true;
      }
    });
  }
}