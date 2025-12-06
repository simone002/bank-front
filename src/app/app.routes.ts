import { Routes } from '@angular/router';
import { RegisterComponent } from './pages/register/register';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { TransferComponent } from './pages/transfer/transfer';
import { TransactionsComponent } from './pages/transactions/transactions';
import { LoginComponent } from './pages/login/login'; // Se l'hai creato

export const routes: Routes = [
  { path: '', redirectTo: 'register', pathMatch: 'full' },
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent }, // Rimosso :id, lo prendiamo da localStorage
  { path: 'transfer', component: TransferComponent },
  { path: 'transactions', component: TransactionsComponent }
];