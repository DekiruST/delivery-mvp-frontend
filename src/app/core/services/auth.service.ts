import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  user: { id: string; username: string; role: 'admin'|'delivery'; status: string } | null = null;

  constructor(private http: HttpClient, private router: Router) {}

  async login(username: string, password: string) {
    const res: any = await this.http.post(`${environment.apiUrl}/auth/login`, { username, password }).toPromise();
    localStorage.setItem('token', res.token);
    this.user = res.user;
    await this.router.navigate([res.user.role === 'admin' ? '/admin' : '/delivery']);
  }

  logout() {
    localStorage.removeItem('token');
    this.user = null;
    this.router.navigate(['/login']);
  }

  requireRole(role: 'admin'|'delivery') {
    const token = localStorage.getItem('token');
    if (!token) return this.router.parseUrl('/login');
    if (!this.user) return true; // validación fuerte en backend
    return this.user.role === role || this.router.parseUrl('/login');
  }
}
