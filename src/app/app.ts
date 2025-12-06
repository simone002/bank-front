import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, CommonModule],
  template: `
    <header>
      <h1>Banca Flask (Angular Edition)</h1>
      <nav>
        <a routerLink="/" routerLinkActive="active">Home</a> |
        
        <ng-container *ngIf="isLoggedIn()">
          <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a> |
          <a routerLink="/transactions" routerLinkActive="active">Transazioni</a> |
          <a (click)="logout()" style="cursor: pointer;">Logout</a>
        </ng-container>

        <ng-container *ngIf="!isLoggedIn()">
          <a routerLink="/login" routerLinkActive="active">Login</a> |
          <a routerLink="/register" routerLinkActive="active">Registrati</a>
        </ng-container>
      </nav>
    </header>

    <div class="container">
      <router-outlet></router-outlet>
    </div>
  `
})
export class App {
  constructor(private router: Router) {}

  // Controlla se c'è un utente salvato (simuliamo la sessione Flask)
  isLoggedIn(): boolean {
    return !!localStorage.getItem('userId');
  }

  logout() {
    localStorage.clear(); // Rimuove l'utente
    this.router.navigate(['/login']);
  }
}