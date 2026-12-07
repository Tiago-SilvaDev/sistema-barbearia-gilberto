import { ServicoService } from './../../services/servico';
import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatStepperModule } from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { ProfissionalService } from '../../services/profissional';
import { toSignal } from '@angular/core/rxjs-interop';


@Component({
  selector: 'app-agendar',
  providers: [provideNativeDateAdapter()],
  imports: [
    CurrencyPipe, MatStepperModule, MatButtonModule, MatCardModule,
    MatDatepickerModule, MatFormFieldModule, MatInputModule, MatIconModule,
  ],
  templateUrl: './agendar.html',
  styleUrl: './agendar.css',
})
export class Agendar {

  private servicoService = inject(ServicoService);
  private profissionalService = inject(ProfissionalService)

  hoje = new Date()

  servicos = toSignal(this.servicoService.listar(),{ initialValue: []});

  profissionais = toSignal(this.profissionalService.Listar(), {initialValue: []});

  horarios = ['9:30','10:30','11:30'];

}
