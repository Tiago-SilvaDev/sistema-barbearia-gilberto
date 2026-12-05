import { Injectable} from '@angular/core';
import { Observable , of  } from 'rxjs';
import { Profissional } from '../models/profissional';

@Injectable({providedIn: 'root' })
export class ProfissionalService {

  private profissionais:Profissional[]=[

    {id: 1 , nome:'Marcos' , ativo:true ,servicosIds:[1,2,3,4]},
    {id: 2, nome: 'Carlos' , ativo: true , servicosIds:[1,2,3,4]},
    {id: 3,nome:'Tiago',ativo:true, servicosIds:[1,2,3,4]},
    {id:4 , nome: 'filipe' , ativo:true ,servicosIds:[1,2,3,4]}
  ]

  listarPorServico(ServicoId:number): Observable<Profissional[]>{

    return of (
      this.profissionais.filter(p => p.ativo && p.servicosIds.includes(ServicoId))
    );

  }



}
