
import { inject, Injectable} from '@angular/core';
import { Cadastro } from '../models/cadastro';
import { HttpClient } from '@angular/common/http';


@Injectable({providedIn:'root'})
export class CadastroService {

  private API = 'https://barbearia-gilberto-backend-production.up.railway.app/api/usuarios'
  private http = inject(HttpClient)
  cadastrar(dados:Cadastro){
    return this.http.post(this.API , dados)
  }

}
