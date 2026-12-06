import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  imports: [RouterLink, MatButtonModule, MatCardModule, MatIconModule],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {

  destaques = [

    {icone: 'content_cut' , titulo: 'Profissionais experientes' , texto: 'Barbeiros qualificados para o corte que voce quer.'},
    { icone: 'schedule', titulo: 'Agende online', texto: 'Escolha o serviço, o profissional e o horário em poucos cliques.' },
    { icone: 'local_cafe', titulo: 'Ambiente confortável', texto: 'Um espaço pensado para você relaxar enquanto é atendido.' }

  ];

  horarios = [

    {dia: 'Segunda a sexta' , horas: '9:00 as 19:00'},
    {dia:'Sábado' , horas: '9:00 as 17:00'},
    {dia: 'Domingo' , horas: 'Fechado'}

  ];


}
