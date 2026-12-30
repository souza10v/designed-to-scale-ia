import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PrateleiraDesenhada } from './prateleira-desenho';

@Component({
  selector: '[app-prateleira]',
  templateUrl: './prateleira.html',
  styleUrl: './prateleira.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Prateleira {
  readonly desenho = input.required<PrateleiraDesenhada>();
}
