import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';
import { RouterLink, Router } from '@angular/router'; // Importa Router

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <h2>Ciao {{ info?.username }}! 👋</h2> 
    
    <div *ngIf="info" style="background: white; padding: 20px; border-radius: 10px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);">
      <p style="font-size: 1.2em;">Saldo attuale: <strong style="color: green;">€ {{ info.balance }}</strong></p>
      <p>Il tuo IBAN: <strong style="background: #eee; padding: 5px; border-radius: 4px;">{{ info.iban }}</strong></p>
    </div>

    <h3>Nuova operazione</h3>
    <div class="form-group">
      <select [(ngModel)]="opType" style="padding: 10px; margin-right: 10px;">
        <option value="deposit">Deposito</option>
        <option value="withdraw">Prelievo</option>
      </select>
      
      <input type="number" [(ngModel)]="amount" placeholder="Importo" step="0.01">
      <button (click)="onConfirm()" style="margin-left: 10px;">Conferma</button>
    </div>

    <hr>
    <h3>Trasferimento</h3>
    <a routerLink="/transfer">➡️ Vai alla pagina trasferimenti</a>
    <p *ngIf="message" [class.error]="isError" class="flash">{{ message }}</p>
  `
})
export class DashboardComponent implements OnInit {
  
  userId: number = 0;
  info: any = null; // Qui salveremo l'oggetto completo (Username + IBAN + Saldo)
  
  opType: string = 'deposit';
  amount: number | null = null;
  message = '';
  isError = false;

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit() {
    const storedId = localStorage.getItem('userId');
    if (!storedId) {
      this.router.navigate(['/login']); // Se non c'è ID, torna al login
      return;
    }
    this.userId = Number(storedId);
    this.refreshData();
  }

  refreshData() {
    this.api.getBalance(this.userId).subscribe({
      next: (res: any) => {
        console.log("Dati ricevuti:", res);
        this.info = res; // Salviamo tutto l'oggetto ricevuto dal backend
      },
      error: () => this.message = "Errore caricamento dati"
    });
  }

  onConfirm() {
    if (!this.amount || this.amount <= 0) return;
    const pin = prompt("Inserisci il tuo PIN:");
    if (!pin) return;

    const observable = this.opType === 'deposit' 
      ? this.api.deposit(this.userId, this.amount)
      : this.api.withdraw(this.userId, this.amount);

    observable.subscribe({
      next: () => {
        this.refreshData(); // Ricarica i dati per vedere il nuovo saldo
        this.message = "Operazione eseguita!";
        this.isError = false;
        this.amount = null;
      },
      error: (err) => {
        this.message = "Errore: " + (err.error?.message || "Fallito");
        this.isError = true;
      }
    });
  }
}