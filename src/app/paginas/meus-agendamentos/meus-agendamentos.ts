import { Component, signal, inject, PLATFORM_ID } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CurrencyPipe, isPlatformBrowser , DatePipe } from '@angular/common';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

import { AgendamentoService } from '../../services/agendamento';
import { ServicoService } from '../../services/servico';
import { ProfissionalService } from '../../services/profissional';

import { Agendamento } from '../../models/agendamento';
import { Servico } from '../../models/servico';
import { Profissional } from '../../models/profissional';

import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { switchMap, EMPTY } from 'rxjs';

@Component({
imports: [
RouterLink,
CurrencyPipe,
MatButtonModule,
MatCardModule,
MatIconModule,
MatFormFieldModule,
MatInputModule,
MatSelectModule,
MatDatepickerModule,DatePipe
],
providers: [provideNativeDateAdapter()],
selector: 'app-meus-agendamentos',
styleUrl: './meus-agendamentos.css',
templateUrl: './meus-agendamentos.html',
})
export class MeusAgendamentos {

hoje = new Date();

private agendamentoService = inject(AgendamentoService);
private servicoService = inject(ServicoService);
private profissionalService = inject(ProfissionalService);

private platformId = inject(PLATFORM_ID);

buscouHorarios = signal(false);
horariosDisponiveis = signal<string[]>([]);
agendamentoSelecionado = signal<Agendamento | null>(null);
mensagemSucesso = signal('');
agendamentoRemarcando = signal<number | null>(null);
novaData = signal('');
novoHorario = signal('');

servicos = signal<Servico[]>([]);
profissionais = signal<Profissional[]>([]);

private atualizarLista = signal(0);

agendamentos = toSignal(
toObservable(this.atualizarLista).pipe(
switchMap(() =>
isPlatformBrowser(this.platformId)
? this.agendamentoService.buscarMeusAgendamentos(
Number(sessionStorage.getItem('usuarioId'))
)
: EMPTY
)
),
{ initialValue: [] as Agendamento[] }
);

constructor() {
if (isPlatformBrowser(this.platformId)) {

  this.servicoService.listar().subscribe({
    next: (dados) => this.servicos.set(dados),
    error: (erro) => console.error('Erro ao buscar serviços:', erro)
  });

  this.profissionalService.Listar().subscribe({
    next: (dados) => this.profissionais.set(dados),
    error: (erro) => console.error('Erro ao buscar profissionais:', erro)
  });

}

}

buscarNomeServico(servicoId: number): string {
return this.servicos().find(s => s.id === servicoId)?.nome
?? 'Serviço não encontrado';
}

buscarPrecoServico(servicoId: number): number | null {
  return this.servicos().find(s => s.id === servicoId)?.preco ?? null;
}

buscarNomeProfissional(profissionalId: number): string {
return this.profissionais().find(p => p.id === profissionalId)?.nome
?? 'Profissional não encontrado';
}

cancelarAgendamento(agendamendoId: number) {

const confirmar = confirm(
  'Tem certeza de que deseja cancelar este agendamento?'
);

if (!confirmar) {
  return;
}

this.agendamentoService.cancelarAgendamento(agendamendoId)
  .subscribe({
    next: () => {
      this.mensagemSucesso.set(
        'Agendamento cancelado com sucesso!'
      );

      this.atualizarLista.update(valor => valor + 1);
    },

    error: (erro) => {
      console.log('Erro ao cancelar agendamento:', erro);
    },
  });

}

remarcarAgendamento(agendamento: Agendamento) {
this.agendamentoRemarcando.set(agendamento.id);
this.agendamentoSelecionado.set(agendamento);
}

confirmarRemarcacao() {

const agendamentoId = this.agendamentoRemarcando();
const data = this.novaData();
const horario = this.novoHorario();

if (agendamentoId === null || !data || !horario) {
  alert('Selecione uma nova data e um novo horário!');
  return;
}

const dataEscolhida = new Date(`${data}T${horario}:00`);
const agora = new Date();

if (dataEscolhida <= agora) {
  alert('Não é possível remarcar para uma data ou horário passado!');
  return;
}

const horarioFormatado = horario.substring(0, 5);

const novaDataHoraInicio = `${data}T${horarioFormatado}:00`;

this.agendamentoService.remarcarAgendamento(
  agendamentoId,
  novaDataHoraInicio
).subscribe({

  next: () => {

    this.mensagemSucesso.set(
      'Agendamento remarcado com sucesso!'
    );

    this.agendamentoRemarcando.set(null);
    this.novaData.set('');
    this.novoHorario.set('');

    this.atualizarLista.update(valor => valor + 1);
  },

  error: (erro) => {

    console.log('Erro ao remarcar:', erro);

    alert(
      'Não foi possível remarcar. Verifique a disponibilidade!'
    );
  }

});

}

buscarHorariosDisponiveis() {
const agendamento = this.agendamentoSelecionado();
const data = this.novaData();

if (!agendamento || !data) {
  return;
}

this.buscouHorarios.set(false);

this.agendamentoService.buscarDisponibilidade(
  agendamento.profissionalId,
  agendamento.servicoId,
  data
).subscribe({
  next: (horarios) => {
    this.horariosDisponiveis.set(horarios);
    this.buscouHorarios.set(true);
  },
  error: (erro) => {
    console.log('Erro ao buscar horários:', erro);
    this.horariosDisponiveis.set([]);
    this.buscouHorarios.set(true);
  }
});

}

selecionarNovaData(data: Date | null) {

if (!data) {
  return;
}

const ano = data.getFullYear();
const mes = String(data.getMonth() + 1).padStart(2, '0');
const dia = String(data.getDate()).padStart(2, '0');

const dataFormatada = `${ano}-${mes}-${dia}`;

this.novaData.set(dataFormatada);
this.novoHorario.set('');

this.buscarHorariosDisponiveis();

}

}
