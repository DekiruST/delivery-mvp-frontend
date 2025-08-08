import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, ButtonModule, InputTextModule, CardModule],
  template: `
  <div class="w-full flex justify-center mt-8">
    <p-card header="Login" styleClass="w-11 md:w-5">
      <div class="p-fluid">
        <div class="field">
          <label>Username</label>
          <input pInputText [(ngModel)]="username" />
        </div>
        <div class="field">
          <label>Password</label>
          <input type="password" pInputText [(ngModel)]="password" />
        </div>
        <button pButton type="button" label="Entrar" (click)="submit()"></button>
      </div>
    </p-card>
  </div>`
})
export class LoginComponent {
  username = '';
  password = '';
  loading = false;
  constructor(private auth: AuthService) {}
  async submit() {
    this.loading = true;
    try { await this.auth.login(this.username, this.password); }
    finally { this.loading = false; }
  }
}
