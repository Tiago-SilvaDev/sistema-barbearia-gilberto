import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Agendamento } from '../models/agendamento';
import { AgendaHoje } from '../models/agendaHoje';
import { Subject, tap } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AgendamentoService {

  private http = inject(HttpClient);
  private API = 'https://barbearia-gilberto-backend-production.up.railway.app/api/agendamentos';

  private atualizarDados = new Subject<void>();

  atualizarDados$ = this.atualizarDados.asObservable();

  agendar(dados: any) {
    return this.http.post(this.API, dados).pipe(
      tap(() => this.atualizarDados.next())
    );
  }

  buscarDisponibilidade(
    profissionalId: number,
    servicoId: number,
    data: string
  ) {
    return this.http.get<string[]>(`${this.API}/disponibilidade`, {
      params: {
        profissionalId,
        servicoId,
        data
      }
    });
  }

  buscarMeusAgendamentos(usuarioId: number) {
    return this.http.get<Agendamento[]>(
      `${this.API}/meus-agendamentos/${usuarioId}`
    );
  }

  cancelarAgendamento(agendamentoId: number) {
    return this.http.put<void>(`${this.API}/${agendamentoId}`, {}).pipe(
      tap(() => this.atualizarDados.next())
    );
  }

  remarcarAgendamento(agendamentoId: number, novaDataHoraInicio: string) {
    return this.http.put<Agendamento>(
      `${this.API}/${agendamentoId}/remarcar`,
      { dataHoraInicio: novaDataHoraInicio }
    ).pipe(
      tap(() => this.atualizarDados.next())
    );
  }

  concluirAgendamento(agendamentoId: number) {
    return this.http.put<Agendamento>(
      `${this.API}/${agendamentoId}/concluir`,
      {}
    ).pipe(
      tap(() => this.atualizarDados.next())
    );
  }

  buscarAgendamentosDoDia() {
    return this.http.get<Agendamento[]>(`${this.API}/hoje`);
  }

  buscarFaturamentoPrevistoHoje() {
    return this.http.get<number>(`${this.API}/faturamento-previsto`);
  }

  buscarFaturamentoRealizadoHoje() {
    return this.http.get<number>(`${this.API}/faturamento-realizado`);
  }

  buscarCancelamentosNoMes() {
    return this.http.get<number>(`${this.API}/cancelamentos-mes`);
  }

  buscarPorcentagemCancelamentosNoMes() {
    return this.http.get<number>(
      `${this.API}/porcentagem-cancelamentos-mes`
    );
  }

  buscarAgendaHoje() {
    return this.http.get<AgendaHoje[]>(`${this.API}/agenda-hoje`);
  }
}
