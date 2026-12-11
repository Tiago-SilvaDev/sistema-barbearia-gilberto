import { inject, Injectable, signal, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';

export interface LoginDados {
  email: string;
  senha: string;
}

export interface LoginResposta {
  token: string;
  id: number;
  nome: string;
  email: string;
  perfil: string;
}

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  private http = inject(HttpClient);
  private platformId = inject(PLATFORM_ID);

  estaLogado = signal(false);

  private API = 'https://barbearia-gilberto-backend-production.up.railway.app/api/usuarios/login';

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.estaLogado.set(!!sessionStorage.getItem('token'));
    }
  }

  autenticar(dados: LoginDados) {
    return this.http.post<LoginResposta>(this.API, dados);
  }

  atualizarLogin() {
    this.estaLogado.set(true);
  }


  sair(): void {
  sessionStorage.removeItem('token');
  sessionStorage.removeItem('usuarioId');
  sessionStorage.removeItem('nomeUsuario');
  sessionStorage.removeItem('perfilUsuario');

  this.estaLogado.set(false);
}
}
