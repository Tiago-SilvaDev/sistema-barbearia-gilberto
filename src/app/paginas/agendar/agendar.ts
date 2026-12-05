import { Component } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';

@Component({
  imports: [MatToolbar],
  selector: 'app-agendar',
  styleUrl: './agendar.css',
  templateUrl: './agendar.html',
})
export class Agendar {

  hoje = new Date()

  servicos = [

    {nome: 'Corte masculino' , duracao: 30 ,preco: 40},
    {nome: 'Corte + barba' , durecao: 50 , preco: 55},
    {nome: 'Barba' , duracao: 20 ,preco: 20},
    {nome: 'Sonbrancelha' , duracao: 15, preco: 15}

  ]

  profissionais = ['Carlos','Marcos','Tiago','Filipe']

  horariosDisponiveis = ['9:30','10:30','11:30']

}
