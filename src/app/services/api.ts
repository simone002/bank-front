import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) { }

  // Auth
  register(data: any) { return this.http.post(`${this.baseUrl}/auth/register`, data); }
  
  // Nota: Assumiamo che il login restituisca l'User completo
  login(data: any) { return this.http.post(`${this.baseUrl}/auth/login`, data); }

  // Account
  getBalance(userId: number) { return this.http.get(`${this.baseUrl}/account/${userId}/balance`); }
  
  // Operazioni
  deposit(userId: number, amount: number) { 
    return this.http.post(`${this.baseUrl}/account/${userId}/deposit`, { amount }); 
  }

  withdraw(userId: number, amount: number) { 
    return this.http.post(`${this.baseUrl}/account/${userId}/withdraw`, { amount }); 
  }

  transfer(fromUserId: number, toIban: string, amount: number) {
    return this.http.post(`${this.baseUrl}/account/${fromUserId}/transfer`, { toIban, amount });
  }

  getTransactions(userId: number) {
    return this.http.get<any[]>(`${this.baseUrl}/account/${userId}/transactions`);
  }
}