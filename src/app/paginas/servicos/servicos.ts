import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCard, MatCardActions, MatCardContent, MatCardTitle, MatCardSubtitle, MatCardHeader } from '@angular/material/card';
import { RouterLink } from '@angular/router';
@Component({
  imports: [MatToolbarModule, MatCard, MatCardActions, MatCardContent, MatCardTitle, MatCardSubtitle, MatCardHeader, RouterLink],
  selector: 'app-servicos',
  styleUrl: './servicos.css',
  templateUrl: './servicos.html',
})
export class Servicos {}
