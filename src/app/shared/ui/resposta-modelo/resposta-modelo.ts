import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RespostaPossivel, SituacaoResposta } from '../../../core/models';
import { Icone } from '../icone/icone';

const ROTULOS: Record<SituacaoResposta, string> = {
  certa: 'Resposta certa',
  errada: 'Resposta errada',
  vazia: 'Sem resposta',
};

@Component({
  selector: 'app-resposta-modelo',
  imports: [Icone],
  templateUrl: './resposta-modelo.html',
  styleUrl: './resposta-modelo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RespostaModelo {
  readonly resposta = input.required<RespostaPossivel>();

  protected readonly rotulo = computed(
    () => this.resposta().rotulo ?? ROTULOS[this.resposta().situacao],
  );
}
