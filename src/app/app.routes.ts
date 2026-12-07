
import { Routes } from '@angular/router';
import { Login } from './paginas/login/login';
import { Cadastro } from './paginas/cadastro/cadastro';
import { Servicos } from './paginas/servicos/servicos';
import { Agendar } from './paginas/agendar/agendar';
import { Home } from './paginas/home/home';
import { MeusAgendamentos } from './paginas/meus-agendamentos/meus-agendamentos';
import { Perfil } from './paginas/perfil/perfil';
import { Admpagina } from './paginas/admpagina/admpagina';


export const routes: Routes = [

  {path: 'login' ,component: Login},
  {path: 'cadastro', component: Cadastro},
  {path:'servicos' , component : Servicos},
  {path: 'agendar' , component: Agendar},
  {path: 'agendamentos' , component: MeusAgendamentos},
  {path: '' , component: Home},
  {path: 'perfil' , component: Perfil},

  { path: 'admin',
    children: [
      {path: '' , redirectTo: 'painel' , pathMatch: 'full'},
      {path: 'painel' , component: Admpagina}
    ]
  },

  {path:'**' , redirectTo:''},
];
