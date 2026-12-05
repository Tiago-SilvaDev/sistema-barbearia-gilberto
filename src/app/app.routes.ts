import { Routes } from '@angular/router';
import { Login } from './paginas/login/login';
import { Cadastro } from './paginas/cadastro/cadastro';

export const routes: Routes = [

  {path: 'login' ,component: Login},
  {path: 'cadastro', component: Cadastro},

];
