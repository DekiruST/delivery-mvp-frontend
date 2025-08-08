import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { Component } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter, RouterOutlet } from '@angular/router'; // 👈 importa RouterOutlet
import { routes } from './app/app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './app/core/interceptors/auth.interceptor';
import { providePrimeNG } from 'primeng/config';
import Lara from '@primeuix/themes/lara';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],                          // 👈 añádelo aquí
  template: '<router-outlet></router-outlet>'       // 👈 sin self-closing
})
class AppComponent {}

bootstrapApplication(AppComponent, {
  providers: [
    provideAnimations(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    providePrimeNG({ theme: { preset: Lara } })
  ]
}).catch((err: unknown) => console.error(err));
