import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  linkedSignal,
  model,
} from '@angular/core';
import { LicaoHibrida } from '../../../core/models';

import { LaboratorioHibrido } from '../../../shared/ui/laboratorio-hibrido/laboratorio-hibrido';
import { ControlesHibrida } from '../controles-hibrida/controles-hibrida';

@Component({
  selector: 'app-palco-hibrida',
  imports: [ControlesHibrida, LaboratorioHibrido],
  templateUrl: './palco-hibrida.html',
  styleUrl: './palco-hibrida.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PalcoHibrida {
  readonly licao = input.required<LicaoHibrida>();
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
