import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { EtapaBase } from '../../../core/models';

@Component({
  selector: 'app-linha-etapas',
  imports: [],
  templateUrl: './linha-etapas.html',
  styleUrl: './linha-etapas.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LinhaEtapas {
  readonly etapas = input.required<readonly EtapaBase[]>();
  readonly atual = input.required<number>();
  readonly vistas = input.required<readonly number[]>();
  readonly escolher = output<number>();
}
