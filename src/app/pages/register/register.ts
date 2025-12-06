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
  message: string = '';

  // 2. Iniettiamo il Router nel costruttore
  constructor(private api: ApiService, private router: Router) {}

  onRegister() {
    this.api.register(this.formData).subscribe({
      next: (user: any) => {
        console.log("Utente registrato:", user);
        
        // 1. SALVA LA SESSIONE (FONDAMENTALE!)
        localStorage.setItem('userId', user.id);
        localStorage.setItem('username', user.username);

        // 2. FORZA IL REDIRECT ALLA DASHBOARD
        // Usiamo location.href invece di router.navigate per aggiornare 
        // anche il menu in alto (mostrare 'Logout' invece di 'Login')
        window.location.href = '/dashboard'; 
      },
      error: (err) => {
        // ... gestione errore ...
        this.message = "Errore: " + (err.error || "Qualcosa è andato storto");
      }
    });
  }
}