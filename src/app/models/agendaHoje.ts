export interface AgendaHoje {
  id: number;
  nomeProfissional: string;
  nomeCliente: string;
  nomeServico: string;
  dataHoraInicio: string;
  dataHoraFim: string;
  status: 'AGENDADO' | 'CANCELADO' | 'CONCLUIDO';
}
