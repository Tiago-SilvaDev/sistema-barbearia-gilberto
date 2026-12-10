import { LoginResposta, LoginService } from './../../services/login';
import { Component, signal, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDividerModule } from '@angular/material/divider';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
selector: 'app-login',
imports: [
RouterLink,
ReactiveFormsModule,
MatCardModule,
MatFormFieldModule,
MatInputModule,
MatButtonModule,
MatIconModule,
MatToolbarModule,
MatDividerModule
],
templateUrl: './login.html',
styleUrl: './login.css',
})
export class Login {
  ocultarSenha = signal(true);

  private readonly loginService = inject(LoginService);
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly router = inject(Router);

  readonly login = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    senha: ['', Validators.required]
  });

  entrar(): void {
    if (this.login.invalid) {
      this.login.markAllAsTouched();
      return;
    }

    const dados = this.login.getRawValue();

    this.loginService.autenticar(dados).subscribe({
      next: (resposta: LoginResposta) => {
        console.log('Resposta recebida:', resposta);

        sessionStorage.setItem('token', resposta.token);
        sessionStorage.setItem('usuarioId', resposta.id.toString());
        sessionStorage.setItem('nomeUsuario', resposta.nome);
        sessionStorage.setItem('perfilUsuario', resposta.perfil);

        console.log('Token armazenado:', sessionStorage.getItem('token'));

        alert('Login realizado com sucesso!');

        if (resposta.perfil === 'ADMIN') {
          this.router.navigate(['/admin/painel']);
        } else {
          this.router.navigate(['/servicos']);
        }
      },
      error: (erro) => {
        console.error('Erro no login:', erro);
        alert('E-mail ou senha incorretos!');
      }
    });
  }
}
