import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  linkedSignal,
  model,
} from '@angular/core';
import { LicaoChunking } from '../../../core/models';

import { LaboratorioChunking } from '../../../shared/ui/laboratorio-chunking/laboratorio-chunking';
import { ControlesChunking } from '../controles-chunking/controles-chunking';

@Component({
  selector: 'app-palco-chunking',
  imports: [ControlesChunking, LaboratorioChunking],
  templateUrl: './palco-chunking.html',
  styleUrl: './palco-chunking.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PalcoChunking {
  readonly licao = input.required<LicaoChunking>();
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
