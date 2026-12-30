import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  linkedSignal,
  model,
} from '@angular/core';
import { LicaoCitacoes } from '../../../core/models';

import { LaboratorioCitacoes } from '../../../shared/ui/laboratorio-citacoes/laboratorio-citacoes';
import { ControlesCitacoes } from '../controles-citacoes/controles-citacoes';

@Component({
  selector: 'app-palco-citacoes',
  imports: [ControlesCitacoes, LaboratorioCitacoes],
  templateUrl: './palco-citacoes.html',
  styleUrl: './palco-citacoes.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PalcoCitacoes {
  readonly licao = input.required<LicaoCitacoes>();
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
