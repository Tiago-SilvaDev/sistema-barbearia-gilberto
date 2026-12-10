import { inject, Injectable} from '@angular/core';
import { Observable } from 'rxjs';
import { Profissional } from '../models/profissional';
import { HttpClient } from '@angular/common/http';

@Injectable({providedIn: 'root' })
export class ProfissionalService {

  private http = inject(HttpClient)

  Listar(): Observable<Profissional[]>{

    return this.http.get<Profissional[]>('https://barbearia-gilberto-backend-production.up.railway.app/api/profissionais')
  }

  listarPorServico(servicoId: number): Observable<Profissional[]>{
    return this.http.get<Profissional[]>(`https://barbearia-gilberto-backend-production.up.railway.app/api/profissionais?servicoId=${servicoId}`)
  }

}
