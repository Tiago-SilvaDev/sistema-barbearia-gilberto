
import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-servicos',
  imports: [CurrencyPipe, RouterLink, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './servicos.html',
  styleUrl: './servicos.css',
})
export class Servicos {
  servicos = [
    { nome: 'Corte masculino', descricao: 'Corte na tesoura ou máquina', duracao: 30, preco: 40 },
    { nome: 'Barba', descricao: 'Barba com toalha quente', duracao: 30, preco: 30 },
    { nome: 'Corte + barba', descricao: 'Combo completo', duracao: 60, preco: 65 },
    { nome: 'Sobrancelha', descricao: 'Design com navalha', duracao: 15, preco: 15 },
  ];
}
