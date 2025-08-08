import { Routes } from '@angular/router';
import { LoginComponent } from './pages/auth/login.component';
import { AdminComponent } from './pages/admin/admin.component';
import { DeliveryComponent } from './pages/delivery/delivery.component';
import { inject } from '@angular/core';
import { AuthService } from './core/services/auth.service';

const adminGuard = () => inject(AuthService).requireRole('admin');
const deliveryGuard = () => inject(AuthService).requireRole('delivery');

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', component: LoginComponent },
  { path: 'admin', component: AdminComponent, canActivate: [adminGuard] },
  { path: 'delivery', component: DeliveryComponent, canActivate: [deliveryGuard] },
  { path: '**', redirectTo: 'login' }
];
