import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../services/usuario';
import { PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
selector: 'app-perfil',
imports: [
MatButtonModule,
MatCardModule,
MatFormFieldModule,
MatInputModule,
MatIconModule,
FormsModule
],
templateUrl: './perfil.html',
styleUrl: './perfil.css',
})
export class Perfil {

private platformId = inject(PLATFORM_ID);
private usuarioService = inject(UsuarioService);

nome = '';
email = '';
telefone = '';

ocultarAtual = signal(true);
ocultarNova = signal(true);

constructor() {
  if (isPlatformBrowser(this.platformId)) {
    this.carregarUsuario();
  }
}

carregarUsuario() {
const usuarioId = Number(sessionStorage.getItem('usuarioId'));

this.usuarioService.buscarPorId(usuarioId).subscribe({
  next: (usuario) => {
    this.nome = usuario.nome;
    this.email = usuario.email;
    this.telefone = usuario.telefone;
  },
  error: (erro) => {
    console.error('Erro ao buscar usuário:', erro);
  }
});

}

salvarAlteracoes() {
const usuarioId = Number(sessionStorage.getItem('usuarioId'));

this.usuarioService.atualizar(usuarioId, {
  nome: this.nome,
  email: this.email,
  telefone: this.telefone
}).subscribe({
  next: (resposta) => {
    console.log('Usuário atualizado!', resposta);
  },
  error: (erro) => {
    console.error('Erro ao atualizar usuário:', erro);
  }
});

}
}
