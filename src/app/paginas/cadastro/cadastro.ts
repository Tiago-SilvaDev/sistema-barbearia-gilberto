import { Router } from '@angular/router';
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { inject } from '@angular/core';
import { CadastroService } from '../../services/cadastro';
import { Cadastro as CadastroModel } from '../../models/cadastro';
@Component({
  selector: 'app-cadastro',
  imports: [
    RouterLink, MatToolbarModule, MatCardModule, MatDividerModule,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule,ReactiveFormsModule
  ],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.css',
})
export class Cadastro {

  private router = inject(Router)
  private cadastroService = inject(CadastroService);

  ocultarSenha = signal(true);
  ocultarConfirmacao = signal(true);

  private fb = inject(FormBuilder).nonNullable

  cadastro = this.fb.group({

    nomeCompleto:['' , Validators.required],
    email:['' , [Validators.required , Validators.email]],
    telefone:['' , Validators.required],
    senha:['' ,[Validators.required ,Validators.minLength(8)]],
    confirmacaoSenha:['' , Validators.required]


  })

  cadastrar() {

  if (this.cadastro.invalid) {
    this.cadastro.markAllAsTouched();
    return;
  }

  const { nomeCompleto, email, telefone, senha, confirmacaoSenha } =
    this.cadastro.getRawValue();

  if (senha !== confirmacaoSenha) {
    this.cadastro.controls.confirmacaoSenha.setErrors({
      senhasDiferentes: true
    });
    return;
  }

  const dados: CadastroModel = {
    nomeCompleto,
    email,
    telefone,
    senhaHash: senha
  };

  this.cadastroService.cadastrar(dados).subscribe({

    next: () => {
      alert('Cadastro realizado com sucesso!');
      this.router.navigate(['/login']);
    },

    error: (erro) => {
      console.error('Erro ao cadastrar:', erro);
      alert('Não foi possível realizar o cadastro.');
    }

  });

}

}



