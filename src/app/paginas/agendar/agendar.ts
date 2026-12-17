import { ServicoService } from './../../services/servico';
import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatStepperModule } from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { ProfissionalService } from '../../services/profissional';
import { toSignal } from '@angular/core/rxjs-interop';
import { Profissional } from '../../models/profissional';
import { AgendamentoService } from '../../services/agendamento';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-agendar',
  providers: [provideNativeDateAdapter()],
  imports: [
    CurrencyPipe,
    MatStepperModule,
    MatButtonModule,
    MatCardModule,
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    DatePipe,
    RouterLink
  ],
  templateUrl: './agendar.html',
  styleUrl: './agendar.css',
})
export class Agendar {

  private agendamentoService = inject(AgendamentoService);
  private servicoService = inject(ServicoService);
  private profissionalService = inject(ProfissionalService);
  private router = inject(Router);

  hoje = new Date();

  servicos = toSignal(this.servicoService.listar(), { initialValue: [] });
  profissionais = signal<Profissional[]>([]);

  servicoEscolhido = signal<number | null>(null);
  profissionalEscolhido = signal<number | null>(null);

  horarios = signal<string[]>([]);

  buscarHorariosDisponiveis() {

    const profissionalId = this.profissionalEscolhido();
    const servicoId = this.servicoEscolhido();
    const data = this.dataEscolhida();

    if (!profissionalId || !servicoId || !data) {
      return;
    }

    const dataFormatada =
      `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, '0')}-${String(data.getDate()).padStart(2, '0')}`;

    this.agendamentoService.buscarDisponibilidade(
      profissionalId,
      servicoId,
      dataFormatada
    ).subscribe({
      next: (horarios) => {

        const agora = new Date();

        const dataEhHoje =
          data.getFullYear() === agora.getFullYear() &&
          data.getMonth() === agora.getMonth() &&
          data.getDate() === agora.getDate();

        const horariosFiltrados = dataEhHoje
          ? horarios.filter(horario => {

              const [hora, minuto] = horario.split(':').map(Number);

              const dataHorario = new Date(
                data.getFullYear(),
                data.getMonth(),
                data.getDate(),
                hora,
                minuto
              );

              return dataHorario > agora;
            })
          : horarios;

        this.horarios.set(horariosFiltrados);

        if (!horariosFiltrados.includes(this.horarioEscolhido() ?? '')) {
          this.horarioEscolhido.set(null);
        }

        console.log('Horários disponíveis:', horariosFiltrados);
      },
      error: (erro) => {
        console.error('Erro ao buscar horários:', erro);
      }
    });
  }

  escolherProfissional(id: number) {
    this.profissionalEscolhido.set(id);
  }

  escolherServico(id: number) {
    this.servicoEscolhido.set(id);
    this.profissionalEscolhido.set(null);

    this.profissionalService.listarPorServico(id)
      .subscribe(lista => this.profissionais.set(lista));
  }

  dataEscolhida = signal<Date | null>(null);

  horarioEscolhido = signal<string | null>(null);
  mensagemErro = signal<string | null>(null);
  mensagemSucesso = signal<string | null>(null);

  confirmarAgendamento() {

    const data = this.dataEscolhida()!;
    const horario = this.horarioEscolhido()!;
    const [hora, minuto] = horario.split(':');

    const horarioFormatado =
      `${hora.padStart(2, '0')}:${minuto}`;

    const dataHoraInicio =
      `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, '0')}-${String(data.getDate()).padStart(2, '0')}T${horarioFormatado}:00`;

    const dadosAgendamento = {
      servicoId: this.servicoEscolhido(),
      profissionalId: this.profissionalEscolhido(),
      dataHoraInicio: dataHoraInicio
    };

    this.agendamentoService.agendar(dadosAgendamento)
      .subscribe({
        next: (resposta) => {
          this.mensagemSucesso.set('Agendamento realizado com sucesso!');

          setTimeout(() => {
            this.router.navigate(['/agendamentos']);
          }, 2000);
        },
        error: (erro) => {

          if (erro.status === 409) {
            this.mensagemErro.set(erro.error);
            console.log(erro.status);
            console.log(erro.error);
          } else {
            console.log(erro.status);
            console.log(erro.error);
            this.mensagemErro.set('Ocorreu um erro ao realizar o agendamento.');
          }

          setTimeout(() => {
            this.mensagemErro.set(null);
          }, 3000);

        }
      });
  }
}
