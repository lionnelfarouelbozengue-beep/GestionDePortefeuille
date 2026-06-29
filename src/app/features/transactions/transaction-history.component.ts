import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WalletApiService } from '../../core/services/wallet-api.service';
import { AuthService } from '../../core/services/auth.service';
import { XofPipe } from '../../shared/pipes/xof.pipe';
import { PhonePipe } from '../../shared/pipes/phone.pip';
import { Transaction } from '../../shared/models/wallet.model';

@Component({
  selector: 'app-transaction-history',
  standalone: true,
  imports: [CommonModule, FormsModule, XofPipe, PhonePipe],
  template: `
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold mb-8">Historique des transactions</h1>

      <!-- Filtres -->
      <div class="bg-white rounded-lg shadow-md p-4 mb-6 flex flex-wrap gap-4">
        <div class="flex-1 min-w-[200px]">
          <label class="block text-sm font-medium mb-1">Date début</label>
          <input
            type="date"
            [(ngModel)]="filters.startDate"
            (change)="applyFilters()"
            class="w-full px-3 py-2 border rounded-lg"
          >
        </div>
        <div class="flex-1 min-w-[200px]">
          <label class="block text-sm font-medium mb-1">Date fin</label>
          <input
            type="date"
            [(ngModel)]="filters.endDate"
            (change)="applyFilters()"
            class="w-full px-3 py-2 border rounded-lg"
          >
        </div>
        <div class="flex-1 min-w-[200px]">
          <label class="block text-sm font-medium mb-1">Type</label>
          <select
            [(ngModel)]="filters.type"
            (change)="applyFilters()"
            class="w-full px-3 py-2 border rounded-lg"
          >
            <option value="">Tous</option>
            <option value="DEPOSIT">Dépôt</option>
            <option value="WITHDRAW">Retrait</option>
            <option value="TRANSFER">Transfert</option>
            <option value="PAYMENT">Paiement</option>
          </select>
        </div>
        <div class="flex items-end">
          <button
            (click)="clearFilters()"
            class="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg"
          >
            Réinitialiser
          </button>
        </div>
      </div>

      <!-- Tableau -->
      <div class="bg-white rounded-lg shadow-md overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Description</th>
                <th class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Montant</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Statut</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-200">
              <tr *ngIf="filteredTransactions.length === 0">
                <td colspan="5" class="px-6 py-4 text-center text-gray-500">
                  Aucune transaction trouvée
                </td>
              </tr>
              <tr *ngFor="let transaction of filteredTransactions">
                <td class="px-6 py-4 text-sm">{{ transaction.createdAt | date:'dd/MM/yyyy HH:mm' }}</td>
                <td class="px-6 py-4 text-sm">
                  <span class="px-2 py-1 rounded-full text-xs font-medium"
                        [class.bg-green-100]="transaction.type === 'DEPOSIT'"
                        [class.text-green-800]="transaction.type === 'DEPOSIT'"
                        [class.bg-red-100]="transaction.type === 'WITHDRAW' || transaction.type === 'PAYMENT'"
                        [class.text-red-800]="transaction.type === 'WITHDRAW' || transaction.type === 'PAYMENT'"
                        [class.bg-blue-100]="transaction.type === 'TRANSFER'"
                        [class.text-blue-800]="transaction.type === 'TRANSFER'">
                    {{ getTypeLabel(transaction.type) }}
                  </span>
                </td>
                <td class="px-6 py-4 text-sm">{{ transaction.description }}</td>
                <td class="px-6 py-4 text-sm text-right font-medium"
                    [class.text-green-600]="transaction.type === 'DEPOSIT'"
                    [class.text-red-600]="transaction.type === 'WITHDRAW' || transaction.type === 'PAYMENT'">
                  {{ transaction.amount | xof }}
                </td>
                <td class="px-6 py-4 text-sm">
                  <span class="px-2 py-1 rounded-full text-xs font-medium"
                        [class.bg-green-100]="transaction.status === 'COMPLETED'"
                        [class.text-green-800]="transaction.status === 'COMPLETED'"
                        [class.bg-yellow-100]="transaction.status === 'PENDING'"
                        [class.text-yellow-800]="transaction.status === 'PENDING'"
                        [class.bg-red-100]="transaction.status === 'FAILED'"
                        [class.text-red-800]="transaction.status === 'FAILED'">
                    {{ transaction.status }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `
})
export class TransactionHistoryComponent implements OnInit {
  private walletApi = inject(WalletApiService);
  private authService = inject(AuthService);

  transactions: Transaction[] = [];
  filteredTransactions: Transaction[] = [];
  filters = {
    startDate: '',
    endDate: '',
    type: ''
  };

  ngOnInit() {
    this.loadTransactions();
  }

  loadTransactions() {
    const phone = this.authService.getUser()?.phone;
    if (phone) {
      this.walletApi.getTransactions(phone).subscribe({
        next: (transactions) => {
          this.transactions = transactions;
          this.filteredTransactions = transactions;
        }
      });
    }
  }

  applyFilters() {
    this.filteredTransactions = this.transactions.filter(transaction => {
      const matchesDate = this.matchDate(transaction.createdAt);
      const matchesType = !this.filters.type || transaction.type === this.filters.type;
      return matchesDate && matchesType;
    });
  }

  matchDate(date: Date): boolean {
    const transactionDate = new Date(date);
    if (this.filters.startDate && transactionDate < new Date(this.filters.startDate)) {
      return false;
    }
    if (this.filters.endDate) {
      const endDate = new Date(this.filters.endDate);
      endDate.setHours(23, 59, 59);
      if (transactionDate > endDate) {
        return false;
      }
    }
    return true;
  }

  clearFilters() {
    this.filters = { startDate: '', endDate: '', type: '' };
    this.filteredTransactions = this.transactions;
  }

  getTypeLabel(type: string): string {
    const labels: { [key: string]: string } = {
      'DEPOSIT': 'Dépôt',
      'WITHDRAW': 'Retrait',
      'TRANSFER': 'Transfert',
      'PAYMENT': 'Paiement'
    };
    return labels[type] || type;
  }
}