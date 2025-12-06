import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-transfer',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <h2>Nuovo trasferimento</h2>
    
    <label>IBAN destinatario:</label>
    <input type="text" [(ngModel)]="iban" placeholder="IT...">

    <label>Importo (€):</label>
    <input type="number" [(ngModel)]="amount" step="0.01">

    <button (click)="onSubmit()">Invia</button>

    <p *ngIf="message" [class.error]="isError" class="flash">{{ message }}</p>
  `
})
export class TransferComponent {
  iban = '';
  amount: number | null = null;
  message = '';
  isError = false;

  constructor(private api: ApiService, private router: Router) {}

  onSubmit() {
    if (!this.iban || !this.amount) {
      alert("Compila tutti i campi!");
      return;
    }

    const pin = prompt("Inserisci il tuo PIN:");
    if (!pin) {
      alert("PIN obbligatorio!");
      return;
    }

    const userId = Number(localStorage.getItem('userId'));

    this.api.transfer(userId, this.iban, this.amount).subscribe({
      next: () => {
        alert("Bonifico inviato!");
        this.router.navigate(['/dashboard']); // Torna alla home
      },
      error: (err) => {
        this.message = "Errore: " + (err.error || "Fallito");
        this.isError = true;
      }
    });
  }
}