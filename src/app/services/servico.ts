
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Servico } from '../models/servico';


@Injectable({ providedIn: 'root' })
export class ServicoService {

  private servicos:Servico[] = [

    {id: 1, nome: 'Corte masculino' , descricao: 'Corte na tesoura ou maquina ' , preco: 40 ,duracaoMinutos: 30 ,ativo: true},
    {id: 2 , nome: 'Baraba' , descricao: 'Barba com toalha quente' ,preco:30 , duracaoMinutos: 30 , ativo: true},
    {id: 3,nome: 'sonbrancelha', descricao:'Design com navalha', preco: 15,duracaoMinutos:15,ativo:true},
    {id: 4 , nome: 'Corte + Barba' ,descricao:'serviço completo' , preco:55,duracaoMinutos:50 , ativo:true}
  ]

  listar(): Observable<Servico[]>{
    return of (this.servicos.filter(s => s.ativo))
  }

}
