
import { Routes } from '@angular/router';
import { Login } from './paginas/login/login';
import { Cadastro } from './paginas/cadastro/cadastro';
import { Servicos } from './paginas/servicos/servicos';
import { Agendar } from './paginas/agendar/agendar';
import { Home } from './paginas/home/home';


export const routes: Routes = [

  {path: 'login' ,component: Login},
  {path: 'cadastro', component: Cadastro},
  {path:'servicos' , component : Servicos},
  {path: 'agendar' , component: Agendar},
  {path: '' , component: Home}

];
