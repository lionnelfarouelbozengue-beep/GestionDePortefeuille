import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { BalanceStore } from './core/services/balance.store';
import { XofPipe } from './shared/pipes/xof.pipe';
import { ToastComponent } from './shared/components/toast/toast.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, XofPipe, ToastComponent],
  template: `
    @if (store.currentPhone()) {
      <header>
        <span class="logo">BadWallet</span>
        <nav>
          @if (store.currentRole() === 'CLIENT') {
            <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
            <a routerLink="/transfer" routerLinkActive="active">Transfert</a>
            <a routerLink="/bills/current" routerLinkActive="active">Factures</a>
            <a routerLink="/transactions" routerLinkActive="active">Historique</a>
          }
          @if (store.currentRole() === 'AGENT') {
            <a routerLink="/admin/wallets" routerLinkActive="active">Portefeuilles</a>
            <a routerLink="/admin/wallets/create" routerLinkActive="active">Créer</a>
            <a routerLink="/admin/wallets/search" routerLinkActive="active">Recherche</a>
            <a routerLink="/admin/deposit" routerLinkActive="active">Dépôt</a>
            <a routerLink="/admin/withdraw" routerLinkActive="active">Retrait</a>
          }
        </nav>
        <div class="header-right">
          @if (store.currentRole() === 'CLIENT') {
            <span class="balance">{{ store.balance() | xof }}</span>
          }
          <button class="logout" (click)="logout()">Déconnexion</button>
        </div>
      </header>
    }
    <main>
      <router-outlet />
    </main>
    <app-toast />
  `,
  styles: [`
    header {
      display: flex; align-items: center; gap: 1.5rem;
      padding: 1rem 2rem; background: #4f46e5; color: white;
      box-shadow: 0 2px 8px rgba(0,0,0,.15);
    }
    .logo { font-size: 1.25rem; font-weight: 700; margin-right: auto; }
    nav { display: flex; gap: 1rem; }
    nav a { color: rgba(255,255,255,.8); text-decoration: none; font-size: .95rem; }
    nav a.active, nav a:hover { color: white; font-weight: 600; }
    .header-right { display: flex; align-items: center; gap: 1rem; margin-left: auto; }
    .balance { font-weight: 700; font-size: 1.1rem; }
    .logout {
      padding: .4rem .9rem; background: rgba(255,255,255,.15);
      border: 1px solid rgba(255,255,255,.3); border-radius: 6px;
      color: white; cursor: pointer; font-size: .875rem;
    }
    main { min-height: calc(100vh - 60px); background: #f8fafc; }
  `]
})
export class AppComponent {
  store = inject(BalanceStore);

  logout() {
    this.store.clear();
  }
}