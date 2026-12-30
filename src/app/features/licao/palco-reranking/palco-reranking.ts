import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  linkedSignal,
  model,
} from '@angular/core';
import { LicaoReranking } from '../../../core/models';

import { LaboratorioReranking } from '../../../shared/ui/laboratorio-reranking/laboratorio-reranking';
import { ControlesReranking } from '../controles-reranking/controles-reranking';

@Component({
  selector: 'app-palco-reranking',
  imports: [ControlesReranking, LaboratorioReranking],
  templateUrl: './palco-reranking.html',
  styleUrl: './palco-reranking.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PalcoReranking {
  readonly licao = input.required<LicaoReranking>();
  readonly numero = input.required<number>();
  readonly pausado = model(false);
  readonly execucao = model(0);

  private readonly inicial = computed(() => this.licao().etapas[this.numero() - 1].configuracao);

  protected readonly configuracao = linkedSignal(() => this.inicial());
  protected readonly alterada = computed(() => this.configuracao() !== this.inicial());

  protected restaura() {
    this.configuracao.set(this.inicial());
  }
}
