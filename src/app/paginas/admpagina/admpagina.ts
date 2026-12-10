import { Component, inject, computed, signal, PLATFORM_ID } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CurrencyPipe, DecimalPipe, isPlatformBrowser } from '@angular/common';
import { timer, switchMap, defer, EMPTY, Observable } from 'rxjs';

import { AgendamentoService } from '../../services/agendamento';
import { UsuarioService } from '../../services/usuario';
import { AgendaHoje } from '../../models/agendaHoje';

@Component({
selector: 'app-admpagina',
imports: [CurrencyPipe, DecimalPipe],
templateUrl: './admpagina.html',
styleUrl: './admpagina.css',
})
export class Admpagina {

private usuarioService = inject(UsuarioService);
private agendamentoService = inject(AgendamentoService);
private platformId = inject(PLATFORM_ID);

mensagem = signal('');
concluindoId = signal<number | null>(null);

private atualizar<T>(consulta: () => Observable<T>, valorInicial: T) {
return toSignal(
defer(() =>
isPlatformBrowser(this.platformId)
? timer(0, 5000).pipe(
switchMap(() => consulta())
)
: EMPTY
),
{ initialValue: valorInicial }
);
}

totalClientes = this.atualizar(
() => this.usuarioService.buscarTotalClientes(),
0
);

novosClientesNoMes = this.atualizar(
() => this.usuarioService.buscarNovosClientesNoMes(),
0
);

agendamentosHoje = this.atualizar(
() => this.agendamentoService.buscarAgendamentosDoDia(),
[]
);

totalAgendamentosHoje() {
return this.agendamentosHoje().length;
}

agendamentosAtivosHoje() {
return this.agendamentosHoje().filter(
agendamento => agendamento.status === 'AGENDADO'
).length;
}

agendamentosCanceladosHoje() {
return this.agendamentosHoje().filter(
agendamento => agendamento.status === 'CANCELADO'
).length;
}

faturamentoPrevisto = this.atualizar(
() => this.agendamentoService.buscarFaturamentoPrevistoHoje(),
0
);

faturamentoRealizado = this.atualizar(
() => this.agendamentoService.buscarFaturamentoRealizadoHoje(),
0
);

cancelamentosNoMes = this.atualizar(
() => this.agendamentoService.buscarCancelamentosNoMes(),
0
);

porcentagemCancelamentosNoMes = this.atualizar(
() => this.agendamentoService.buscarPorcentagemCancelamentosNoMes(),
0
);

agendaHoje = this.atualizar(
() => this.agendamentoService.buscarAgendaHoje(),
[] as AgendaHoje[]
);

profissionaisAgenda = computed(() => {
const nomes = this.agendaHoje().map(
agendamento => agendamento.nomeProfissional
);

return [...new Set(nomes)];

});

agendaDoProfissional(nome: string) {
return this.agendaHoje()
.filter(agendamento =>
agendamento.nomeProfissional === nome
)
.sort((a, b) =>
a.dataHoraInicio.localeCompare(b.dataHoraInicio)
);
}

concluirAgendamento(agendamentoId: number) {

this.concluindoId.set(agendamentoId);
this.mensagem.set('');

this.agendamentoService.concluirAgendamento(agendamentoId).subscribe({

  next: () => {
    this.mensagem.set('Agendamento concluído com sucesso!');
    this.concluindoId.set(null);
  },

  error: () => {
    this.mensagem.set('Não foi possível concluir o agendamento.');
    this.concluindoId.set(null);
  }

});

}
}
