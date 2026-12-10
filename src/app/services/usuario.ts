import { Injectable , inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Usuario } from "../models/usuario";


@Injectable({providedIn:'root'})
export class UsuarioService{

  private http = inject(HttpClient)
  private API = 'http://localhost:8080/api/usuarios';



  atualizar(id:number , dados:Usuario){

    return this.http.put(`${this.API}/${id}`, dados)

  }

  buscarTotalClientes() {
    return this.http.get<number>(
      'http://localhost:8080/api/usuarios/total-clientes'
    );
  }

  buscarNovosClientesNoMes() {
    return this.http.get<number>(
      'http://localhost:8080/api/usuarios/novos-clientes-mes'
    );
  }
  buscarPorId(id: number) {
    return this.http.get<Usuario>(`${this.API}/${id}`);
  }


}



