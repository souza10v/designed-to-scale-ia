import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Metrica } from '../../../core/models';
import { Icone } from '../icone/icone';

@Component({
  selector: 'app-painel-metricas',
  imports: [Icone],
  templateUrl: './painel-metricas.html',
  styleUrl: './painel-metricas.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PainelMetricas {
  readonly metricas = input.required<readonly Metrica[]>();
}
