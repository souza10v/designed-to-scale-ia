import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  linkedSignal,
  model,
} from '@angular/core';
import { LicaoEmbeddings } from '../../../core/models';
import { listaRegioes } from '../../../core/simulador-embeddings';
import { LaboratorioEmbeddings } from '../../../shared/ui/laboratorio-embeddings/laboratorio-embeddings';
import { ControlesEmbeddings } from '../controles-embeddings/controles-embeddings';

@Component({
  selector: 'app-palco-embeddings',
  imports: [ControlesEmbeddings, LaboratorioEmbeddings],
  templateUrl: './palco-embeddings.html',
  styleUrl: './palco-embeddings.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PalcoEmbeddings {
  readonly licao = input.required<LicaoEmbeddings>();
  readonly numero = input.required<number>();
  readonly pausado = model(false);
  readonly execucao = model(0);

  private readonly inicial = computed(() => this.licao().etapas[this.numero() - 1].configuracao);

  protected readonly configuracao = linkedSignal(() => this.inicial());
  protected readonly alterada = computed(() => this.configuracao() !== this.inicial());
  protected readonly totalRegioes = computed(
    () => listaRegioes(this.licao().cenario.trechos).length,
  );

  protected restaura() {
    this.configuracao.set(this.inicial());
  }
}
