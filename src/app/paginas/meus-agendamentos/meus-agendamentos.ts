import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';


@Component({
  imports: [RouterLink, CurrencyPipe, MatButtonModule, MatCardModule, MatIconModule],
  selector: 'app-meus-agendamentos',
  styleUrl: './meus-agendamentos.css',
  templateUrl: './meus-agendamentos.html',
})
export class MeusAgendamentos {

  agendamentos = [

    {servico: 'Corte + Barba', profissional: 'Carlos', data:'10/12/2026' , horario: '14:00' , preco: 65,status:'AGENDADO'},
    {servico: 'Corte masculino', profissional: 'Tiago', data:'10/12/2026' , horario: '15:00' , preco: 40,status:'AGENDADO'},

  ]

}
