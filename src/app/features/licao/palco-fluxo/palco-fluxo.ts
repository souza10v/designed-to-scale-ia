import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  linkedSignal,
  model,
} from '@angular/core';
import { LicaoFluxo } from '../../../core/models';

import { LaboratorioFluxo } from '../../../shared/ui/laboratorio-fluxo/laboratorio-fluxo';
import { ControlesFluxo } from '../controles-fluxo/controles-fluxo';

@Component({
  selector: 'app-palco-fluxo',
  imports: [ControlesFluxo, LaboratorioFluxo],
  templateUrl: './palco-fluxo.html',
  styleUrl: './palco-fluxo.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PalcoFluxo {
  readonly licao = input.required<LicaoFluxo>();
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
