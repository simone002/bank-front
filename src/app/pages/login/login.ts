import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api'; // Controlla percorso
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <h2>Login</h2>
    
    <div style="max-width: 400px; margin: auto;">
      <form (ngSubmit)="onSubmit()">
        
        <input type="text" [(ngModel)]="formData.username" name="username" placeholder="Username" required>
        <input type="password" [(ngModel)]="formData.password" name="password" placeholder="Password" required>
        
        <button type="submit">Entra</button>
      </form>

      <p style="margin-top: 15px;">
        <a routerLink="/register">Non hai un account? Registrati</a>
      </p>

      <p *ngIf="errorMessage" class="flash error">
        {{ errorMessage }}
      </p>
    </div>
  `
})
export class LoginComponent {

  formData = {
    username: '',
    password: ''
  };

  errorMessage = '';

  constructor(private api: ApiService, private router: Router) {}

  onSubmit() {
    this.api.login(this.formData).subscribe({
      next: (user: any) => {
        console.log("Login successo:", user);
        
        // 1. SALVA I DATI NEL BROWSER (Sessione)
        localStorage.setItem('userId', user.id);
        localStorage.setItem('username', user.username);

        // 2. VAI ALLA DASHBOARD
        // location.href ricarica la pagina per aggiornare il menu in alto (Loggato/Non Loggato)
        location.href = '/dashboard'; 
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = "Credenziali errate. Riprova.";
      }
    });
  }
}