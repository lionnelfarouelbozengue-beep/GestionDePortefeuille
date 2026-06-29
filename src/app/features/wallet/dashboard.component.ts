import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BalanceStore } from '../../core/services/balance.store';
import { XofPipe } from '../../shared/pipes/xof.pipe';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, XofPipe],
  template: `
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold mb-8">Tableau de bord</h1>

      <!-- Solde -->
      <div class="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-8 mb-8 shadow-lg">
        <h2 class="text-xl opacity-80">Solde disponible</h2>
        <div class="text-5xl font-bold mt-2">{{ balanceStore.balance() | xof }}</div>
      </div>

      <!-- Actions Rapides -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <a routerLink="/transfer"
           class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center">
          <div class="text-4xl mb-2">💸</div>
          <h3 class="font-semibold">Transfert</h3>
          <p class="text-sm text-gray-600">Envoyer de l'argent</p>
        </a>

        <a routerLink="/bills/current"
           class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center">
          <div class="text-4xl mb-2">📄</div>
          <h3 class="font-semibold">Payer factures</h3>
          <p class="text-sm text-gray-600">Régler vos factures</p>
        </a>

        <a routerLink="/transactions"
           class="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center">
          <div class="text-4xl mb-2">📊</div>
          <h3 class="font-semibold">Historique</h3>
          <p class="text-sm text-gray-600">Voir vos transactions</p>
        </a>
      </div>

      <!-- Graphiques simplifiés -->
      <div class="bg-white rounded-lg shadow-md p-6">
        <h3 class="text-lg font-semibold mb-4">Activité récente</h3>
        <div class="h-48 flex items-center justify-center text-gray-500">
          Graphique des dépenses et revenus (à implémenter avec Chart.js)
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  balanceStore = inject(BalanceStore);
  authService = inject(AuthService);

  ngOnInit() {
    const phone = this.authService.getUser()?.phone;
    if (phone) {
      this.balanceStore.refresh(phone);
    }
  }
}