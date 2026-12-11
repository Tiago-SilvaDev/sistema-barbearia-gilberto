import { Routes } from '@angular/router';

import { Login } from './paginas/login/login';
import { Cadastro } from './paginas/cadastro/cadastro';
import { Servicos } from './paginas/servicos/servicos';
import { Agendar } from './paginas/agendar/agendar';
import { Home } from './paginas/home/home';
import { MeusAgendamentos } from './paginas/meus-agendamentos/meus-agendamentos';
import { Perfil } from './paginas/perfil/perfil';
import { Admpagina } from './paginas/admpagina/admpagina';

import { adminGuard } from './guards/admin.guard';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [

  { path: 'login', component: Login },

  { path: 'cadastro', component: Cadastro },

  { path: 'servicos', component: Servicos },

  {
    path: 'agendar',
    component: Agendar,
    canActivate: [authGuard]
  },

  {
    path: 'agendamentos',
    component: MeusAgendamentos,
    canActivate: [authGuard]
  },

  { path: '', component: Home },

  {
    path: 'perfil',
    component: Perfil,
    canActivate: [authGuard]
  },

  {
    path: 'admin',
    canActivate: [adminGuard],
    children: [
      { path: '', redirectTo: 'painel', pathMatch: 'full' },
      { path: 'painel', component: Admpagina }
    ]
  },

  { path: '**', redirectTo: '' }

];
