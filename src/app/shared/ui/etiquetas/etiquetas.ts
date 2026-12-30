import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Icone } from '../icone/icone';

@Component({
  selector: 'app-etiquetas',
  imports: [Icone],
  templateUrl: './etiquetas.html',
  styleUrl: './etiquetas.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Etiquetas {
  readonly minutos = input.required<number>();
  readonly nivel = input.required<string>();
  readonly etapas = input<number>();
}
