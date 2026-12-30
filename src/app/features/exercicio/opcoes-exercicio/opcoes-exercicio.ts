import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { OpcaoBase } from '../../../core/models';
import { Icone } from '../../../shared/ui/icone/icone';

@Component({
  selector: 'app-opcoes-exercicio',
  imports: [Icone],
  templateUrl: './opcoes-exercicio.html',
  styleUrl: './opcoes-exercicio.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OpcoesExercicio {
  readonly opcoes = input.required<readonly OpcaoBase[]>();
  readonly escolhida = input<OpcaoBase>();
  readonly escolher = output<OpcaoBase>();

  protected readonly letras = ['A', 'B', 'C', 'D'];
}
