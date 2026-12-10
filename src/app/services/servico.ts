
import { inject, Injectable } from '@angular/core';
import { Observable} from 'rxjs';
import { Servico } from '../models/servico';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ServicoService {

  private readonly API = 'https://barbearia-gilberto-backend-production.up.railway.app/api/servicos'
  private http = inject(HttpClient);

  listar(): Observable<Servico[]>{
    return this.http.get<Servico[]>(this.API)
  }

}
