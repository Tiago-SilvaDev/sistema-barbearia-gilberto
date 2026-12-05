export interface Agendamento {

  id: number;
  servicoId:number;
  profissionalId:number;
  dataHoraInicio: string;
  status: 'AGENDADO'|'CANCELADO' |'CONCLUIDO';

}
