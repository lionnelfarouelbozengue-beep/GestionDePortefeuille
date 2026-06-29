import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { BalanceStore } from '../../services/balance-store.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="login-wrapper">
      <div class="login-card">
        <h1>BadWallet</h1>
        <form [formGroup]="form" (ngSubmit)="submit()">
          <label>Numéro de téléphone</label>
          <input formControlName="phone" placeholder="771234567" />
          <label>Rôle</label>
          <select formControlName="role">
            <option value="CLIENT">Client</option>
            <option value="AGENT">Agent de guichet</option>
          </select>
          <button type="submit" [disabled]="form.invalid">Connexion</button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .login-wrapper {
      display: flex; align-items: center; justify-content: center;
      min-height: 100vh; background: #f1f5f9;
    }
    .login-card {
      background: white; padding: 2rem; border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,.1); width: 100%; max-width: 380px;
    }
    h1 { text-align: center; color: #4f46e5; margin-bottom: 1.5rem; }
    label { display: block; margin-bottom: .25rem; font-size: .875rem; color: #64748b; }
    input, select {
      width: 100%; padding: .625rem .875rem; border: 1px solid #e2e8f0;
      border-radius: 8px; margin-bottom: 1rem; font-size: 1rem; box-sizing: border-box;
    }
    button {
      width: 100%; padding: .75rem; background: #4f46e5; color: white;
      border: none; border-radius: 8px; font-size: 1rem; cursor: pointer;
    }
    button:disabled { background: #a5b4fc; cursor: not-allowed; }
  `]
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private store = inject(BalanceStore);

  form = this.fb.group({
    phone: ['', [Validators.required, Validators.pattern(/^\d{9}$/)]],
    role: ['CLIENT', Validators.required]
  });

  submit() {
    if (this.form.invalid) return;
    const { phone, role } = this.form.value;
    this.store.setSession(phone!, role as 'CLIENT' | 'AGENT');
    if (role === 'AGENT') {
      this.router.navigate(['/admin/wallets']);
    } else {
      this.router.navigate(['/dashboard']);
    }
  }
}