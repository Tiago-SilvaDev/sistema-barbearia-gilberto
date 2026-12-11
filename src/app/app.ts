import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';

import { LoginService } from './services/login';

@Component({
  imports: [
    RouterOutlet,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule,
    RouterLink,
    MatMenuModule
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  private loginService = inject(LoginService);

  estaLogado = this.loginService.estaLogado;

  private router = inject(Router);


sair(): void {
  this.loginService.sair();
  this.router.navigate(['/']);
}
}
