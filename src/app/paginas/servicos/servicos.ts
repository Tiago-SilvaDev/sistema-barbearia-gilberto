import { ServicoService } from './../../services/servico';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Component , inject} from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { toSignal } from '@angular/core/rxjs-interop';



@Component({
  selector: 'app-servicos',
  imports: [CurrencyPipe, RouterLink, MatCardModule, MatButtonModule, MatIconModule ,MatProgressSpinnerModule],
  templateUrl: './servicos.html',
  styleUrl: './servicos.css',
})
export class Servicos {

  private servicoService = inject(ServicoService)

  servicos = toSignal(this.servicoService.listar(), { initialValue: [] });
}

