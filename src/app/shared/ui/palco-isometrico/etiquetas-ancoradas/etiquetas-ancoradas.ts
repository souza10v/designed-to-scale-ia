import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { EtiquetaIsometrica } from '../etiqueta-isometrica/etiqueta-isometrica';
import { EtiquetaPosicionada } from '../etiquetas';

@Component({
  selector: '[app-etiquetas-ancoradas]',
  imports: [EtiquetaIsometrica],
  templateUrl: './etiquetas-ancoradas.html',
  styleUrl: './etiquetas-ancoradas.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EtiquetasAncoradas {
  readonly etiquetas = input.required<readonly EtiquetaPosicionada[]>();
}
