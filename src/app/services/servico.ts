
import { inject, Injectable } from '@angular/core';
import { Observable} from 'rxjs';
import { Servico } from '../models/servico';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ServicoService {


  private http = inject(HttpClient);

  listar(): Observable<Servico[]>{
    return this.http.get<Servico[]>('http://localhost:8080/api/servicos')
  }

}
