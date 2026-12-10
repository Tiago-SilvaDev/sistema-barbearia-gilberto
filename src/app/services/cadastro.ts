
import { inject, Injectable} from '@angular/core';
import { Cadastro } from '../models/cadastro';
import { HttpClient } from '@angular/common/http';


@Injectable({providedIn:'root'})
export class CadastroService {

  private API = 'http://localhost:8080/api/usuarios'
  private http = inject(HttpClient)
  cadastrar(dados:Cadastro){
    return this.http.post(this.API , dados)
  }

}
