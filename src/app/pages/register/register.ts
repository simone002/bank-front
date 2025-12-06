import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router'; // <--- 1. Importa Router
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule],
  template: `
    <div style="padding: 20px;">
      <h2>Registrazione Banca</h2>
      <div style="display: flex; flex-direction: column; width: 300px; margin: auto; gap: 10px;">
        <input type="text" [(ngModel)]="formData.username" placeholder="Username">
        <input type="password" [(ngModel)]="formData.password" placeholder="Password">
        <input type="email" [(ngModel)]="formData.email" placeholder="Email">
        <input type="text" [(ngModel)]="formData.pin" placeholder="PIN">
        
        <button (click)="onRegister()" style="padding: 10px; background: blue; color: white;">
          Registrati e Entra
        </button>
      </div>
      <p style="color: red">{{ errorMessage }}</p>
    </div>
  `
})
export class RegisterComponent {

  formData = { username: '', password: '', email: '', pin: '' };
  errorMessage = '';

  // 2. Iniettiamo il Router nel costruttore
  constructor(private api: ApiService, private router: Router) {}

  onRegister() {
    this.api.register(this.formData).subscribe({
      next: (user: any) => {
        console.log("Registrato!", user);
        // 3. NAVIGAZIONE AUTOMATICA
        // Portiamo l'utente a /dashboard/ID_UTENTE
        this.router.navigate(['/dashboard', user.id]); 
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = "Errore: " + (err.error || "Impossibile registrarsi");
      }
    });
  }

  onRegister() {
    this.api.register(this.formData).subscribe({
      next: (user: any) => {
        console.log("Utente registrato:", user);
        
        localStorage.setItem('userId', user.id);
        localStorage.setItem('username', user.username);

        window.location.href = '/dashboard'; 
      },
      error: (err) => {
        console.error(err);
        this.message = "Errore: " + (err.error || "Qualcosa è andato storto");
      }
    });
  }
}