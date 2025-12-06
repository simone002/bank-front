import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="table-container">
      <h2>Storico Transazioni</h2>
      <table>
        <thead>
          <tr>
            <th>Data</th>
            <th>Tipo</th>
            <th>Importo</th>
            <th>Saldo dopo</th>
            <th>Dettagli</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let t of transactions">
            <td>{{ t.timestamp | date:'dd/MM/yyyy HH:mm' }}</td>
            <td>{{ t.type }}</td>
            <td [style.color]="t.amount > 0 ? 'green' : 'red'">
              {{ t.amount | currency:'EUR' }}
            </td>
            <td>{{ t.balanceAfter | currency:'EUR' }}</td>
            <td>{{ t.details || '-' }}</td>
          </tr>
        </tbody>
      </table>
      
      <p *ngIf="transactions.length === 0">Nessuna transazione trovata.</p>
    </div>
  `
})
export class TransactionsComponent implements OnInit {
  transactions: any[] = [];

  constructor(private api: ApiService) {}

  ngOnInit() {
    const userId = Number(localStorage.getItem('userId'));
    this.api.getTransactions(userId).subscribe({
      next: (res) => this.transactions = res,
      error: (err) => console.error(err)
    });
  }
}