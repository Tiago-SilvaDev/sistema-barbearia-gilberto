import { Component } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatStepperModule } from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-agendar',
  providers: [provideNativeDateAdapter()],
  imports: [
    CurrencyPipe, MatStepperModule, MatButtonModule, MatCardModule,
    MatDatepickerModule, MatFormFieldModule, MatInputModule, MatIconModule,
  ],
  templateUrl: './agendar.html',
  styleUrl: './agendar.css',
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
