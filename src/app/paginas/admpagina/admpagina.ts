import { Component } from '@angular/core';

@Component({
  selector: 'app-admpagina',
  imports: [],
  templateUrl: './admpagina.html',
  styleUrl: './admpagina.css',
})
export class Admpagina {
  dataHoje = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}